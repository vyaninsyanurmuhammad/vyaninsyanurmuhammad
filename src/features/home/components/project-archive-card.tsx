import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getCatalogItemPath } from "@/features/portfolio-catalog/data";
import type { ProjectItem } from "../data";

const ProjectArchiveCard = ({
  slug,
  title,
  description,
  tools,
}: ProjectItem) => (
  <Link className="block" href={getCatalogItemPath(slug)}>
    <div className="group hover:!opacity-100 relative flex flex-col items-start gap-6 group-hover/list:opacity-50 sm:flex-row">
      <div className="-inset-x-2.5 -inset-y-4 absolute z-0 rounded-xl bg-lime-400/10 opacity-0 backdrop-blur-md duration-200 group-hover:opacity-100" />

      <div className="z-10 flex flex-col items-start gap-4">
        <div className="flex flex-row items-end gap-3 group-hover:items-start">
          <h3 className="font-medium text-white group-hover:text-lime-400">
            {title}
          </h3>
          <ArrowUpRight className="h-4 w-4 text-slate-100 group-hover:scale-125 group-hover:stroke-2 group-hover:text-lime-400" />
        </div>

        <p className="text-start text-slate-400 group-hover:text-slate-100">
          {description}
        </p>

        <div className="flex w-full flex-wrap gap-2">
          {tools.map((data) => (
            <span
              className="w-fit rounded-full bg-lime-400/10 px-4 py-1 font-mono text-slate-100 group-hover:bg-lime-400/20 group-hover:text-lime-400"
              key={data}
            >
              {data}
            </span>
          ))}
        </div>
      </div>
    </div>
  </Link>
);

export default ProjectArchiveCard;
