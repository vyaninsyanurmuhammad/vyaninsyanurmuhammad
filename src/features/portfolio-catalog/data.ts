import type { PortfolioCatalogItem } from "./types/catalog-item";

export const PORTFOLIO_PREVIEW_LIMIT = 3;

export const portfolioCatalogItems: PortfolioCatalogItem[] = [
  {
    slug: "bni-rise-community-dashboard",
    image: "/bni-rise-community-dashboard.png",
    title: "BNI Rise Community Dashboard",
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
  },
  {
    slug: "habitat-ecosystem",
    image: "/habitat-ecosystem-smart-venue.png",
    title: "Habitat Ecosystem",
    description:
      "Developed a digital ecosystem for smart venue operations with six interconnected platforms: smart kiosk, photobox, vending machine, POS, management dashboard, and customer booking. Implemented real-time multi-location monitoring enabling venue operators to track operations across different sites. Created responsive interfaces ensuring consistent UX across all touchpoints and device types.",
    href: ["https://habitat.id/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Bootstrap", "Shadcn/UI"],
    featured: true,
  },
  {
    slug: "gavra-trading-education-platform",
    image: "/gavra-trading-education-platform.png",
    title: "Gavra – Trading Education Platform",
    description:
      "Developed scalable trading education platform connecting educators with learners in a community-driven environment. Built comprehensive dashboard for course management including content upload, student enrollment, and product management. Implemented user analytics system providing insights on engagement, course completion rates, and learning patterns.",
    href: ["https://gavrainvest.co.id/"],
    tools: ["Next.js", "React.js", "TypeScript", "Zustand", "Tailwind CSS"],
    featured: true,
  },
  {
    slug: "malc-books-digital-bookstore",
    image: "/malc-books-digital-bookstore.jpg",
    title: "Malc Books — Digital Bookstore & Reader",
    description:
      "Designed and built a concept digital bookstore and reading club for eBooks and audiobooks, with a fully fictional Indonesian catalogue and its own monochrome obsidian identity across dark, light, and sepia reading themes. Delivered a cinematic orbiting-cover hero, a scroll-driven CSS 3D hardcover that opens on scroll, a catalogue with live search, filters, and multi-mode grouping, and a member area with a 14-day reading-streak dashboard. Built a full-screen reader with a 3D page-flip mode and a scroll mode, bookmarks, and text settings. Structured as a Bun + Turborepo monorepo with a SvelteKit SSR storefront in English and Indonesian, a shared UI package, and a Hono API, deployed on Vercel.",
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
  },
  {
    slug: "kokoh-garage-custom-motorcycle-workshop",
    image: "/kokoh-garage-custom-motorcycle-workshop.png",
    title: "Kokoh Garage — Custom Motorcycle Workshop",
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
  },
  {
    slug: "koffee-specialty-coffee-roasters",
    image: "/koffee-specialty-coffee-roasters.jpg",
    title: "Koffee — Specialty Coffee Roasters",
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
  },
  {
    slug: "konohapoly-discord-activity",
    image: "/konohapoly-discord-activity.png",
    title: "Konohapoly — Discord Activity",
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
  },
  {
    slug: "la-live-bold-personality-test",
    image: "/la-live-bold-personality-test.jpg",
    title: "LA – Live Bold Personality Test",
    description:
      "Gamified event website with interactive quiz-based personality test. Added engaging animations and smooth transitions, plus answer analysis for personalized recommendations and analytics tracking.",
    href: ["https://www.livebold.id/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn/UI"],
    featured: false,
  },
  {
    slug: "meere-everyday-essentials",
    image: "/meere-everyday-essentials.png",
    title: "Meere — Everyday Essentials",
    description:
      "Built a modern e-commerce storefront for everyday essentials with an editorial, minimalist layout. Delivered product listing grids with size selectors, wishlist actions, promotional sale sections, and shop-the-look compositions. Designed responsive shopping flows across new arrivals, featured categories, and newsletter signup — balancing clarity, conversion, and refined visual hierarchy.",
    href: ["https://e-commerce-collection-ecommerce-1.vercel.app/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    featured: false,
  },
  {
    slug: "amara-considered-clothing",
    image: "/amara-considered-clothing.png",
    title: "Amara — Considered Clothing",
    description:
      "Crafted a premium fashion e-commerce experience with hero carousels, trending product rails, and curated collection grids. Implemented countdown sale banners, best-seller filters, brand marquee, journal previews, and trust blocks for returns, shipping, and support. Focused on elevated typography, seasonal storytelling, and polished UI patterns that communicate quiet luxury across the full shopping journey.",
    href: ["https://e-commerce-collection-ecommerce-2.vercel.app/"],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    featured: false,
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
