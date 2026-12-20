import type { Metadata } from "next";
import Experience from "@/features/experience/experience";

// Placeholder cards only for now; remove "robots" once it has real content.
export const metadata: Metadata = {
  title: "Experience",
  robots: { index: false, follow: true },
};

export default function ExperiencePage() {
  return <Experience />;
}
