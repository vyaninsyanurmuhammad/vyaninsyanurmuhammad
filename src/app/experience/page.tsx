import type { Metadata } from "next";
import { Suspense } from "react";
import LoaderBrand from "@/components/brands/loader-brand";
import Experience from "@/features/experience/experience";

// Placeholder cards only for now; remove "robots" once it has real content.
export const metadata: Metadata = {
  title: "Experience",
  robots: { index: false, follow: true },
};

export default function ExperiencePage() {
  return (
    <Suspense fallback={<LoaderBrand />}>
      <Experience />
    </Suspense>
  );
}
