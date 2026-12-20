import type { CaseStudy } from "./types/catalog-item";

// Keyed by catalog slug. Only facts that can be backed by the project itself
// belong here: no estimated metrics.
const caseStudies: Record<string, CaseStudy> = {
  "bni-rise-community-dashboard": {
    role: "Full-stack developer",
    sections: [
      {
        question: "What problem did the BNI Rise dashboard solve?",
        paragraphs: [
          "BNI Rise is a business networking chapter in Bandung, Indonesia. A chapter like this runs on relationships: who the members are, what their companies do, which meetings they attend, and who they bring along as guests.",
          "The BNI Rise Community Dashboard puts that information in one system. Members keep their own profile and company page up to date, while chapter admins manage events, review submissions and follow activity through analytics. The platform serves 500+ active users.",
        ],
      },
      {
        question: "What did Vyan build?",
        paragraphs: [
          "Vyan Insya Nur Muhammad worked across the full stack: the Next.js interface, the Express.js REST API behind it, and the MySQL schema managed through Prisma.",
        ],
        points: [
          "A member directory that combines personal profiles with company profiles, business categories and a gallery of company projects",
          "Event management with schedules, locations, online links, and a distinction between mandatory and optional events",
          "Participant tracking, so attendance is tied to a member account",
          "A review flow in which visitor submissions are accepted or rejected, with a record of who decided",
          "Authentication and role-based access control that separate admin and member features",
          "Analytics dashboards for chapter activity",
        ],
      },
      {
        question: "Which stack was used, and why?",
        paragraphs: [
          "The front end uses Next.js, TypeScript, Tailwind CSS and Shadcn/UI. The back end is Express.js with Prisma on MySQL.",
          "The data is strongly relational, which is why a relational database fits. A company can belong to several business categories, an event has many participants, and every submission points back to the people who submitted and reviewed it. Prisma keeps those relations typed from the database to the API, and its migrations record how the schema changed over time.",
          "Shadcn/UI suits a dashboard because tables, forms and dialogs live in the codebase as ordinary components, so they can be adapted without working around a closed library.",
        ],
      },
      {
        question: "What were the key technical decisions?",
        paragraphs: [
          "Roles are data, not hard-coded checks. Each role carries a level, so permissions can be compared instead of listing every role name at each access point.",
          "Records are soft-deleted. Removing a member or an event marks it as deleted and keeps the row, so past attendance and reporting stay intact.",
          "Personal and company profiles are separate entities. A member can edit business details, categories and project galleries without touching account data, and the directory can be browsed by business category.",
        ],
      },
      {
        question: "What was the result?",
        paragraphs: [
          "The BNI Rise Community Dashboard gives the chapter one place for members, companies, events and submissions, with analytics on top, for 500+ active users. For Vyan, it is a project that covers the whole path of a feature: schema, API, access control and interface.",
        ],
      },
    ],
  },
  "habitat-ecosystem": {
    role: "Frontend developer at WIT.ID",
    sections: [
      {
        question: "What problem does Habitat Ecosystem solve?",
        paragraphs: [
          "A smart venue has many points of contact. Visitors book online, buy at a kiosk, take pictures in a photobox, pick something up from a vending machine, and pay at a counter. Behind all of that, operators need to know what is happening at each location.",
          "Habitat Ecosystem connects those touchpoints as one product family, so a venue is run through related applications instead of unrelated tools.",
        ],
      },
      {
        question: "What did Vyan build?",
        paragraphs: [
          "At WIT.ID, Vyan Insya Nur Muhammad developed and maintained the web front ends of the ecosystem, working with backend engineers on features from start to finish. It consists of six platforms:",
        ],
        points: [
          "Smart kiosk for self-service on site",
          "Photobox interface for guests",
          "Vending machine interface",
          "Point of sale for staff",
          "Management dashboard for operators, with data tables, filters, forms and analytics views",
          "Booking system for customers",
        ],
      },
      {
        question: "Which stack was used, and why?",
        paragraphs: [
          "The ecosystem is built with Next.js (App Router), React 18, TypeScript, Tailwind CSS and Shadcn/UI, with Bootstrap in part of the codebase.",
          "Using the same framework and language across platforms matters here. The six applications look different but share concepts such as locations, transactions and device status, and TypeScript makes those shapes explicit when a feature touches more than one of them. Tailwind CSS and Shadcn/UI help keep spacing, controls and states consistent from a phone to a kiosk screen.",
        ],
      },
      {
        question: "How does real-time monitoring work?",
        paragraphs: [
          "Operators oversee several locations at once, so a dashboard that is only correct after a refresh is not enough. Vyan implemented WebSocket-based updates, which push status changes to the management dashboard as they happen. Operators can follow activity across sites from one screen.",
        ],
      },
      {
        question: "What were the main constraints?",
        paragraphs: [
          "Each touchpoint is used differently. A kiosk or photobox is operated standing up, by someone who has never seen it before. A point of sale is used by the same staff all day. A dashboard is read on a large screen and carries far more data. The interfaces had to stay recognisably part of one system while suiting each situation.",
          "The work also included existing code. Vyan drove refactoring of legacy codebases, built authentication flows and protected routes, and optimised Core Web Vitals: Largest Contentful Paint, Cumulative Layout Shift and Total Blocking Time.",
        ],
      },
      {
        question: "What was the result?",
        paragraphs: [
          "Habitat Ecosystem covers the venue journey from online booking to on-site payment with six connected platforms, and gives operators real-time monitoring across locations.",
        ],
      },
    ],
  },
  "gavra-trading-education-platform": {
    role: "Frontend developer",
    sections: [
      {
        question: "What problem does the Gavra platform solve?",
        paragraphs: [
          "Gavra is an Indonesian platform for stock market education and analysis. Members follow trainings, read market charts and discuss in a forum, and access depends on their membership package.",
          "Behind that, the Gavra team has to publish trainings and news, manage packages and vouchers, and follow how membership grows. The platform therefore has two sides: a website for members and a dashboard for the team.",
        ],
      },
      {
        question: "What did Vyan build?",
        paragraphs: [
          "Vyan Insya Nur Muhammad worked on both sides as a frontend developer, together with the Gavra engineering team. On the member website, much of that work went into the trading charts, broker activity views, forum and payment flow. The current dashboard is largely Vyan's work:",
        ],
        points: [
          "Training management, with courses organised into chapters and video lectures, some of them open to free trial members",
          "Membership packages, members, vouchers, and a referral program with withdrawals",
          "Charts for memberships and registrations over time",
          "A news module with a rich text editor, tags, cover uploads and search metadata",
          "Ticker data and forum pop-up management",
        ],
      },
      {
        question: "Which stack was used, and why?",
        paragraphs: [
          "Both applications use Next.js, React, TypeScript and Tailwind CSS, with TanStack Query for server data. The member website keeps its client state in Zustand stores, and draws price charts with Lightweight Charts.",
          "The dashboard adds TanStack Table for lists, React Hook Form with Zod for validated forms, and Tiptap for rich text. Most of what a dashboard shows belongs to the server, so TanStack Query handles caching and refetching, and client state stays limited to the interface itself.",
        ],
      },
      {
        question: "What were the key technical decisions?",
        paragraphs: [
          "Live features use WebSocket. The forum and chart alerts receive messages as they happen, with a shared hook that reconnects when the connection drops.",
          "Long lists are virtualised. Broker tables and notification lists render only the rows on screen, which keeps scrolling responsive when there is a lot of market data.",
          "The charts needed tools the library does not include, so drawing tools such as Fibonacci retracement, a measure tool and horizontal rays were written as custom plugins.",
          "Dashboard lists are paginated on the server and keep their filters in the URL, so a filtered view can be reloaded or shared. Dashboard requests go through Next.js Route Handlers, which read the session from an HTTP-only cookie.",
          "The dashboard code is organised by feature. Trainings, members, vouchers and news each keep their API calls, components, state and types together.",
        ],
      },
      {
        question: "What was the result?",
        paragraphs: [
          "Members get trainings, charts and discussion in one place, and the Gavra team manages trainings, memberships and published content from one dashboard. The dashboard ships as a Docker image through a GitLab CI pipeline.",
        ],
      },
    ],
  },
};

export const getCaseStudy = (slug: string): CaseStudy | undefined =>
  caseStudies[slug];
