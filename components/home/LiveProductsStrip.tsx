"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Globe,
  Scissors,
  Users,
} from "lucide-react";
import { ownProducts, type OwnProduct } from "@/lib/data/products";

const ICONS: Record<string, typeof Scissors> = {
  barberzhub: Scissors,
  "gym-management": Dumbbell,
};

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const shortName = (name: string) => name.split(" — ")[0];

/** Swipeable row of app screens (9:16 phone screenshots). */
function ScreenRail({ product }: { product: OwnProduct }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir: number) => {
    const el = railRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
          Inside the app <span className="text-white/30">· {product.screens.length} screens</span>
        </p>
        <div className="hidden items-center gap-2 sm:flex">
          {[
            { dir: -1, on: canPrev, Icon: ChevronLeft, label: "Previous screens" },
            { dir: 1, on: canNext, Icon: ChevronRight, label: "Next screens" },
          ].map(({ dir, on, Icon, label }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={!on}
              onClick={() => scroll(dir)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-30"
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={railRef}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:gap-4 sm:px-8 [&::-webkit-scrollbar]:h-0"
      >
        {product.screens.map((src, i) => (
          <div
            key={src}
            className="group/screen relative aspect-[9/16] w-[40%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#080A12] min-[480px]:w-[30%] sm:w-[22%] lg:w-[15%]"
          >
            <Image
              src={src}
              alt={`${shortName(product.name)} app screen ${i + 1}`}
              fill
              sizes="(max-width: 480px) 40vw, (max-width: 640px) 30vw, (max-width: 1024px) 22vw, 200px"
              className="object-cover transition-transform duration-500 group-hover/screen:scale-[1.03]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LiveProductsStrip() {
  const [active, setActive] = useState(0);
  const product = ownProducts[active];
  const ActiveIcon = ICONS[product.id] ?? Users;

  return (
    <section className="relative overflow-hidden bg-[#05060B] py-16 text-white sm:py-24">
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 70% at 85% 0%, rgba(9,75,240,0.3), transparent 60%), radial-gradient(ellipse 50% 60% at 0% 100%, rgba(52,227,160,0.14), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="container relative mx-auto max-w-7xl px-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 grid gap-4 sm:mb-10 sm:gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#34E3A0]">Our own products</p>
            <h2 className="text-[1.75rem] font-extrabold leading-[1.08] tracking-tight min-[400px]:text-3xl sm:text-5xl">
              We don&apos;t just build for clients.{" "}
              <span className="bg-gradient-to-r from-[#6E9BFF] to-[#34E3A0] bg-clip-text text-transparent">
                We run our own.
              </span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-white/65 sm:text-lg lg:justify-self-end">
            BarberzHub and GYM Pro are owned, operated, and scaled by our in-house team every day. The same team, and
            the same standards, build your product.
          </p>
        </motion.div>

        {/* Product switcher (segmented control) */}
        <div
          role="tablist"
          aria-label="Our products"
          className="mb-5 grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1 sm:mb-6 sm:inline-grid sm:min-w-[440px]"
        >
          {ownProducts.map((p, i) => {
            const Icon = ICONS[p.id] ?? Users;
            const isActive = i === active;
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                id={`own-product-tab-${p.id}`}
                aria-selected={isActive}
                aria-controls="own-product-panel"
                onClick={() => setActive(i)}
                className={`relative flex min-w-0 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors sm:justify-start sm:gap-3 sm:px-4 sm:py-3 sm:text-base ${
                  isActive ? "text-white" : "text-white/55 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="own-product-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-blue-700 shadow-lg shadow-primary/30"
                  />
                )}
                <Icon size={18} className="relative shrink-0" />
                <span className="relative truncate">{shortName(p.name)}</span>
                <span
                  className={`relative ml-auto hidden h-2 w-2 shrink-0 rounded-full sm:block ${
                    isActive ? "bg-[#34E3A0]" : "bg-[#34E3A0]/50"
                  }`}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>

        {/* Spotlight card */}
        <AnimatePresence mode="wait">
          <motion.article
            key={product.id}
            id="own-product-panel"
            role="tabpanel"
            aria-labelledby={`own-product-tab-${product.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] shadow-2xl shadow-black/40"
          >
            {/* Header: identity + live links */}
            <div className="relative overflow-hidden border-b border-white/10 p-4 sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary/25 blur-3xl" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-700 text-white shadow-xl shadow-primary/30 sm:h-16 sm:w-16">
                    <ActiveIcon className="size-6 sm:size-7" />
                  </div>
                  <div className="min-w-0">
                    <span className="mb-1.5 inline-block rounded-full border border-[#34E3A0]/30 bg-[#34E3A0]/10 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-[#34E3A0] sm:text-[10px]">
                      {product.badge}
                    </span>
                    <h3 className="truncate text-2xl font-extrabold tracking-tight sm:text-4xl">{shortName(product.name)}</h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 font-terminal text-[11px] text-white/85 transition-colors hover:border-[#34E3A0]/50 sm:text-xs"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#34E3A0]" />
                    <span className="truncate">{host(product.liveUrl)}</span>
                  </a>
                  {product.countries && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/90 px-3 py-1.5 text-[11px] font-bold text-white shadow sm:text-xs">
                      <Globe size={12} />
                      {product.countries} countries
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Body: on phones the app screens come first (the visual), then the story */}
            <div className="flex flex-col gap-8 p-4 sm:gap-10 sm:p-8">
              <div className="order-1 lg:order-2">
                <ScreenRail key={product.id} product={product} />
              </div>

              <div className="order-2 grid gap-8 lg:order-1 lg:grid-cols-2 lg:gap-12">
                {/* Story + CTAs */}
                <div>
                  <p className="mb-3 text-[15px] font-semibold text-[#6E9BFF] sm:text-lg">{product.tagline}</p>
                  <p className="mb-5 text-[15px] leading-relaxed text-white/65 sm:text-base">{product.description}</p>

                  <div className="mb-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-sm sm:p-4">
                    <Users size={18} className="mt-0.5 shrink-0 text-[#6E9BFF]" />
                    <span className="text-white/70">
                      <strong className="text-white">Built for:</strong> {product.whoItsFor}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-primary to-blue-600 px-6 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/50"
                    >
                      Open live product
                      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <Link
                      href="/products"
                      className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      See every screen
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">What it does</p>
                  <ul className="grid gap-3 min-[480px]:grid-cols-2 min-[480px]:gap-2.5">
                    {product.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm leading-snug text-white/85 min-[480px]:rounded-xl min-[480px]:border min-[480px]:border-white/[0.08] min-[480px]:bg-white/[0.03] min-[480px]:p-3"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#34E3A0]/15 text-[#34E3A0]">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
