import Image from "next/image";
import { Star } from "lucide-react";
import { projects } from "@/lib/data/projects";
import { STATS } from "@/lib/data/stats";

// Unique client brands pulled from real project data (first part of each title)
const BRANDS = Array.from(
  new Map(
    projects.map((p) => {
      const name = p.meta.title.split(/\s[—–-]\s/)[0].trim();
      return [name.toLowerCase(), { name, image: p.images.thumbnail }];
    })
  ).values()
);

export default function TrustMarquee() {
  const row = [...BRANDS, ...BRANDS];

  return (
    <section
      aria-label="Clients and products"
      className="relative border-y border-border bg-card/60 py-8 overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl px-5 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground text-center md:text-left">
          Trusted by founders &amp; businesses in{" "}
          <span className="text-foreground">{STATS.countries}+ countries</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="text-foreground">{STATS.appStoreRating}</span> App Store rating
          </span>
          <span className="hidden sm:inline h-3 w-px bg-border" />
          <span>
            <span className="text-foreground">{STATS.liveApps}+</span> live products
          </span>
          <span className="hidden sm:inline h-3 w-px bg-border" />
          <span>Delivering since 2021</span>
        </div>
      </div>

      <div
        className="relative"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="flex w-max gap-4 will-change-transform animate-[ticker-scroll_60s_linear_infinite] hover:[animation-play-state:paused]">
          {row.map((b, i) => (
            <div
              key={`${b.name}-${i}`}
              className="flex items-center gap-3 rounded-full border border-border bg-background px-4 py-2 grayscale hover:grayscale-0 opacity-80 hover:opacity-100 hover:border-primary/40 transition-all duration-300"
            >
              <span className="relative h-7 w-7 overflow-hidden rounded-full bg-muted">
                <Image src={b.image} alt="" fill sizes="28px" className="object-cover" />
              </span>
              <span className="whitespace-nowrap text-sm font-bold tracking-tight text-foreground">
                {b.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
