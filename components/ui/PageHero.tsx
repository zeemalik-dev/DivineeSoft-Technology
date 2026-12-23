"use client";

import Link from "next/link";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { configureCalUi, DEFAULT_CAL_LINK, openCalModal, watchCalThemeChanges } from "@/lib/cal";
import { STATS } from "@/lib/data/stats";

type Crumb = { label: string; href?: string };

interface PageHeroProps {
  title: React.ReactNode;
  subtitle?: string;
  eyebrow?: string;
  align?: "center" | "left";
  /** Show the standard proof strip (live products, countries, rating, years) */
  showBadge?: boolean;
  /** Custom stats strip; overrides the standard proof strip */
  stats?: { value: string; label: string }[];
  breadcrumbs?: Crumb[];
  buttons?: {
    primary?: {
      text: string;
      action?: "link" | "modal";
      href?: string;
    };
    secondary?: {
      text: string;
      href: string;
    };
  } | null;
  children?: React.ReactNode;
}

const DEFAULT_STATS = [
  { value: `${STATS.liveApps}+`, label: "Live products" },
  { value: `${STATS.countries}+`, label: "Countries reached" },
  { value: `${STATS.appStoreRating}★`, label: "App Store rating" },
  { value: "100%", label: "Code ownership" },
];

/** Counts a stat like "40+", "5.0★" or "18" up from zero when it scrolls into view. */
function StatValue({ value }: { value: string }) {
  const m = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = m ? parseFloat(m[1]) : NaN;
  const decimals = m?.[1].includes(".") ? m[1].split(".")[1].length : 0;
  const animatable = m && !(target >= 1900 && target <= 2100); // leave years alone
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!animatable || !inView || reduce) return;
    const c = animate(0, target, { duration: 1.4, ease: "easeOut", onUpdate: setN });
    return () => c.stop();
  }, [animatable, inView, reduce, target]);

  if (!animatable) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      <span className="text-[#34E3A0]">{m![2]}</span>
    </span>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
});

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  align = "center",
  showBadge = false,
  stats,
  breadcrumbs,
  buttons,
  children,
}: PageHeroProps) {
  useEffect(() => {
    if (buttons?.primary?.action !== "modal") return;
    void configureCalUi();
    const stopWatching = watchCalThemeChanges();
    return () => stopWatching();
  }, [buttons?.primary?.action]);

  const isCenter = align === "center";
  const strip = stats ?? (showBadge ? DEFAULT_STATS : null);

  return (
    <section className="spotlight relative overflow-hidden border-b border-border bg-background pt-12 pb-16 md:pt-16 md:pb-20">
      {/* Grid backdrop (slowly panning) */}
      <div
        className="grid-pan pointer-events-none absolute inset-0 opacity-50 dark:opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(to right,rgba(9,75,240,0.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(9,75,240,0.06) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 30%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 30%, black, transparent)",
        }}
      />
      {/* Aurora glows */}
      <div className="aurora-blob pointer-events-none absolute -left-32 -top-24 h-[460px] w-[460px] rounded-full bg-primary/15 blur-3xl" />
      <div
        className="aurora-blob pointer-events-none absolute -right-32 top-10 h-[380px] w-[380px] rounded-full bg-[#34E3A0]/12 blur-3xl"
        style={{ animationDelay: "-6s", animationDuration: "22s" }}
      />
      <div
        className="aurora-blob pointer-events-none absolute bottom-[-180px] left-1/3 h-[320px] w-[520px] rounded-full bg-blue-500/10 blur-3xl"
        style={{ animationDelay: "-12s", animationDuration: "26s" }}
      />
      {/* Top hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5">
        <div
          className={cn(
            "flex flex-col",
            isCenter ? "mx-auto items-center text-center max-w-4xl" : "items-start text-left max-w-4xl"
          )}
        >
          {breadcrumbs && breadcrumbs.length > 0 && (
            <motion.nav {...fade(0)} aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                {breadcrumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight size={12} className="opacity-60" />
                    {c.href ? (
                      <Link href={c.href} className="hover:text-primary transition-colors">
                        {c.label}
                      </Link>
                    ) : (
                      <span className="text-foreground">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </motion.nav>
          )}

          {eyebrow && (
            <motion.div
              {...fade(0.05)}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34E3A0] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34E3A0]" />
              </span>
              {eyebrow}
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 text-[clamp(2.2rem,5vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight text-foreground"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              {...fade(0.18)}
              className={cn(
                "text-base sm:text-xl leading-relaxed text-muted-foreground",
                isCenter ? "max-w-2xl" : "max-w-3xl",
                buttons || strip ? "mb-10" : ""
              )}
            >
              {subtitle}
            </motion.p>
          )}

          {buttons && (
            <motion.div
              {...fade(0.26)}
              className={cn("flex w-full flex-col gap-3 sm:w-auto sm:flex-row", isCenter && "sm:justify-center")}
            >
              {buttons.primary &&
                (buttons.primary.action === "modal" || !buttons.primary.href ? (
                  <button
                    type="button"
                    onClick={() => openCalModal(DEFAULT_CAL_LINK)}
                    className="btn-sheen group inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40"
                  >
                    <Calendar className="size-4" />
                    {buttons.primary.text}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </button>
                ) : (
                  <Link
                    href={buttons.primary.href}
                    className="btn-sheen group inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40"
                  >
                    {buttons.primary.text}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}

              {buttons.secondary && (
                <Link
                  href={buttons.secondary.href}
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted"
                >
                  {buttons.secondary.text}
                </Link>
              )}
            </motion.div>
          )}

          {children}

          {strip && (
            <motion.div
              {...fade(0.34)}
              className={cn(
                "mt-12 grid w-full grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-sm sm:grid-cols-4",
                isCenter ? "max-w-3xl" : "max-w-4xl"
              )}
            >
              {strip.map((s, i) => (
                <div
                  key={s.label}
                  className={cn(
                    "px-4 py-5 text-center border-border",
                    i % 2 === 1 && "border-l",
                    i > 1 && "border-t sm:border-t-0",
                    i > 0 && "sm:border-l"
                  )}
                >
                  <div className="text-2xl sm:text-3xl font-black tracking-tight text-foreground tabular-nums">
                    <StatValue value={s.value} />
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
