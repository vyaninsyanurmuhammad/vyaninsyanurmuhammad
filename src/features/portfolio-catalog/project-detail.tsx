import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CursorSpotlight from "@/components/common/cursor-spotlight";
import PortfolioCatalogCard from "./components/portfolio-catalog-card";
import { getRelatedCatalogItems } from "./data";
import type { CaseStudy, PortfolioCatalogItem } from "./types/catalog-item";

type ProjectDetailProps = {
  item: PortfolioCatalogItem;
  caseStudy?: CaseStudy;
};

const linkClassName =
  "text-slate-400 underline-offset-4 hover:text-lime-400 hover:underline";

const ProjectDetail = ({ item, caseStudy }: ProjectDetailProps) => (
  <main className="relative min-h-svh w-full font-sans">
    <CursorSpotlight />

    <div className="container mx-auto flex flex-col gap-16 px-4 py-16 md:px-6 md:py-24">
      <article className="mx-auto flex w-full max-w-4xl flex-col gap-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-slate-400 text-xs uppercase">
            <li>
              <Link className={linkClassName} href="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link className={linkClassName} href="/portfolio">
                Portfolio
              </Link>
            </li>
          </ol>
        </nav>

        <header className="flex flex-col gap-6">
          <h1 className="text-balance font-bold text-4xl text-white md:text-5xl">
            {item.title}
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed md:text-xl">
            {item.summary}
          </p>
        </header>

        <figure className="flex flex-col gap-3">
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
            <Image
              alt={item.imageAlt}
              className="object-cover object-top"
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              src={item.image}
            />
          </div>
          <figcaption className="text-slate-400 text-sm">
            Screen captured for this portfolio. The live site may have changed
            since.
          </figcaption>
        </figure>

        <dl className="grid gap-6 border-zinc-800/80 border-y py-6 md:grid-cols-[auto_1fr_auto] md:gap-12">
          {caseStudy && (
            <div className="flex flex-col gap-2">
              <dt className="text-slate-400 text-sm">Role</dt>
              <dd className="text-slate-100">{caseStudy.role}</dd>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <dt className="text-slate-400 text-sm">Stack</dt>
            <dd className="text-slate-100">{item.tools.join(", ")}</dd>
          </div>
          <div className="flex flex-col gap-2">
            <dt className="text-slate-400 text-sm">Live</dt>
            {item.href.map((url) => (
              <dd key={url}>
                <a
                  className="inline-flex items-center gap-1 text-lime-400 underline-offset-4 hover:underline"
                  href={url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {new URL(url).hostname}
                  <ArrowUpRight aria-hidden className="h-4 w-4" />
                </a>
              </dd>
            ))}
          </div>
        </dl>

        {caseStudy ? (
          caseStudy.sections.map(({ question, paragraphs, points }) => (
            <section className="flex flex-col gap-4" key={question}>
              <h2 className="text-balance font-semibold text-2xl text-white">
                {question}
              </h2>
              {paragraphs.map((paragraph) => (
                <p
                  className="max-w-[70ch] text-slate-300 leading-relaxed"
                  key={paragraph}
                >
                  {paragraph}
                </p>
              ))}
              {points && (
                <ul className="flex max-w-[70ch] list-disc flex-col gap-2 pl-5 text-slate-300 leading-relaxed marker:text-lime-500">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </section>
          ))
        ) : (
          <section className="flex flex-col gap-4">
            <h2 className="font-semibold text-2xl text-white">
              About the project
            </h2>
            <p className="max-w-[70ch] text-slate-300 leading-relaxed">
              {item.description}
            </p>
          </section>
        )}

        <p className="text-slate-300">
          Built by{" "}
          <Link
            className="text-lime-400 underline underline-offset-4 hover:text-lime-300"
            href="/"
          >
            Vyan Insya Nur Muhammad
          </Link>
          , Frontend Engineer in Yogyakarta, Indonesia.
        </p>
      </article>

      <section
        aria-labelledby="related-projects-heading"
        className="flex flex-col gap-6"
      >
        <h2
          className="font-semibold text-2xl text-white"
          id="related-projects-heading"
        >
          Projects with a similar stack
        </h2>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {getRelatedCatalogItems(item).map((related) => (
            <li className="h-full" key={related.slug}>
              <PortfolioCatalogCard {...related} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  </main>
);

export default ProjectDetail;
