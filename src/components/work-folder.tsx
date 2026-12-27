"use client";

import { useState } from "react";
import { getImageProps } from "next/image";
import type React from "react";
import GlassFolder, { type ArtRecipe } from "@/components/ui/glass-folder-cards";
import type { FolderProject } from "@/lib/site-data";

// Back panel artwork in the brand colours.
const ART: Record<"espresso" | "clay", ArtRecipe> = {
  espresso: { style: "marble", colors: ["#1b1310", "#473126", "#9e684c", "#2a1c16", "#e8dccb", "#f8f7f4"], scale: 0.7, warp: 3.3, angle: -0.5, gloss: 0.45, veins: 0.4 },
  clay: { style: "streak", colors: ["#f8f7f4", "#e8dccb", "#9e684c", "#473126", "#c9a48c", "#f8f7f4"], scale: 0.7, warp: 1.5, angle: -0.6, gloss: 0.2, veins: 0 },
};

/** A glass folder holding live sites. Open it, then tap a site to visit it. */
export default function WorkFolder({ title, projects, art = "espresso", delay = 0, firstView = false, mainImage = false }: { title: string; projects: FolderProject[]; art?: "espresso" | "clay"; delay?: number; firstView?: boolean; mainImage?: boolean }) {
  // The folder puts its last file in front, so reverse to lead with the first project.
  const files = projects
    .slice()
    .reverse()
    .map((p) => {
      // Shown 276px wide. Desktop asks for the same file as the grid on the work page, so it downloads once.
      const { props } = getImageProps({ src: p.image, alt: "", width: 1200, height: 750, sizes: "(min-width: 1024px) 360px, 276px" });
      return { name: p.title, meta: "Visit site", image: props.src, imageSrcSet: props.srcSet, imageSizes: props.sizes, href: p.url };
    });
  // More sites means a tighter stack, so a full folder does not run off the top of the screen.
  const many = files.length > 4;
  const stack = many ? 44 : 58;
  // Open, the sites rise well above the folder, so make room for them instead of covering the heading.
  const openPad = Math.round((files.length - 1) * stack * (320 / 340)) + 62;
  const [open, setOpen] = useState(false);
  return (
    <div className="flex justify-center transition-[padding] duration-700 ease-out motion-reduce:transition-none" style={{ paddingTop: open ? openPad : 56 }}>
      <GlassFolder
        open={open}
        onOpenChange={setOpen}
        label={title}
        meta="A few we look after"
        art={ART[art]}
        seed={art === "espresso" ? 7 : 4}
        files={files}
        maxVisible={files.length}
        eagerImages={firstView}
        mainImage={mainImage}
        action="none"
        width={320}
        appearDelay={delay}
        style={{ "--gf-open-stack": stack + "px", "--gf-rest-stack": many ? "6px" : "15px" } as React.CSSProperties}
      />
    </div>
  );
}
