import { Archivo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { portfolioCatalogItems } from "../data";

const archivo = Archivo({
  subsets: ["latin"],
  weight: "900",
  display: "swap",
  // The sticker is hidden on mobile.
  preload: false,
});

const STICKER_BG = "#a3e635";
const STICKER_INK = "#0a0a0a";
// Die-cut look: the silhouette layer strokes every shape thickly in the
// sticker color, then the ink layer draws the same shapes crisply on top.
const SILHOUETTE_STROKE = 32;
const ARROW_STROKE = 9;
const STICKER_CENTER_X = 120;
const STICKER_LINES = [
  { text: "FULL", fontSize: 34, y: 104 },
  { text: "CATALOG", fontSize: 40, y: 140 },
] as const;
const ARROW_PATH = "M104 56 L138 22 M112 22 L138 22 L138 48";
const PAGE_COUNT = 3;

// Fan-out offsets for the pages, measured from the sticker's center.
const PAGE_LAYOUTS = [
  { x: "-12rem", y: "1.75rem", rotate: "-9deg", delay: "0ms" },
  { x: "-8.5rem", y: "8.5rem", rotate: "5deg", delay: "70ms" },
  { x: "-1rem", y: "11.5rem", rotate: "-4deg", delay: "140ms" },
] as const;

const previewPages = portfolioCatalogItems
  .filter((item) => !item.featured)
  .slice(0, PAGE_COUNT);

type StickerLayerProps = {
  ink: string;
  silhouette?: boolean;
};

const StickerLayer = ({ ink, silhouette = false }: StickerLayerProps) => (
  <g
    fill={silhouette ? ink : "none"}
    stroke={ink}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={silhouette ? SILHOUETTE_STROKE : ARROW_STROKE}
  >
    <path d={ARROW_PATH} />
    {STICKER_LINES.map((line) => (
      <text
        fill={ink}
        fontSize={line.fontSize}
        key={line.text}
        letterSpacing="-0.02em"
        stroke={silhouette ? ink : "none"}
        textAnchor="middle"
        x={STICKER_CENTER_X}
        y={line.y}
      >
        {line.text}
      </text>
    ))}
  </g>
);

const CatalogStickerShortcut = () => (
  <Link
    aria-label={`Open the full portfolio catalog (${portfolioCatalogItems.length} projects)`}
    className="group fixed top-6 right-6 z-40 hidden w-36 outline-none md:block"
    href="/portfolio"
  >
    <ul aria-hidden="true" className="pointer-events-none absolute inset-0">
      {previewPages.map((page, index) => {
        const layout = PAGE_LAYOUTS[index];

        return (
          <li
            className="-mt-14 -ml-20 absolute top-1/2 left-1/2 w-40 translate-x-0 translate-y-0 rotate-0 scale-40 opacity-0 transition-[translate,rotate,scale,opacity] delay-0 duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-(--page-x) group-hover:translate-y-(--page-y) group-hover:rotate-(--page-rotate) group-hover:scale-100 group-hover:opacity-100 group-hover:delay-(--page-delay) group-focus-visible:translate-x-(--page-x) group-focus-visible:translate-y-(--page-y) group-focus-visible:rotate-(--page-rotate) group-focus-visible:scale-100 group-focus-visible:opacity-100 group-focus-visible:delay-(--page-delay) motion-reduce:transition-none"
            key={page.slug}
            style={
              {
                "--page-x": layout.x,
                "--page-y": layout.y,
                "--page-rotate": layout.rotate,
                "--page-delay": layout.delay,
              } as CSSProperties
            }
          >
            <div className="bg-zinc-50 p-1.5 pb-6 shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-video w-full overflow-hidden bg-zinc-200">
                <Image
                  alt=""
                  className="object-cover object-top"
                  fill
                  sizes="160px"
                  src={page.image}
                />
              </div>
              <p className="mt-1.5 truncate px-0.5 font-mono text-[9px] text-zinc-700 uppercase">
                {page.title}
              </p>
            </div>
          </li>
        );
      })}
    </ul>

    <svg
      aria-hidden="true"
      className={cn(
        archivo.className,
        "-rotate-8 group-hover:-rotate-2 group-focus-visible:-rotate-2 relative z-10 block h-auto w-full overflow-visible drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)] transition-[rotate,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-108 group-focus-visible:scale-108 motion-reduce:transition-none"
      )}
      height={160}
      viewBox="0 0 240 160"
      width={240}
    >
      <title>Full catalog</title>
      <StickerLayer ink={STICKER_BG} silhouette />
      <StickerLayer ink={STICKER_INK} />
    </svg>
  </Link>
);

export default CatalogStickerShortcut;
