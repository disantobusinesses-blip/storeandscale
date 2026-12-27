import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import PillMorphTabs from "@/components/ui/pill-morph-tabs";

type Project = { slug: string; name: string; type: "Shopify store" | "Custom website"; line: string; url: string };

// Tabs group by who the site is for, so no tab is left holding a single site.
const SERVICE = new Set(["senator", "logiplan", "eay", "earthborne", "estetica", "reborn", "azzura", "tamar", "jpp"]);

const PROJECTS: Project[] = [
  { slug: "halo", name: "HALO", type: "Shopify store", line: "Electric ride-on carry-on luggage", url: "https://haloluggage.com" },
  { slug: "bynd", name: "BYND MOTION", type: "Custom website", line: "CGI and content studio", url: "https://byndmotion.com" },
  { slug: "globalconnect", name: "The Global Connect", type: "Custom website", line: "China sourcing for Australian businesses", url: "https://theglobalconnect.com.au" },
  { slug: "senator", name: "Senator Developments", type: "Custom website", line: "Luxury home renovations and commercial fitouts, Melbourne", url: "https://senatordevelopments.com.au" },
  { slug: "logiplan", name: "LogiPlan", type: "Custom website", line: "Commercial cleaning and facilities management, Melbourne", url: "https://www.logiplan.com.au" },
  { slug: "eay", name: "EAY Electrical", type: "Custom website", line: "Licensed electricians, Melbourne", url: "https://eayelectrical.com.au" },
  { slug: "earthborne", name: "Earthborne By Design", type: "Custom website", line: "Interior design studio, Gold Coast", url: "https://www.earthbornebydesign.com.au" },
  { slug: "estetica", name: "Estética Socials", type: "Custom website", line: "Social media studio, Sydney", url: "https://esteticasydney.com" },
  { slug: "reborn", name: "Reborn Physiques", type: "Custom website", line: "Online bodybuilding and lifestyle coaching", url: "https://rebornphysiques.com" },
  { slug: "azzura", name: "Azzura Consulting", type: "Custom website", line: "Business strategy consulting", url: "https://www.azzuraconsulting.com.au" },
  { slug: "tamar", name: "Tamar Cabinets", type: "Custom website", line: "Bespoke cabinetry and joinery, Melbourne", url: "https://www.tamarcabinets.com.au" },
  { slug: "jpp", name: "Just Pro Plumbing", type: "Custom website", line: "Licensed plumbers, Sydney", url: "https://www.justproplumbing.com.au" },
  { slug: "onyx", name: "Onyx Global", type: "Custom website", line: "Travel card and digital wallet", url: "https://onyxglobal.com.au" },
];

function Grid({ items }: { items: Project[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
      {items.map((p) => (
        <li key={p.slug}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-[24px] border border-[#e2d9cc] bg-white"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <Image
                src={`/work/d-${p.slug}.webp`}
                alt={`${p.name} website homepage`}
                width={1200}
                height={750}
                // Phones reuse the file the folder above already fetched (640px or 828px wide).
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 276px"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex items-start justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-clay">{p.type}</p>
                <h3 className="mt-1.5 text-lg font-bold text-ink">{p.name}</h3>
                <p className="mt-0.5 text-[15px] text-muted-foreground">{p.line}</p>
              </div>
              <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bone text-espresso group-hover:bg-espresso group-hover:text-bone" aria-hidden="true">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <span className="sr-only">Visit {p.name} (opens in a new tab)</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function WorkGrid() {
  return (
    <PillMorphTabs
      ariaLabel="Filter our work"
      items={[
        { value: "all", label: "All", panel: <Grid items={PROJECTS} /> },
        { value: "service", label: "Service businesses", panel: <Grid items={PROJECTS.filter((p) => SERVICE.has(p.slug))} /> },
        { value: "brands", label: "Stores and brands", panel: <Grid items={PROJECTS.filter((p) => !SERVICE.has(p.slug))} /> },
      ]}
    />
  );
}
