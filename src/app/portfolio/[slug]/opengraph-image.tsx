import { ImageResponse } from "next/og";
import {
  getCatalogItemBySlug,
  portfolioCatalogItems,
} from "@/features/portfolio-catalog/data";
import { SITE_JOB_TITLE, SITE_NAME } from "@/lib/site";

export const alt = `Project by ${SITE_NAME}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const MAX_TOOLS = 5;

export const generateStaticParams = () =>
  portfolioCatalogItems.map(({ slug }) => ({ slug }));

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0E1200",
        color: "#f1f5f9",
      }}
    >
      <div style={{ display: "flex", color: "#a3e635", fontSize: 30 }}>
        Portfolio
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", fontSize: 72, lineHeight: 1.1 }}>
          {item?.title ?? SITE_NAME}
        </div>
        <div style={{ display: "flex", color: "#94a3b8", fontSize: 30 }}>
          {item?.tools.slice(0, MAX_TOOLS).join("  ·  ") ?? ""}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 30 }}>
        {`${SITE_NAME}, ${SITE_JOB_TITLE}`}
      </div>
    </div>,
    { ...size }
  );
}
