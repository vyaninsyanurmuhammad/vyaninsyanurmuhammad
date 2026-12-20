"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CursorSpotlight from "@/components/common/cursor-spotlight";
import DiscordIcon from "@/components/icons/discord-icon";
import GitHubIcon from "@/components/icons/github-icon";
import InstagramIcon from "@/components/icons/instagram-icon";
import LinkedInIcon from "@/components/icons/linkedin-icon";
import XIcon from "@/components/icons/x-icon";
import CatalogStickerShortcut from "@/features/portfolio-catalog/components/catalog-sticker-shortcut";
import PortfolioCatalogPreview from "@/features/portfolio-catalog/components/portfolio-catalog-preview";
import { cn } from "@/lib/utils";
import ProjectArchiveCard from "./components/project-archive-card";
import WorkCard from "./components/work-card";
import {
  contacts as contactLinks,
  faqs,
  navigations,
  projects,
  works,
} from "./data";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const container = useRef<HTMLDivElement | null>(null);
  const aboutRef = useRef<HTMLParagraphElement>(null);
  const projectsRef = useRef(null);
  const catalogRef = useRef<HTMLDivElement | null>(null);
  const jobsRef = useRef(null);
  const educationRef = useRef(null);
  const skillsRef = useRef(null);
  const certificatesRef = useRef(null);

  const [isActive, setIsActive] = useState<
    | "about"
    | "work"
    | "project"
    | "catalog"
    | "education"
    | "skills"
    | "certificates"
    | false
  >("about");

  useEffect(() => {
    // Goal: stable, smooth, and ordered activation. Ensure "about" on first load without needing to scroll.

    type Key =
      | "about"
      | "work"
      | "project"
      | "catalog"
      | "education"
      | "skills"
      | "certificates";
    const validKeys: Key[] = [
      "about",
      "work",
      "project",
      "catalog",
      "education",
      "skills",
      "certificates",
    ];

    const sections: Array<{ el: HTMLElement | null; key: Key }> = [
      { el: aboutRef.current as HTMLElement | null, key: "about" },
      { el: jobsRef.current as HTMLElement | null, key: "work" },
      { el: projectsRef.current as HTMLElement | null, key: "project" },
      { el: catalogRef.current, key: "catalog" },
      { el: educationRef.current as HTMLElement | null, key: "education" },
      { el: skillsRef.current as HTMLElement | null, key: "skills" },
      {
        el: certificatesRef.current as HTMLElement | null,
        key: "certificates",
      },
    ];

    // Force default "about" on load if no hash
    const hash =
      typeof window !== "undefined"
        ? window.location.hash.replace("#", "")
        : "";
    if (hash && (validKeys as string[]).includes(hash)) {
      setIsActive(hash as Key);
    } else {
      setIsActive("about");
    }

    let ticking = false;
    let rafId = 0;

    // Pick the last section whose top has crossed a "band" => deterministic, ordered, no flicker.
    const BAND_POSITION_RATIO = 0.4; // 40% of viewport height for section activation
    // Sections use `scroll-mt-24` (96px), so a nav click parks the section top at 96px.
    // Near the top of the page the band starts just below that and follows the scroll
    // down to 40%; otherwise on tall viewports the short "about" section never wins,
    // because "work" already sits above the 40% line at scrollY 0.
    const MIN_BAND_PX = 120;
    const computeActive = () => {
      const vh = window.innerHeight;
      const bandY = Math.min(
        vh * BAND_POSITION_RATIO,
        MIN_BAND_PX + window.scrollY
      );
      let chosen: Key = "about";
      let maxTop = Number.NEGATIVE_INFINITY;

      for (const s of sections) {
        if (!s.el) continue;
        const rect = s.el.getBoundingClientRect();
        // If section's top has passed the band, it's a candidate; take the closest one to the band.
        if (rect.top <= bandY && rect.top > maxTop) {
          maxTop = rect.top;
          chosen = s.key;
        }
      }

      setIsActive((prev) => (prev !== chosen ? chosen : prev));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      rafId = requestAnimationFrame(() => {
        computeActive();
        ticking = false;
      });
    };

    // Initial compute after first paint
    rafId = requestAnimationFrame(() => computeActive());

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      try {
        const gsap = (await import("gsap")).default;
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        // Scope animations to this component for clean teardown
        ctx = gsap.context(() => {
          const sectionIds = [
            "about",
            "work",
            "project",
            "catalog",
            "education",
            "skills",
            "certificates",
          ];
          for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (!el) continue;
            // Reveal inner elements smoothly
            gsap.from(el.querySelectorAll("h1,h2,p,li,img,a,span"), {
              opacity: 0,
              y: 16,
              duration: 0.6,
              ease: "power2.out",
              stagger: 0.05,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "bottom 60%",
                toggleActions: "play none none reverse",
              },
            });
          }
        }, container) as unknown as { revert: () => void };
      } catch {
        // [v0] GSAP load failed: error handled silently
      }
    })();

    return () => {
      cancelled = true;
      try {
        ctx?.revert();
      } catch {
        // [v0] GSAP revert failed: error handled silently
      }
    };
  }, []);

  const iconMap = {
    github: GitHubIcon,
    linkedin: LinkedInIcon,
    instagram: InstagramIcon,
    x: XIcon,
    discord: DiscordIcon,
  } as const;

  const contacts = contactLinks.map((c) => {
    const Icon = iconMap[c.type];
    return { href: c.href, icon: <Icon className="h-8 w-8" /> };
  });

  return (
    <main className="relative min-h-svh w-full font-sans">
      <CursorSpotlight />
      <CatalogStickerShortcut />
      <div
        className="container mx-auto flex min-h-svh flex-col gap-20 px-2.5 md:grid md:grid-cols-2"
        ref={container}
      >
        <div className="top-0 z-0 flex max-h-svh min-h-svh flex-col items-start justify-between py-16 md:sticky md:py-24">
          <div className="relative h-full w-full">
            {/* Rendered once for every breakpoint, so the page has a single h1. */}
            <div
              className={cn(
                "flex flex-col gap-6 transition-[opacity,visibility] duration-300",
                isActive !== "about" && "md:invisible md:opacity-0"
              )}
            >
              <h1 className="flex flex-col gap-4">
                <span className="text-balance font-bold text-4xl text-slate-100 lg:text-5xl">
                  Hello, I&apos;m Vyan Insya Nur Muhammad
                </span>{" "}
                <span className="font-medium text-slate-100 text-xl">
                  A Frontend Engineer from Yogyakarta, Indonesia.
                </span>
              </h1>
              <p className="w-full max-w-96 text-slate-400 text-xl">
                I Craft digital masterpieces: pixel-perfect, captivating, and
                seamlessly accessible.
              </p>
            </div>
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              <AnimatePresence>
                {isActive === "work" && (
                  <motion.div
                    animate={{ opacity: 1 }}
                    className="relative flex h-fit w-full flex-col gap-6"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                  >
                    <div className="relative h-80 w-full">
                      <Image
                        alt="job-experience"
                        className="!w-[80%]"
                        fill
                        sizes="100%"
                        src={"/job-experience.svg"}
                        style={{ filter: "invert(100%)" }}
                      />
                    </div>

                    <p className="text-slate-400 text-xl">
                      "Design is not just what it looks like and feels like.
                      <br />
                      Design is how it works" -{" "}
                      <span className="text-lime-400 text-xl">Steve Jobs</span>
                    </p>
                  </motion.div>
                )}
                {isActive === "project" && (
                  <motion.p
                    animate={{ opacity: 1 }}
                    className="relative z-10 text-start font-semibold text-6xl text-white uppercase leading-[0.8] xl:text-6xl 2xl:text-7xl"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                  >
                    Making
                    <br />
                    <span className="text-lime-500">
                      Good
                      <br />
                      Shit
                    </span>
                    <br />
                    Since
                    <br />
                    2021
                  </motion.p>
                )}
                {isActive === "catalog" && (
                  <motion.p
                    animate={{ opacity: 1 }}
                    className="relative z-10 text-start font-semibold text-6xl text-white uppercase leading-[0.8] xl:text-6xl 2xl:text-7xl"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                  >
                    Project
                    <br />
                    <span className="text-lime-500">Catalog</span>
                  </motion.p>
                )}
                {isActive === "education" && (
                  <motion.div
                    animate={{ opacity: 1 }}
                    className="flex flex-col gap-6"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                  >
                    <p className="text-slate-400 text-xl">
                      Education background highlighting key achievements and
                      coursework.
                    </p>
                  </motion.div>
                )}
                {isActive === "skills" && (
                  <motion.div
                    animate={{ opacity: 1 }}
                    className="flex flex-col gap-6"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                  >
                    <p className="text-slate-400 text-xl">
                      Technical skills and expertise in various programming
                      languages and frameworks.
                    </p>
                  </motion.div>
                )}
                {isActive === "certificates" && (
                  <motion.div
                    animate={{ opacity: 1 }}
                    className="flex flex-col gap-6"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                  >
                    <p className="text-slate-400 text-xl">
                      Certificates earned to validate professional knowledge and
                      abilities.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="group/list flex flex-col gap-1">
              {navigations.map((data, index) => (
                <Link
                  className={cn(
                    "group hover:!opacity-100 flex items-center gap-2 group-hover/list:opacity-50",
                    isActive === data.href.replace("#", "") && "active"
                  )}
                  href={data.href}
                  key={`${index}-${data.title}`}
                >
                  <AnimatePresence>
                    {isActive === data.href.replace("#", "") && (
                      <motion.div
                        animate={{ width: "48px", animation: "ease-in-out" }}
                        className="h-0.5 bg-lime-400"
                        exit={{ width: 0 }}
                        initial={{ width: 0 }}
                        transition={{
                          ease: "easeInOut",
                        }}
                      />
                    )}
                  </AnimatePresence>
                  <p className="font-mono text-slate-100 text-sm uppercase group-[.active]:text-lime-400">
                    {data.title}
                  </p>
                </Link>
              ))}
            </div>
            <div className="group/list flex items-center gap-4 text-slate-100">
              {contacts.map((data, index) => (
                <motion.div
                  className="group hover:!opacity-100 relative h-8 w-8 group-hover/list:opacity-50"
                  key={`${index}-${data.href}`}
                  transition={{
                    ease: "easeInOut",
                    duration: 0.15,
                  }}
                >
                  <div className="-inset-2 absolute z-0 rounded-xl bg-lime-400/10 opacity-0 backdrop-blur-md duration-200 group-hover:opacity-100" />
                  <Link
                    className="absolute z-10"
                    href={data.href}
                    target="_blank"
                  >
                    {data.icon}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="h-full w-full pt-0 pb-24 md:pt-24">
          <div className="flex flex-col pt-16 md:pt-20">
            <section
              className="flex scroll-mt-24 flex-col gap-4"
              id="about"
              ref={aboutRef}
            >
              <p className="text-slate-400">
                Frontend Engineer with 3+ years of experience building
                responsive, detail-oriented web applications using Next.js,
                React, and TypeScript. Owns features end-to-end in production —
                from translating Figma designs into pixel-perfect, accessible
                UIs to integrating RESTful APIs, managing complex state, and
                optimizing Core Web Vitals.
              </p>
              <p className="text-slate-400">
                Experienced building real-time multi-platform systems, driving
                refactoring of legacy codebases, and mentoring 40+ students in
                programming fundamentals. Comfortable collaborating closely with
                backend engineers, designers, and tech leads in remote,
                cross-functional teams.
              </p>
              <p className="text-slate-400">
                Open to relocation to Jakarta or remote work.
              </p>
            </section>
            <section
              className="flex scroll-mt-24 flex-col gap-8 pt-16 md:pt-20"
              id="work"
              ref={jobsRef}
            >
              <h2 className="after: after:-bottom-1 relative w-fit font-semibold text-lg text-white uppercase">
                Work Experience
              </h2>
              <ul className="group/list flex flex-col gap-0">
                {works.map(
                  (
                    { title, work, period, description, href, tools },
                    index
                  ) => {
                    const isLast = index === works.length - 1;

                    return (
                      <li
                        className="hover:!opacity-100 flex flex-row group-hover/list:opacity-50"
                        key={`${index}-${title}`}
                      >
                        <WorkCard
                          description={description}
                          href={href}
                          isLast={isLast}
                          period={period}
                          title={title}
                          tools={tools}
                          work={work}
                        />
                      </li>
                    );
                  }
                )}
              </ul>
            </section>
            <section
              className="flex scroll-mt-24 flex-col gap-8 pt-16 md:pt-20"
              id="project"
              ref={projectsRef}
            >
              <h2 className="after: after:-bottom-1 relative w-fit font-semibold text-lg text-white uppercase">
                Project Experience
              </h2>
              <ul className="group/list flex flex-col gap-8">
                {projects.map((project) => (
                  <li className="h-fit w-full" key={project.slug}>
                    <ProjectArchiveCard {...project} />
                  </li>
                ))}
              </ul>
              <a
                className="group flex flex-row items-center justify-start gap-2 text-slate-100 hover:text-lime-400"
                data-no-transition=""
                href="/Vyan_Insya_Nur_Muhammad_Fullstack_Developer.pdf"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span>See My ATS Resume</span>
                <ArrowRight className="h-4 w-4 text-slate-100 group-hover:scale-125 group-hover:stroke-2 group-hover:text-lime-400" />
              </a>
            </section>

            <div className="pt-16 md:pt-20" ref={catalogRef}>
              <PortfolioCatalogPreview />
            </div>

            <section
              aria-labelledby="faq-heading"
              className="flex flex-col gap-8 pt-16 md:pt-20"
            >
              <h2
                className="font-semibold text-lg text-white uppercase"
                id="faq-heading"
              >
                Frequently Asked Questions
              </h2>
              <div className="flex flex-col gap-6">
                {faqs.map(({ question, answer, link }) => (
                  <div className="flex flex-col gap-2" key={question}>
                    <h3 className="font-medium text-white">{question}</h3>
                    <p className="text-slate-400">{answer}</p>
                    {link && (
                      <a
                        className="w-fit break-all text-lime-400 underline underline-offset-4 hover:text-lime-300"
                        href={link.href}
                      >
                        {link.label}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-6 gap-2 pt-16 opacity-50 md:pt-20">
              <div className="relative flex h-full w-full items-center justify-center">
                <div className="relative h-6 w-full">
                  <Image
                    alt="brand-white"
                    fill
                    sizes="100%"
                    src={"/brand-white.svg"}
                  />
                </div>
              </div>
              <p className="col-span-5 text-sm text-white">
                Developed by Vyan Insya Nur Muhammad in Visual Studio Code.
                Built with Next.js and Tailwind CSS, deployed with Vercel. All
                text is set in the Outfit typeface.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
