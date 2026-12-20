import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getCatalogItemPath } from "../data";
import type { PortfolioCatalogItem } from "../types/catalog-item";

type PortfolioCatalogCardProps = Pick<
  PortfolioCatalogItem,
  "slug" | "image" | "imageAlt" | "title" | "description" | "tools"
>;

const CARD_DESCRIPTION_MAX_LENGTH = 140;

const PortfolioCatalogCard = ({
  slug,
  image,
  imageAlt,
  title,
  description,
  tools,
}: PortfolioCatalogCardProps) => {
  const truncatedDescription = `${description.slice(0, CARD_DESCRIPTION_MAX_LENGTH)}…`;

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40 transition-colors hover:border-lime-400/30 hover:bg-zinc-900/70"
      data-slug={slug}
    >
      <Link
        className="flex h-full cursor-pointer flex-col text-left"
        href={getCatalogItemPath(slug)}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
          <Image
            alt={imageAlt}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            src={image}
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-white group-hover:text-lime-400">
              {title}
            </h3>
            <ArrowUpRight
              aria-hidden
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:scale-110 group-hover:text-lime-400"
            />
          </div>

          <p className="text-slate-400 text-sm leading-relaxed">
            {truncatedDescription}
          </p>

          <div className="mt-auto flex flex-wrap gap-2">
            {tools.map((tool) => (
              <span
                className="rounded-full bg-lime-400/10 px-3 py-1 font-mono text-slate-100 text-xs group-hover:bg-lime-400/20 group-hover:text-lime-400"
                key={`${slug}-${tool}`}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
};

export default PortfolioCatalogCard;
