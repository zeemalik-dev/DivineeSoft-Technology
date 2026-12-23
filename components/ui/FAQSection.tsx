"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";

export type FAQItem = {
  question: string;
  answer: string;
};

interface FAQSectionProps {
  title: string;
  titleHighlight?: string;
  description: string;
  items: readonly FAQItem[];
  showLink?: boolean;
  /** Emit FAQPage JSON-LD (disable when the page already outputs it) */
  schema?: boolean;
}

export default function FAQSection({ title, titleHighlight, description, items, showLink = false, schema: withSchema = true }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <section className="relative overflow-hidden bg-background py-24">
      {withSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      )}
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-5">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="self-start lg:sticky lg:top-32">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">FAQ</p>
            <h2 className="mb-5 text-3xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              {title}{" "}
              {titleHighlight && (
                <span className="bg-gradient-to-r from-primary to-[#34E3A0] bg-clip-text text-transparent">
                  {titleHighlight}
                </span>
              )}
            </h2>
            <p className="mb-8 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
            {showLink && (
              <Link
                href="/faqs"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90"
              >
                View all FAQs
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {items.map((faq, i) => {
              const isOpen = openIndex === i;
              const id = `faq-${i}`;
              return (
                <div
                  key={faq.question}
                  className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-primary/40 bg-card shadow-xl shadow-primary/10"
                      : "border-border bg-card/60 hover:border-primary/25 hover:bg-card"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-[#34E3A0] transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <h3>
                    <button
                      type="button"
                      id={`${id}-btn`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-panel`}
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="group flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span
                        className={`flex-1 text-base font-semibold leading-snug transition-colors sm:text-lg ${
                          isOpen ? "text-foreground" : "text-foreground/90 group-hover:text-primary"
                        }`}
                      >
                        {faq.question}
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
                        id={`${id}-panel`}
                        role="region"
                        aria-labelledby={`${id}-btn`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:pr-16 sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
