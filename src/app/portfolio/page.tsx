import type { Metadata } from "next";
import { Suspense } from "react";
import LoaderBrand from "@/components/brands/loader-brand";
import JsonLd from "@/components/common/json-ld";
import {
  getCatalogItemPath,
  portfolioCatalogItems,
} from "@/features/portfolio-catalog/data";
import PortfolioCatalog from "@/features/portfolio-catalog/portfolio-catalog";
import { getAbsoluteUrl } from "@/lib/site";

const PAGE_TITLE = "Portfolio & Case Studies";
const PAGE_DESCRIPTION =
  "Web projects and case studies by Vyan Insya Nur Muhammad: dashboards, e-commerce and games built with Next.js, React, SvelteKit, and TypeScript.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/portfolio" },
};

const catalogJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: getAbsoluteUrl("/portfolio"),
  isPartOf: { "@id": getAbsoluteUrl("/#website") },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: portfolioCatalogItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: item.title,
        description: item.summary,
        url: getAbsoluteUrl(getCatalogItemPath(item.slug)),
        image: getAbsoluteUrl(item.image),
        keywords: item.tools.join(", "),
        contributor: { "@id": getAbsoluteUrl("/#person") },
      },
    })),
  },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={catalogJsonLd} />
      <Suspense fallback={<LoaderBrand />}>
        <PortfolioCatalog />
      </Suspense>
    </>
  );
}
