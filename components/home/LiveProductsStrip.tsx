"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Lock,
  Scissors,
  Users,
} from "lucide-react";
import { ownProducts } from "@/lib/data/products";

const ICONS: Record<string, typeof Scissors> = {
  barberzhub: Scissors,
  "gym-management": Dumbbell,
};

const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Gallery({ name, url, images, featuredCount }: { name: string; url: string; images: string[]; featuredCount: number }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [paused, images.length]);

  const go = (d: number) => setIdx((i) => (i + d + images.length) % images.length);
  const current = images[idx];
  const isFeatured = idx < featuredCount;

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative">
      <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/30 via-transparent to-[#34E3A0]/20 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D16] shadow-2xl">
        {/* Browser bar */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex flex-1 items-center gap-2 truncate rounded-md bg-white/5 px-3 py-1 font-terminal text-[11px] text-white/60">
            <Lock size={10} className="shrink-0 text-[#34E3A0]" />
            {host(url)}
          </div>
          <span className="hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#34E3A0] sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34E3A0]" />
            Live
          </span>
        </div>

        {/* Main image */}
        <div className="group/img relative aspect-[16/10] bg-[#080A12]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src={current}
                alt={`${name} screen ${idx + 1}`}
                fill
                className={isFeatured ? "object-cover" : "object-contain p-3"}
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            aria-label="Previous screen"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white opacity-0 backdrop-blur transition-opacity hover:bg-primary group-hover/img:opacity-100"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next screen"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white opacity-0 backdrop-blur transition-opacity hover:bg-primary group-hover/img:opacity-100"
          >
            <ChevronRight size={16} />
          </button>

          <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-1 font-terminal text-[10px] font-bold text-white backdrop-blur">
            {idx + 1} / {images.length}
          </span>

          {/* Autoplay progress */}
          {!paused && (
            <motion.span
              key={`p-${idx}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4, ease: "linear" }}
              className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-primary to-[#34E3A0]"
            />
          )}
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 overflow-x-auto border-t border-white/10 p-3 [scrollbar-width:none]">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show screen ${i + 1}`}
              onClick={() => setIdx(i)}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-md border-2 bg-[#080A12] transition-all ${
                i === idx ? "border-primary" : "border-transparent opacity-50 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="64px" className={i < featuredCount ? "object-cover" : "object-contain"} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LiveProductsStrip() {
  const [active, setActive] = useState(0);
  const product = ownProducts[active];
  const images = [...product.featuredImages, ...product.screens];

  return (
    <section className="relative overflow-hidden bg-[#05060B] py-24 text-white">
      {/* Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 70% at 85% 0%, rgba(9,75,240,0.3), transparent 60%), radial-gradient(ellipse 50% 60% at 0% 100%, rgba(52,227,160,0.14), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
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
          className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
        >
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#34E3A0]">Our own products</p>
            <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              We don&apos;t just build for clients.{" "}
              <span className="bg-gradient-to-r from-[#6E9BFF] to-[#34E3A0] bg-clip-text text-transparent">
                We run our own.
              </span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-white/65 sm:text-lg lg:justify-self-end">
            BarberzHub and GYM Pro are owned, operated, and scaled by our in-house team every day. The same team, and
            the same standards, build your product.
          </p>
        </motion.div>

        {/* Product switcher */}
        <div role="tablist" aria-label="Our products" className="mb-8 grid gap-3 sm:grid-cols-2">
          {ownProducts.map((p, i) => {
            const Icon = ICONS[p.id] ?? Users;
            const isActive = i === active;
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                  isActive
                    ? "border-primary/60 bg-white/[0.07] shadow-lg shadow-primary/20"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="product-tab-bar"
                    className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-fuchsia-500 via-primary to-[#34E3A0]"
                  />
                )}
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive ? "bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/40" : "bg-white/10 text-white/70"
                  }`}
                >
                  <Icon size={22} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-lg font-bold">{p.name.split(" — ")[0]}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#34E3A0]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#34E3A0]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34E3A0]" />
                      Live
                    </span>
                  </div>
                  <p className="truncate text-sm text-white/55">{p.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active product panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={product.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12"
          >
            <Gallery
              key={product.id}
              name={product.name}
              url={product.liveUrl}
              images={images}
              featuredCount={product.featuredImages.length}
            />

            <div>
              <span className="mb-4 inline-block rounded-full border border-[#34E3A0]/30 bg-[#34E3A0]/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#34E3A0]">
                {product.badge}
              </span>
              <h3 className="mb-2 text-3xl font-extrabold tracking-tight">{product.name}</h3>
              <p className="mb-5 font-semibold text-[#6E9BFF]">{product.tagline}</p>
              <p className="mb-6 leading-relaxed text-white/65">{product.description}</p>

              <ul className="mb-6 grid gap-2.5 sm:grid-cols-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/85">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#34E3A0]" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mb-7 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-sm">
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
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-blue-600 px-6 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/50"
                >
                  Open live product
                  <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <Link
                  href="/products"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  See every screen
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
