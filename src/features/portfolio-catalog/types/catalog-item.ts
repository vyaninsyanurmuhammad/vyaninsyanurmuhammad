export type PortfolioCatalogItem = {
  slug: string;
  image: string;
  imageAlt: string;
  title: string;
  /** One sentence naming the project, the audience and Vyan's part in it. */
  summary: string;
  description: string;
  href: string[];
  tools: string[];
  featured: boolean;
  /** ISO date of the last content change, used by the sitemap. */
  updatedAt: string;
};

export type CaseStudySection = {
  question: string;
  paragraphs: string[];
  points?: string[];
};

export type CaseStudy = {
  role: string;
  sections: CaseStudySection[];
};
