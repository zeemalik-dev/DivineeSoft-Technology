"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, SearchX, HelpCircle, type LucideIcon } from "lucide-react";
import { services, faqs } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";

type Group = { id: string; title: string; icon: LucideIcon; items: { question: string; answer: string }[] };

const GROUPS: Group[] = [
  { id: "general", title: "General", icon: HelpCircle, items: faqs },
  ...services
    .filter((s) => s.faqs && s.faqs.length > 0)
    .map((s) => ({ id: s.id, title: s.title, icon: s.icon as LucideIcon, items: s.faqs! })),
];

export default function FAQsClient() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(`general-0`);

  const q = query.trim().toLowerCase();
  const groups = useMemo(
    () =>
      GROUPS.map((g) => ({
        ...g,
        items: g.items
          .map((it, i) => ({ ...it, key: `${g.id}-${i}` }))
          .filter((it) => !q || it.question.toLowerCase().includes(q) || it.answer.toLowerCase().includes(q)),
      })).filter((g) => g.items.length > 0),
    [q]
  );
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <main className="min-h-screen bg-background">
      <PageHero
        breadcrumbs={[{ label: "FAQs" }]}
        eyebrow="Help center"
        title={
          <>
            Answers before{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
              you even ask.
            </span>
          </>
        }
        subtitle="Everything about our services, process, pricing, and how we partner with you, in one place."
      >
        <div className="relative mt-2 w-full max-w-xl">
          <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions, e.g. pricing, timeline, SEO..."
            aria-label="Search FAQs"
            className="h-14 w-full rounded-full border border-border bg-card pl-13 pr-5 text-sm text-foreground shadow-xl shadow-black/5 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
        </div>
      </PageHero>

      <section className="py-16">
        <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Topic nav */}
          <nav aria-label="FAQ topics" className="min-w-0 self-start lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Topics</p>
            <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:px-0">
              {groups.map((g) => {
                const Icon = g.icon;
                return (
                  <li key={g.id} className="shrink-0">
                    <a
                      href={`#${g.id}`}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      <Icon size={16} className="shrink-0 text-primary" />
                      <span className="whitespace-nowrap lg:min-w-0 lg:truncate">{g.title}</span>
                      <span className="ml-auto rounded-full bg-muted px-2 text-[11px]">{g.items.length}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-14">
            {q && (
              <p className="text-sm text-muted-foreground">
                {total} result{total === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
              </p>
            )}

            {groups.length === 0 && (
              <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-16 text-center">
                <SearchX size={36} className="mb-4 text-muted-foreground" />
                <h2 className="mb-2 text-xl font-bold text-foreground">No answers found</h2>
                <p className="text-muted-foreground">Try another word, or ask us directly below.</p>
              </div>
            )}

            {groups.map((g) => {
              const Icon = g.icon;
              return (
                <section key={g.id} id={g.id} className="scroll-mt-28">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/25">
                      <Icon size={20} />
                    </div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-foreground">{g.title}</h2>
                  </div>
                  <div className="flex flex-col gap-3">
                    {g.items.map((it) => {
                      const isOpen = open === it.key;
                      return (
                        <div
                          key={it.key}
                          className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                            isOpen
                              ? "border-primary/40 bg-card shadow-xl shadow-primary/10"
                              : "border-border bg-card/60 hover:border-primary/25 hover:bg-card"
                          }`}
                        >
                          <span
                            className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-[#34E3A0] transition-opacity ${
                              isOpen ? "opacity-100" : "opacity-0"
                            }`}
                          />
                          <h3>
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              aria-controls={`${it.key}-panel`}
                              onClick={() => setOpen(isOpen ? null : it.key)}
                              className="group flex w-full items-center gap-4 px-6 py-5 text-left"
                            >
                              <span
                                className={`flex-1 text-base font-semibold leading-snug sm:text-lg ${
                                  isOpen ? "text-foreground" : "text-foreground/90 group-hover:text-primary"
                                }`}
                              >
                                {it.question}
                              </span>
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                                  isOpen
                                    ? "rotate-45 border-primary bg-primary text-white"
                                    : "border-border text-muted-foreground group-hover:border-primary/40 group-hover:text-primary"
                                }`}
                              >
                                <Plus size={16} />
                              </span>
                            </button>
                          </h3>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                id={`${it.key}-panel`}
                                role="region"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground sm:pr-16 sm:text-base">
                                  {it.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection eyebrow="Still have questions?" title="Talk to the engineers who would build it." />
    </main>
  );
}
