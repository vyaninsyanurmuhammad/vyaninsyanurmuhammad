export const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? "https://vyaninsyanurmuhammad.vercel.app";

export const SITE_NAME = "Vyan Insya Nur Muhammad";

export const SITE_JOB_TITLE = "Frontend Engineer";

export const SITE_DESCRIPTION =
  "Portfolio of Vyan Insya Nur Muhammad, a Frontend Engineer from Central Java, Indonesia, building web apps with Next.js, React, and TypeScript.";

export const getAbsoluteUrl = (path: string) =>
  new URL(path, SITE_URL).toString();
