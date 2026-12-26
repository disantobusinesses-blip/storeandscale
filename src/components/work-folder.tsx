"use client";

import * as React from "react";
import GlassFolder, { type ArtRecipe } from "@/components/ui/glass-folder-cards";
import ProjectViewer, { isPlainClick, type ViewerState } from "@/components/project-viewer";
import type { Project } from "@/lib/work";

// Back panel artwork in the brand colours.
const ART: Record<"espresso" | "clay", ArtRecipe> = {
  espresso: { style: "marble", colors: ["#1b1310", "#473126", "#9e684c", "#2a1c16", "#e8dccb", "#f8f7f4"], scale: 0.7, warp: 3.3, angle: -0.5, gloss: 0.45, veins: 0.4 },
  clay: { style: "streak", colors: ["#f8f7f4", "#e8dccb", "#9e684c", "#473126", "#c9a48c", "#f8f7f4"], scale: 0.7, warp: 1.5, angle: -0.6, gloss: 0.2, veins: 0 },
};

/** A glass folder holding up to four live sites. Open it, then tap a site to scroll through its design. */
export default function WorkFolder({ title, projects, art = "espresso", delay = 0 }: { title: string; projects: Project[]; art?: "espresso" | "clay"; delay?: number }) {
  const [viewer, setViewer] = React.useState<ViewerState>(null);
  const shown = projects.slice(0, 4);
  // The folder shows its last four files with the last one in front, so reverse to lead with the first project.
  const ordered = [...shown].reverse();
  const files = ordered.map((p) => ({ name: p.name, meta: "Preview", image: `/work/d-${p.slug}.webp`, href: p.url, ariaLabel: `Preview the ${p.name} website` }));
  return (
    <div className="flex justify-center pt-14">
      <GlassFolder
        label={title}
        meta="A few we look after"
        art={ART[art]}
        seed={art === "espresso" ? 7 : 4}
        files={files}
        action="none"
        width={320}
        appearDelay={delay}
        onFileSelect={(_, i, e) => {
          if (!isPlainClick(e)) return;
          e.preventDefault();
          setViewer({ slug: ordered[i].slug, from: e.currentTarget.getBoundingClientRect() });
        }}
      />
      <ProjectViewer projects={shown} state={viewer} onChange={setViewer} />
    </div>
  );
}
