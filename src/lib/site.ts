export const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? "https://vyaninsyanurmuhammad.vercel.app";

export const SITE_NAME = "Vyan Insya Nur Muhammad";

export const SITE_EMAIL = "vyaninsya.nurmuhammad@gmail.com";

export const SITE_JOB_TITLE = "Frontend Engineer";

export const SITE_DESCRIPTION =
  "Vyan Insya Nur Muhammad is a Frontend Engineer in Yogyakarta, Indonesia, building web apps with Next.js, React and TypeScript. Open to remote work.";

export const getAbsoluteUrl = (path: string) =>
  new URL(path, SITE_URL).toString();
