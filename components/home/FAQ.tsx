"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MessageCircle,
  Mail,
  HelpCircle,
  Wallet,
  ShieldCheck,
  LifeBuoy,
  LayoutGrid,
} from "lucide-react";
import { openCalModal } from "@/lib/cal";

type Category = "general" | "pricing" | "ownership" | "support";

type HomeFAQ = {
  category: Category;
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

const CATEGORIES: { id: Category | "all"; label: string; icon: typeof HelpCircle }[] = [
  { id: "all", label: "All questions", icon: LayoutGrid },
  { id: "general", label: "Getting started", icon: HelpCircle },
  { id: "pricing", label: "Pricing & timeline", icon: Wallet },
  { id: "ownership", label: "Ownership & security", icon: ShieldCheck },
  { id: "support", label: "Launch & support", icon: LifeBuoy },
];

const HOME_FAQS: HomeFAQ[] = [
  {
    category: "general",
    question: "What exactly does DivineeSoft build?",
    answer:
      "We design and engineer mobile apps (iOS & Android with Flutter or native), web and SaaS platforms, AI agents and automation (voice agents, chatbots, document processing), and the cloud infrastructure that runs them. We also operate our own live products, BarberzHub and GYM Pro.",
    link: { href: "/services", label: "Explore our services" },
  },
  {
    category: "general",
    question: "Which industries do you have experience in?",
    answer:
      "We have shipped live platforms for salons and barbers, gyms and fitness, on-demand home services, classifieds and marketplaces, fintech (escrow & wallets), e-learning, fuel delivery, and AI-powered field-service dispatch.",
    link: { href: "/work", label: "Browse our work" },
  },
  {
    category: "general",
    question: "Can you work in US, UK, or Middle East time zones?",
    answer:
      "Yes. Our Lahore engineering team works with overlapping hours for US, UK, and MENA clients, with weekly live demos, shared project boards, and direct Slack or WhatsApp access to the engineers building your product.",
  },
  {
    category: "pricing",
    question: "How long does it take to build an MVP or mobile app?",
    answer:
      "A focused MVP typically ships in 6–10 weeks, with weekly staging builds so you can test progress at every step. Larger marketplaces or SaaS platforms usually take 10–16 weeks.",
  },
  {
    category: "pricing",
    question: "What does a typical project cost?",
    answer:
      "Cost depends on scope, platforms (iOS, Android, Web), and integrations such as payments, real-time features, or AI. Our free 60-second Project Estimator gives you an instant price range and timeline, and a strategy call turns that into a detailed quote.",
    link: { href: "/estimate", label: "Try the Project Estimator" },
  },
  {
    category: "pricing",
    question: "Which engagement models do you offer?",
    answer:
      "Three: a Fixed-Price MVP with a clear scope and timeline, a Dedicated Team billed monthly that works only on your product, and a long-term Product Partnership where we act as your technical co-founder team.",
    link: { href: "/partnership", label: "Compare engagement models" },
  },
  {
    category: "pricing",
    question: "How will I track progress during the build?",
    answer:
      "Every week you get a live demo and a fresh staging build you can click through yourself. You also get a shared project board and direct chat with the team, so there are no black boxes and no surprise invoices.",
  },
  {
    category: "ownership",
    question: "Who owns the source code and intellectual property?",
    answer:
      "You do, 100% from day one. All repositories, cloud accounts, App Store accounts, domains, and databases belong to your company, with zero vendor lock-in.",
  },
  {
    category: "ownership",
    question: "Do you sign NDAs before we share our idea?",
    answer:
      "Always. We sign a mutual NDA on request before discovery calls or before reviewing any product brief.",
  },
  {
    category: "support",
    question: "Do you handle App Store and Play Store publishing?",
    answer:
      "Yes. Launch includes App Store and Google Play submission, production deployment, DNS, monitoring, and analytics setup. We handle the full launch so you can focus on your users.",
  },
  {
    category: "support",
    question: "Do you provide support and maintenance after launch?",
    answer:
      "Yes. Unlike freelancers who disappear after handover, we offer 24/7 uptime monitoring, OS and security updates, and ongoing feature iterations. We have run BarberzLink LLC's platforms this way for over 4 years.",
  },
  {
    category: "support",
    question: "Can you keep scaling the product after the MVP?",
    answer:
      "That is what we are built for. Many clients move from a Fixed-Price MVP into a Dedicated Team or Product Partnership, so the same engineers who built version one keep growing it.",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: HomeFAQ;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = `home-faq-${index}`;
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
        isOpen
          ? "border-primary/40 bg-card shadow-xl shadow-primary/10"
          : "border-border bg-card/60 hover:border-primary/25 hover:bg-card"
      }`}
    >
      {/* Active accent bar */}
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
          onClick={onToggle}
          className="group flex w-full items-center gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5 text-left"
        >
          <span
            className={`hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-terminal text-xs font-bold transition-colors ${
              isOpen ? "bg-primary text-white" : "bg-muted text-muted-foreground group-hover:text-primary"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`min-w-0 flex-1 text-[15px] sm:text-lg font-semibold leading-snug transition-colors ${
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
            <div className="px-4 pb-5 sm:pb-6 sm:pl-[4.75rem] sm:pr-16">
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {faq.answer}
              </p>
              {faq.link && (
                <Link
                  href={faq.link.href}
                  className="group/link mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {faq.link.label}
                  <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [active, setActive] = useState<Category | "all">("all");
  const [openQuestion, setOpenQuestion] = useState<string | null>(HOME_FAQS[0].question);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [tabEdges, setTabEdges] = useState({ start: true, end: false, progress: 0, ratio: 1 });

  const visible = active === "all" ? HOME_FAQS : HOME_FAQS.filter((f) => f.category === active);

  // Track the mobile tab scroller's position for the arrows, edge fades and progress bar.
  const updateTabEdges = useCallback(() => {
    const el = tabsRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const start = max <= 1 || el.scrollLeft <= 2;
    const end = max <= 1 || el.scrollLeft >= max - 2;
    const progress = max <= 1 ? 0 : el.scrollLeft / max;
    const ratio = el.scrollWidth ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
    setTabEdges((p) =>
      p.start === start && p.end === end && Math.abs(p.progress - progress) < 0.01 && p.ratio === ratio
        ? p
        : { start, end, progress, ratio }
    );
  }, []);

  useEffect(() => {
    const el = tabsRef.current;
    if (!el) return;
    updateTabEdges();
    const ro = new ResizeObserver(updateTabEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [updateTabEdges]);

  const scrollTabs = (dir: number) => {
    const el = tabsRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const selectCategory = (id: Category | "all") => {
    setActive(id);
    // Bring the tapped tab fully into view in the mobile scroller.
    const tab = tabsRef.current?.querySelector<HTMLElement>(`[data-tab="${id}"]`);
    tab?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    const first = id === "all" ? HOME_FAQS[0] : HOME_FAQS.find((f) => f.category === id);
    setOpenQuestion(first?.question ?? null);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className="relative overflow-hidden bg-background py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-5">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* Left column */}
          <div className="lg:sticky lg:top-32 self-start">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">FAQ</p>
            <h2 className="text-[1.75rem] min-[400px]:text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-foreground mb-4 sm:mb-5">
              Questions founders ask{" "}
              <span className="bg-gradient-to-r from-primary to-[#34E3A0] bg-clip-text text-transparent">
                before we start.
              </span>
            </h2>
            <p className="text-muted-foreground text-[15px] sm:text-lg leading-relaxed mb-6 sm:mb-8">
              Straight answers on timelines, pricing, code ownership, and how we support
              your product after launch.
            </p>

            {/* Category filter: a swipeable tab scroller on phones/tablets, a vertical list on desktop */}
            <div className="relative -mx-5 mb-2 lg:mx-0 lg:mb-8">
            <div
              ref={tabsRef}
              onScroll={updateTabEdges}
              role="tablist"
              aria-label="FAQ categories"
              className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-5 py-1 scroll-px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:h-0 lg:flex-col lg:overflow-visible lg:px-0 lg:py-0"
            >
              {CATEGORIES.map((c) => {
                const Icon = c.icon;
                const count =
                  c.id === "all" ? HOME_FAQS.length : HOME_FAQS.filter((f) => f.category === c.id).length;
                const isActive = active === c.id;
                return (
                  <button
                    key={c.id}
                    data-tab={c.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectCategory(c.id)}
                    className={`flex shrink-0 snap-start items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold lg:gap-3 lg:rounded-xl lg:px-4 lg:py-3 lg:text-sm transition-all duration-200 lg:w-full ${
                      isActive
                        ? "border-primary bg-primary text-white shadow-lg shadow-primary/25"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="whitespace-nowrap">{c.label}</span>
                    <span
                      className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

              {/* Edge fades + arrows (mobile only, shown while there is more to scroll) */}
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-background via-background/80 to-transparent transition-opacity duration-200 lg:hidden ${
                  tabEdges.start ? "opacity-0" : "opacity-100"
                }`}
              />
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-background via-background/80 to-transparent transition-opacity duration-200 lg:hidden ${
                  tabEdges.end ? "opacity-0" : "opacity-100"
                }`}
              />
              <button
                type="button"
                aria-label="Scroll topics left"
                onClick={() => scrollTabs(-1)}
                className={`absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition-opacity duration-200 lg:hidden ${
                  tabEdges.start ? "pointer-events-none opacity-0" : "opacity-100"
                }`}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Scroll topics right"
                onClick={() => scrollTabs(1)}
                className={`absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition-opacity duration-200 lg:hidden ${
                  tabEdges.end ? "pointer-events-none opacity-0" : "opacity-100"
                }`}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Scroll progress track (mobile only) */}
            {tabEdges.ratio < 1 && (
              <div aria-hidden className="mb-6 mt-2 h-1 w-full overflow-hidden rounded-full bg-muted lg:hidden">
                <div
                  className="h-full rounded-full bg-primary transition-transform duration-150"
                  style={{
                    width: `${tabEdges.ratio * 100}%`,
                    transform: `translateX(${(tabEdges.progress * (1 - tabEdges.ratio) * 100) / tabEdges.ratio}%)`,
                  }}
                />
              </div>
            )}

            {/* Still have questions card (desktop) */}
            <div className="hidden lg:block">
              <ContactCard />
            </div>
          </div>

          {/* Right column: accordion */}
          <div>
            <motion.div layout className="flex flex-col gap-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((faq) => (
                  <FAQItem
                    key={faq.question}
                    faq={faq}
                    index={HOME_FAQS.indexOf(faq)}
                    isOpen={openQuestion === faq.question}
                    onToggle={() =>
                      setOpenQuestion(openQuestion === faq.question ? null : faq.question)
                    }
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/faqs"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                View all FAQs
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-8 lg:hidden">
              <ContactCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0636B8] via-primary to-[#0B1E66] p-6 text-white shadow-xl shadow-primary/20">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15" />
      <h3 className="text-lg font-bold mb-1">Still have questions?</h3>
      <p className="text-sm text-white/75 mb-5">
        Talk to the engineers who would build your product. No sales scripts.
      </p>
      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => openCalModal()}
          className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0A0B10] hover:bg-white/90 transition-colors"
        >
          <Calendar size={15} className="text-primary" />
          Book a free 30-min call
        </button>
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="https://wa.me/+923146256754"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-2.5 text-xs font-semibold hover:bg-white/20 transition-colors"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>
          <a
            href="mailto:info@divineesoft.com"
            className="flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-2.5 text-xs font-semibold hover:bg-white/20 transition-colors"
          >
            <Mail size={14} />
            Email us
          </a>
        </div>
      </div>
    </div>
  );
}
