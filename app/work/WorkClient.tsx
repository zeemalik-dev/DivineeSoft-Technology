"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, SearchX, Sparkles } from "lucide-react";
import { projects } from "@/lib/data/projects";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import { STATS } from "@/lib/data/stats";

const CATEGORIES = [
  { id: "All", label: "All work" },
  { id: "App Development", label: "Mobile apps" },
  { id: "Web Development", label: "Web" },
  { id: "SaaS Product Development", label: "SaaS" },
  { id: "AI Development and Services", label: "AI" },
  { id: "Search Engine Optimization", label: "SEO" },
];

const QUICK_PICKS = [
  { label: "A mobile app", cat: "App Development" },
  { label: "A SaaS platform", cat: "SaaS Product Development" },
  { label: "An AI system", cat: "AI Development and Services" },
  { label: "A website", cat: "Web Development" },
  { label: "More customers (SEO)", cat: "Search Engine Optimization" },
];

export default function WorkClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const publicProjects = projects.filter((p) => p.status !== "draft");
  const liveCount = publicProjects.filter(
    (p) => p.links?.appStore || p.links?.playStore || p.links?.website
  ).length;

  const q = searchQuery.trim().toLowerCase();
  const filtered = publicProjects.filter((project) => {
    const matchesCategory = selectedCategory === "All" || project.categories.includes(selectedCategory);
    const matchesSearch =
      !q ||
      project.meta.title.toLowerCase().includes(q) ||
      project.overview.summary.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-background">
      <PageHero
        align="left"
        breadcrumbs={[{ label: "Work" }]}
        eyebrow="Case studies"
        title={
          <>
            Real platforms.{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
              Real users. Live today.
            </span>
          </>
        }
        subtitle="Every project here is live and used by real people: apps in the App Store, platforms with paying customers, AI handling real calls. Find one like yours and see exactly how we built it."
        stats={[
          { value: `${publicProjects.length}`, label: "Case studies" },
          { value: `${liveCount}`, label: "Live in stores or on the web" },
          { value: `${STATS.countries}+`, label: "Countries reached" },
          { value: `${STATS.appStoreRating}★`, label: "App Store rating" },
        ]}
      >
        <div className="w-full max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-foreground">I&apos;m building…</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PICKS.map((q) => (
              <button
                key={q.cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(q.cat);
                  setSearchQuery("");
                  document.getElementById("work-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
              >
                {q.label}
                <ArrowRight size={13} className="opacity-60" />
              </button>
            ))}
          </div>
        </div>
      </PageHero>

      {/* Sticky filter bar */}
      <div className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="container mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count =
                cat.id === "All"
                  ? publicProjects.length
                  : publicProjects.filter((p) => p.categories.includes(cat.id)).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {cat.label}
                  <span className={`rounded-full px-1.5 text-[10px] ${active ? "bg-white/20" : "bg-muted"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full rounded-full border border-border bg-card py-2.5 pl-9 pr-4 text-sm outline-none transition-colors focus:border-primary"
            />
          </div>
        </div>
      </div>

      <section id="work-grid" className="scroll-mt-24 py-14">
        <div className="container mx-auto max-w-7xl px-5">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-20 text-center">
              <SearchX className="mb-4 text-muted-foreground" size={36} />
              <h2 className="mb-2 text-xl font-bold text-foreground">No projects match that search</h2>
              <p className="mb-6 text-muted-foreground">Try a different keyword or category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white"
              >
                Show all work
              </button>
            </div>
          ) : (
            <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.flatMap((project, i) => {
                  const live = project.links?.appStore || project.links?.playStore || project.links?.website;
                  const card = (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 20, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.25) }}
                    >
                      <Link
                        href={`/work/${project.meta.slug}`}
                        className="spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                          <Image
                            src={project.images.thumbnail}
                            alt={project.meta.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw,(max-width:1024px) 50vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                            {project.links?.appStore && <StoreTag label="App Store" />}
                            {project.links?.playStore && <StoreTag label="Play Store" />}
                            {project.links?.website && <StoreTag label="Web" />}
                          </div>
                          {live && (
                            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34E3A0]" />
                              Live
                            </span>
                          )}
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <div className="mb-3 flex flex-wrap gap-1.5">
                            {project.categories.slice(0, 2).map((cat) => (
                              <span
                                key={cat}
                                className="rounded-full border border-primary/20 bg-primary/8 px-2.5 py-0.5 text-[10px] font-semibold text-primary"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                          <h2 className="mb-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                            {project.meta.title}
                          </h2>
                          <p className="mb-4 line-clamp-2 flex-1 text-sm text-muted-foreground">
                            {project.overview.outcome}
                          </p>
                          <div className="mt-auto flex items-center gap-1 border-t border-border/50 pt-3 text-xs font-semibold text-primary">
                            View case study
                            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                  const showCta = i === 4 || (i === filtered.length - 1 && filtered.length < 5);
                  return showCta ? [card, <EstimateCard key="estimate-cta" />] : [card];
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <CTASection
        eyebrow="Your project next"
        title="Want results like these for your product?"
      />
    </main>
  );
}

function EstimateCard() {
  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <Link
        href="/estimate"
        className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-primary/40 bg-gradient-to-br from-primary to-blue-700 p-7 text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:-translate-y-1"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#34E3A0]/30 blur-3xl" />
        <div className="relative">
          <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
            <Sparkles size={20} />
          </span>
          <h2 className="mb-2 text-2xl font-extrabold leading-tight">Building something like this?</h2>
          <p className="text-sm text-white/80">
            Describe your idea and our AI estimator gives you a price range and timeline in your currency. No sign-up.
          </p>
        </div>
        <span className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-primary transition-colors group-hover:bg-[#34E3A0] group-hover:text-black">
          Get my estimate <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}

function StoreTag({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-white/20 bg-black/50 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
      {label}
    </span>
  );
}
