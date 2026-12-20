import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/common/json-ld";
import { getCaseStudy } from "@/features/portfolio-catalog/case-studies";
import {
  getCatalogItemBySlug,
  getCatalogItemPath,
  portfolioCatalogItems,
} from "@/features/portfolio-catalog/data";
import ProjectDetail from "@/features/portfolio-catalog/project-detail";
import { getAbsoluteUrl, SITE_NAME } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export const generateStaticParams = () =>
  portfolioCatalogItems.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: ProjectPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);

  if (!item) {
    return {};
  }

  return {
    title: getCaseStudy(slug) ? `${item.title} Case Study` : item.title,
    description: item.summary,
    alternates: { canonical: getCatalogItemPath(slug) },
  };
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const url = getAbsoluteUrl(getCatalogItemPath(slug));
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#project`,
        name: item.title,
        description: item.summary,
        url,
        image: getAbsoluteUrl(item.image),
        keywords: item.tools.join(", "),
        dateModified: item.updatedAt,
        inLanguage: "en",
        sameAs: item.href,
        isPartOf: { "@id": getAbsoluteUrl("/#website") },
        contributor: {
          "@type": "Person",
          "@id": getAbsoluteUrl("/#person"),
          name: SITE_NAME,
          url: getAbsoluteUrl("/"),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: item.title, path: getCatalogItemPath(slug) },
        ].map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: getAbsoluteUrl(path),
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={projectJsonLd} />
      <ProjectDetail caseStudy={getCaseStudy(slug)} item={item} />
    </>
  );
}
