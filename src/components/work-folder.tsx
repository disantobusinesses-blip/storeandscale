"use client";

import { useState } from "react";
import GlassFolder, { type ArtRecipe } from "@/components/ui/glass-folder-cards";
import type { FolderProject } from "@/lib/site-data";

// Back panel artwork in the brand colours.
const ART: Record<"espresso" | "clay", ArtRecipe> = {
  espresso: { style: "marble", colors: ["#1b1310", "#473126", "#9e684c", "#2a1c16", "#e8dccb", "#f8f7f4"], scale: 0.7, warp: 3.3, angle: -0.5, gloss: 0.45, veins: 0.4 },
  clay: { style: "streak", colors: ["#f8f7f4", "#e8dccb", "#9e684c", "#473126", "#c9a48c", "#f8f7f4"], scale: 0.7, warp: 1.5, angle: -0.6, gloss: 0.2, veins: 0 },
};

/** A glass folder holding up to four live sites. Open it, then tap a site to visit it. */
export default function WorkFolder({ title, projects, art = "espresso", delay = 0 }: { title: string; projects: FolderProject[]; art?: "espresso" | "clay"; delay?: number }) {
  // The folder shows its last four files with the last one in front, so reverse to lead with the first project.
  const files = projects
    .slice(0, 4)
    .reverse()
    .map((p) => ({ name: p.title, meta: "Visit site", image: p.image, href: p.url }));
  // Open, the sites rise well above the folder, so make room for them instead of covering the heading.
  const [open, setOpen] = useState(false);
  return (
    <div className={"flex justify-center transition-[padding] duration-700 ease-out motion-reduce:transition-none " + (open ? "pt-[230px]" : "pt-14")}>
      <GlassFolder open={open} onOpenChange={setOpen} label={title} meta="A few we look after" art={ART[art]} seed={art === "espresso" ? 7 : 4} files={files} action="none" width={320} appearDelay={delay} />
    </div>
  );
}
