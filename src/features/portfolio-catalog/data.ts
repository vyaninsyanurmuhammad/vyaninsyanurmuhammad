import type { PortfolioCatalogItem } from "./types/catalog-item";

export const PORTFOLIO_PREVIEW_LIMIT = 3;

export const portfolioCatalogItems: PortfolioCatalogItem[] = [
  {
    slug: "bni-rise-community-dashboard",
    image: "/bni-rise-community-dashboard.png",
    imageAlt: "BNI Rise website hero with chapter members on stage",
    title: "BNI Rise Community Dashboard",
    summary:
      "The BNI Rise Community Dashboard is a full-stack platform for a business networking chapter, built by Vyan Insya Nur Muhammad and serving 500+ active users.",
    description:
      "Developed a full-stack community management platform supporting member directories, event management, and analytics. Designed RESTful APIs and relational database schemas using Prisma ORM. Implemented authentication and role-based access control (RBAC) for admin and member features. Delivered analytics dashboards serving 500+ active users.",
    href: ["https://bnirise.com/"],
    tools: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn/UI",
      "Express.js",
      "Prisma",
      "MySQL",
    ],
    featured: true,
    updatedAt: "2026-12-20",
  },
  {
    slug: "habitat-ecosystem",
    image: "/habitat-ecosystem-smart-venue.png",
    imageAlt: "Habitat website hero showing the park from above",
    title: "Habitat Ecosystem",
    summary:
      "Habitat Ecosystem is a set of six connected platforms for running smart venues, with web front ends developed by Vyan Insya Nur Muhammad at WIT.ID.",
    description:
      "Developed a digital ecosystem for smart venue operations with six interconnected platforms: smart kiosk, photobox, vending machine, POS, management dashboard, and customer booking. Implemented real-time multi-location monitoring enabling venue operators to track operations across different sites. Created responsive interfaces ensuring consistent UX across all touchpoints and device types.",
    href: ["https://habitat.id/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Bootstrap", "Shadcn/UI"],
    featured: true,
    updatedAt: "2026-12-20",
  },
  {
    slug: "gavra-trading-education-platform",
    image: "/gavra-trading-education-platform.png",
    imageAlt: "Gavra website hero with a trading chart and video panel",
    title: "Gavra – Trading Education Platform",
    summary:
      "Gavra is a trading education platform for Indonesian investors, with a member website and management dashboard co-developed by Vyan Insya Nur Muhammad.",
    description:
      "Developed a trading education platform with a member website and a management dashboard. Built training management with chapters and video lectures, membership packages, vouchers and referrals, and charts for memberships and registrations. On the member website, worked on trading charts, broker activity views, a real-time forum, and payments.",
    href: ["https://gavrainvest.co.id/"],
    tools: ["Next.js", "React.js", "TypeScript", "Zustand", "Tailwind CSS"],
    featured: true,
    updatedAt: "2026-12-20",
  },
  {
    slug: "malc-books-digital-bookstore",
    image: "/malc-books-digital-bookstore.jpg",
    imageAlt:
      "Malc Books home page with book covers orbiting the welcome title",
    title: "Malc Books — Digital Bookstore & Reader",
    summary:
      "Malc Books is a concept digital bookstore with a 3D page-flip reader, built by Vyan Insya Nur Muhammad with SvelteKit.",
    description:
      "Built a concept digital bookstore and reading club for eBooks and audiobooks, with a fully fictional Indonesian catalogue and its own monochrome obsidian identity across dark, light, and sepia reading themes. Delivered a cinematic orbiting-cover hero, a scroll-driven CSS 3D hardcover that opens on scroll, a catalogue with live search, filters, and multi-mode grouping, and a member area with a 14-day reading-streak dashboard. Built a full-screen reader with a 3D page-flip mode and a scroll mode, bookmarks, and text settings. Structured as a Bun + Turborepo monorepo with a SvelteKit SSR storefront in English and Indonesian, a shared UI package, and a Hono API, deployed on Vercel.",
    href: ["https://malc-books.vercel.app/"],
    tools: [
      "SvelteKit",
      "Svelte",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "Hono",
      "Turborepo",
      "Bun",
      "Vercel",
    ],
    featured: false,
    updatedAt: "2026-12-20",
  },
  {
    slug: "kokoh-garage-custom-motorcycle-workshop",
    image: "/kokoh-garage-custom-motorcycle-workshop.png",
    imageAlt:
      "Kokoh Garage home page with the headline Built to last, never replaced",
    title: "Kokoh Garage — Custom Motorcycle Workshop",
    summary:
      "Kokoh Garage is a bilingual concept website for a custom motorcycle workshop in Bandung, built by Vyan Insya Nur Muhammad with SvelteKit and GSAP.",
    description:
      "Built a bilingual (Indonesian / English) website for a concept custom motorcycle workshop in Bandung, covering custom builds, engine work, and metal fabrication. Crafted a motion-rich experience with GSAP and Lenis: variable-font weight hover on headings, a brand cursor follower, a scroll-pinned crew reel with die-cut role stickers, a before/after build slider, an image-trail footer of motorcycle brand stickers, and full-cover route transitions. Structured the SvelteKit app by feature with locale-based routing and fluid 1920px scaling, deployed on Vercel.",
    href: ["https://kokoh-garage.vercel.app/"],
    tools: [
      "SvelteKit",
      "Svelte",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "HLS.js",
      "Bun",
      "Vercel",
    ],
    featured: false,
    updatedAt: "2026-12-20",
  },
  {
    slug: "koffee-specialty-coffee-roasters",
    image: "/koffee-specialty-coffee-roasters.jpg",
    imageAlt: "Koffee landing page with a latte and a red Koffee cup",
    title: "Koffee — Specialty Coffee Roasters",
    summary:
      "Koffee is a concept specialty coffee brand with an editorial, scroll-driven landing page by Vyan Insya Nur Muhammad.",
    description:
      "Designed and built a concept coffee brand end to end — visual identity, origin-series packaging, and an editorial, scroll-driven landing page in English and Indonesian. Implemented a hero with three synced video slides and shared audio control, a scroll-direction product marquee, a 3D depth-vortex taste quiz with validated forms, an interactive history constellation, and a sustainability mural drawn stroke by stroke on canvas. Organized the SvelteKit codebase by feature with per-feature dictionaries, Svelte 5 rune stores, and Zod schemas, plus a branded splash screen, PWA manifest, and SEO metadata.",
    href: ["https://koffee-liard.vercel.app/"],
    tools: [
      "SvelteKit",
      "Svelte",
      "TypeScript",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "Zod",
      "TanStack Form",
      "Bun",
      "Vercel",
    ],
    featured: false,
    updatedAt: "2026-12-20",
  },
  {
    slug: "konohapoly-discord-activity",
    image: "/konohapoly-discord-activity.png",
    imageAlt: "Konohapoly title next to its isometric voxel board",
    title: "Konohapoly — Discord Activity",
    summary:
      "Konohapoly is a multiplayer board game for Discord and the browser, built by Vyan Insya Nur Muhammad with React Three Fiber and Bun.",
    description:
      "Built a multiplayer property-trading board game themed around viral Indonesian places for 2–6 players, playable as a Discord Activity inside voice channels or straight from the browser — web guests and Discord players can share the same table via a room code or invite link. Rendered an isometric voxel board with React Three Fiber, with auctions, private rooms, host settings, and a leaderboard. Designed an authoritative Bun server (Hono API + WebSocket rooms) with cryptographic RNG for dice and cards, HMAC-signed guest sessions, rate limiting, and Redis snapshots for crash recovery, backed by a pure game-rules engine shared across server, bots, tests, and a Monte Carlo balance simulator.",
    href: [
      "https://konohapoly.kursigoyang.net/",
      "https://discord.com/activities/1562451254016348273?referrer_id=501816005429952543",
    ],
    tools: [
      "React",
      "TypeScript",
      "Three.js",
      "Vite",
      "Tailwind CSS",
      "Bun",
      "Hono",
      "WebSocket",
      "Discord SDK",
    ],
    featured: false,
    updatedAt: "2026-12-20",
  },
  {
    slug: "la-live-bold-personality-test",
    image: "/la-live-bold-personality-test.jpg",
    imageAlt: "LA Live Bold personality test landing page",
    title: "LA – Live Bold Personality Test",
    summary:
      "LA Live Bold is a gamified event website with a quiz-based personality test, developed by Vyan Insya Nur Muhammad with Next.js.",
    description:
      "Gamified event website with interactive quiz-based personality test. Added engaging animations and smooth transitions, plus answer analysis for personalized recommendations and analytics tracking.",
    href: ["https://www.livebold.id/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn/UI"],
    featured: false,
    updatedAt: "2026-12-20",
  },
  {
    slug: "meere-everyday-essentials",
    image: "/meere-everyday-essentials.png",
    imageAlt: "Meere storefront hero with the headline Everyday Essentials",
    title: "Meere — Everyday Essentials",
    summary:
      "Meere is a minimalist e-commerce storefront for everyday essentials, built by Vyan Insya Nur Muhammad with Next.js.",
    description:
      "Built a modern e-commerce storefront for everyday essentials with an editorial, minimalist layout. Delivered product listing grids with size selectors, wishlist actions, promotional sale sections, and shop-the-look compositions. Designed responsive shopping flows across new arrivals, featured categories, and newsletter signup — balancing clarity, conversion, and refined visual hierarchy.",
    href: ["https://e-commerce-collection-ecommerce-1.vercel.app/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    featured: false,
    updatedAt: "2026-12-20",
  },
  {
    slug: "amara-considered-clothing",
    image: "/amara-considered-clothing.png",
    imageAlt: "Amara fashion storefront home page",
    title: "Amara — Considered Clothing",
    summary:
      "Amara is a fashion e-commerce storefront with an editorial layout, built by Vyan Insya Nur Muhammad with Next.js.",
    description:
      "Crafted a premium fashion e-commerce experience with hero carousels, trending product rails, and curated collection grids. Implemented countdown sale banners, best-seller filters, brand marquee, journal previews, and trust blocks for returns, shipping, and support. Focused on elevated typography, seasonal storytelling, and polished UI patterns that communicate quiet luxury across the full shopping journey.",
    href: ["https://e-commerce-collection-ecommerce-2.vercel.app/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    featured: false,
    updatedAt: "2026-12-20",
  },
];

export const getFeaturedCatalogItems = (): PortfolioCatalogItem[] =>
  portfolioCatalogItems
    .filter((item) => item.featured)
    .slice(0, PORTFOLIO_PREVIEW_LIMIT);

export const getCatalogItemBySlug = (
  slug: string
): PortfolioCatalogItem | undefined =>
  portfolioCatalogItems.find((item) => item.slug === slug);

export const getCatalogItemPath = (slug: string) => `/portfolio/${slug}`;

/** Other projects ordered by how many tools they share with the given one. */
export const getRelatedCatalogItems = (
  current: PortfolioCatalogItem,
  limit = PORTFOLIO_PREVIEW_LIMIT
): PortfolioCatalogItem[] => {
  const countShared = (item: PortfolioCatalogItem) =>
    item.tools.filter((tool) => current.tools.includes(tool)).length;

  return portfolioCatalogItems
    .filter((item) => item.slug !== current.slug)
    .sort((a, b) => countShared(b) - countShared(a))
    .slice(0, limit);
};
