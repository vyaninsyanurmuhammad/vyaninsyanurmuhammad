import type { Metadata } from "next";
import { Suspense } from "react";
import LoaderBrand from "@/components/brands/loader-brand";
import JsonLd from "@/components/common/json-ld";
import { contacts } from "@/features/home/data";
import Home from "@/features/home/home";
import {
  getAbsoluteUrl,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_JOB_TITLE,
  SITE_NAME,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PROFILE_TYPES = ["github", "linkedin", "x"];

const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": getAbsoluteUrl("/#website"),
      name: SITE_NAME,
      url: getAbsoluteUrl("/"),
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": getAbsoluteUrl("/#profile"),
      url: getAbsoluteUrl("/"),
      isPartOf: { "@id": getAbsoluteUrl("/#website") },
      mainEntity: {
        "@type": "Person",
        "@id": getAbsoluteUrl("/#person"),
        name: SITE_NAME,
        alternateName: ["Vyan", "Vyan Insya Nurmuhammad"],
        url: getAbsoluteUrl("/"),
        jobTitle: SITE_JOB_TITLE,
        description: SITE_DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Yogyakarta",
          addressCountry: "ID",
        },
        email: `mailto:${SITE_EMAIL}`,
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "SvelteKit",
          "Core Web Vitals",
        ],
        sameAs: contacts
          .filter(({ type }) => PROFILE_TYPES.includes(type))
          .map(({ href }) => href),
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={profileJsonLd} />
      <Suspense fallback={<LoaderBrand />}>
        <Home />
      </Suspense>
    </>
  );
}
