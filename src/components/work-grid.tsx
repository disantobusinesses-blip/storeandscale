"use client";

import * as React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import PillMorphTabs from "@/components/ui/pill-morph-tabs";
import ProjectViewer, { isPlainClick, preloadProject, type ViewerState } from "@/components/project-viewer";
import { PROJECTS, type Project } from "@/lib/work";

function Grid({ items }: { items: Project[] }) {
  const [viewer, setViewer] = React.useState<ViewerState>(null);
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
        {items.map((p) => (
          <li key={p.slug}>
            {/* Still a real link to the client's site, so it works without JavaScript and in a new tab. */}
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-haspopup="dialog"
              onPointerEnter={() => preloadProject(p.slug)}
              onFocus={() => preloadProject(p.slug)}
              onClick={(e) => {
                if (!isPlainClick(e)) return;
                e.preventDefault();
                setViewer({ slug: p.slug, from: e.currentTarget.getBoundingClientRect() });
              }}
              className="group block h-full overflow-hidden rounded-[24px] border border-[#e2d9cc] bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                <Image
                  src={`/work/d-${p.slug}.webp`}
                  alt={`${p.name} website homepage`}
                  width={1200}
                  height={750}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-start justify-between gap-4 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">{p.type}</p>
                  <h3 className="mt-1.5 text-lg font-bold text-ink">{p.name}</h3>
                  <p className="mt-0.5 text-[15px] text-[#5c5249]">{p.line}</p>
                </div>
                <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bone text-espresso transition-colors group-hover:bg-espresso group-hover:text-bone" aria-hidden="true">
                  <Maximize2 className="h-[18px] w-[18px]" />
                </span>
                <span className="sr-only">Preview the {p.name} website</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <ProjectViewer projects={items} state={viewer} onChange={setViewer} />
    </>
  );
}

const SERVICE = PROJECTS.filter((p) => p.group === "service");
const BRANDS = PROJECTS.filter((p) => p.group === "brand");

export default function WorkGrid() {
  return (
    <PillMorphTabs
      ariaLabel="Filter our work"
      items={[
        { value: "all", label: "All", panel: <Grid items={PROJECTS} /> },
        { value: "service", label: "Service businesses", panel: <Grid items={SERVICE} /> },
        { value: "brands", label: "Stores and brands", panel: <Grid items={BRANDS} /> },
      ]}
    />
  );
}
