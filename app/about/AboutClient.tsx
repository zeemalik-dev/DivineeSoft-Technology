"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Moon,
  Sun,
  Star,
  Globe2,
  Eye,
  Zap,
  KeyRound,
  Infinity as InfinityIcon,
  Layers,
  Dumbbell,
  ExternalLink,
  Quote,
  CheckCircle2,
  UserPlus,
} from "lucide-react";
import { team } from "@/lib/data";
import { STATS } from "@/lib/data/stats";
import { ABOUT_FAQS } from "@/lib/data/about";
import { TESTIMONIALS, type Testimonial } from "@/lib/data/testimonials";
import { openCalModal } from "@/lib/cal";
import TrustMarquee from "@/components/home/TrustMarquee";
import FAQSection from "@/components/ui/FAQSection";
import CTASection from "@/components/ui/CTASection";

/* ───────────────────────── content ───────────────────────── */

const METRICS = [
  { label: "Live products shipped", value: Number(STATS.liveApps), suffix: "+", decimals: 0 },
  { label: "Countries reached", value: Number(STATS.countries), suffix: "+", decimals: 0 },
  { label: "App Store rating", value: Number(STATS.appStoreRating), suffix: "/5", decimals: 1 },
  { label: "Years of delivery", value: Number(STATS.yearsActive), suffix: "+", decimals: 0 },
];

const PROOF = [
  {
    icon: Layers,
    name: "BarberzHub",
    kind: "Our own platform",
    text: "A marketplace connecting barbers and shops through job discovery, booth rentals and professional profiles. Used in 40+ countries and run by our team end to end.",
  },
  {
    icon: Dumbbell,
    name: "GYM Pro",
    kind: "Our own platform",
    text: "Memberships, scheduling and operations for gyms, built and operated in-house.",
  },
  {
    icon: Globe2,
    name: "Client products worldwide",
    kind: "10+ products shipped",
    text: "Marketplaces, fintech, logistics, education and AI apps for clients across the US, Europe and beyond, from escrow wallets to on-demand fuel delivery.",
  },
];

const VALUES = [
  {
    icon: Eye,
    title: "Transparency",
    desc: "Weekly live demos, shared project boards, and direct Slack or WhatsApp access to the engineers building your product. No black boxes, no surprise invoices.",
  },
  {
    icon: Zap,
    title: "Agility",
    desc: "We ship focused MVPs in 6–10 weeks with weekly staging builds, so you test real software early and adapt quickly to user feedback.",
  },
  {
    icon: KeyRound,
    title: "100% ownership",
    desc: "You own the source code, Git repositories, cloud accounts, App Store listings and intellectual property from day one.",
  },
  {
    icon: InfinityIcon,
    title: "Long-term evolution",
    desc: "Go-live is the start. We run BarberzHub and GYM Pro in production ourselves, so we stay on for monitoring, scaling and new releases.",
  },
];

// Mon–Fri. `ritual: false` days are build days.
const WEEK = [
  { day: "Mon", ritual: true, title: "We plan the week with you", desc: "Sprint planning on the shared board. You see which tickets are in, who owns them, and what ships by Friday." },
  { day: "Tue", ritual: false, title: "Heads-down build day", desc: "Engineers are building. If you need them, they are on Slack or WhatsApp." },
  { day: "Wed", ritual: true, title: "You get a mid-week preview", desc: "A short async Loom walkthrough and a staging link, so feedback lands while the work is still easy to change." },
  { day: "Thu", ritual: false, title: "Heads-down build day", desc: "Final polish and fixes ahead of the demo. Same direct line to the engineers." },
  { day: "Fri", ritual: true, title: "Live demo and sign-off", desc: "Working features on a live staging environment: clickable, testable. We agree next week's priorities before the call ends." },
];

const CLOCKS = [
  { city: "Lahore", tz: "Asia/Karachi", note: "Our studio" },
  { city: "Dubai", tz: "Asia/Dubai", note: "Middle East (GST)" },
  { city: "London", tz: "Europe/London", note: "UK (GMT)" },
  { city: "New York", tz: "America/New_York", note: "US East (EST)" },
  { city: "Los Angeles", tz: "America/Los_Angeles", note: "US West (PST)" },
];

const LEADER = {
  name: "Zeeshan Malik",
  role: "Founder & CEO · Software Engineer",
  image: "/team/zeeshan.png",
  quote: "Good software starts with understanding the problem.",
  bio: "Zeeshan is a software engineer in Lahore working with clients worldwide. He has built mobile apps, full-stack platforms, backend systems and AI-powered tools, and he likes getting close to how a business actually works before deciding what the software should do. He stays hands-on with every client, from the first conversation to production.",
  portfolio: "https://zeeshanmalik.vercel.app",
  highlights: [
    "Founder, BarberzHub LLC",
    "Founder, GYM Pro",
    "Flutter & mobile engineering",
    "AI engineering & RAG",
    "Cloud & AWS",
  ],
  experience: [
    { org: "DivineeSoft Technologies", what: "Product engineering across mobile, web and SaaS." },
    { org: "Sovanza", what: "FlutterFlow development and voice AI integrations." },
    { org: "Devsinn's Technologies", what: "Mobile development and API integration." },
  ],
};

// From Zeeshan's portfolio: products he has engineered.
const SELECTED_WORK = [
  { name: "BarberzHub", tag: "Marketplace" },
  { name: "CosmoLink", tag: "Beauty network" },
  { name: "PetroQwiq", tag: "On-demand fuel" },
  { name: "AI Dispatching App", tag: "AI voice" },
  { name: "GYM Pro", tag: "Gym management" },
  { name: "WILAN Learn", tag: "Mobile learning" },
  { name: "Escroc", tag: "Escrow & wallets" },
  { name: "KuTaGjej", tag: "Classifieds · Albania" },
  { name: "Ancode", tag: "Web & mobile · Italy" },
  { name: "Tegal", tag: "AI-assisted dating" },
];

/* ───────────────────────── helpers ───────────────────────── */

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const GRADIENT_TEXT = "bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent";

function lahoreWeekday(now: Date) {
  const short = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Asia/Karachi" }).format(now);
  return WEEKDAYS.indexOf(short);
}

/** Shared "now" that ticks every 30s, null until mounted (avoids hydration mismatch). */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const first = setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return now;
}

function formatTime(now: Date | null, tz: string) {
  if (!now) return "--:--";
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).format(now);
}

function CountUp({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(value); // real value first, so crawlers and no-JS see it

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration: 1.4, ease: "easeOut", onUpdate: setN });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toFixed(decimals)}
      <span className="text-[#34E3A0]">{suffix}</span>
    </span>
  );
}

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
};

function SectionHeading({
  eyebrow,
  title,
  desc,
  center,
  dark,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <motion.div {...reveal} className={center ? "mx-auto mb-14 max-w-3xl text-center" : "mb-14 max-w-3xl"}>
      <p className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${dark ? "text-[#34E3A0]" : "text-primary"}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl ${dark ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      {desc && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/65" : "text-muted-foreground"}`}>{desc}</p>
      )}
    </motion.div>
  );
}

/** Live studio pill: Lahore time + next Friday demo. */
function StudioStatus({ now }: { now: Date | null }) {
  let demo = "Demos every Friday";
  if (now) {
    const diff = (5 - lahoreWeekday(now) + 7) % 7;
    demo = diff === 0 ? "Demo day is today" : diff === 1 ? "Next demo: tomorrow" : `Next demo: Friday, in ${diff} days`;
  }
  return (
    <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-xs font-semibold text-primary">
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34E3A0] opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34E3A0]" />
      </span>
      <span>
        Lahore studio · <span className="font-terminal tabular-nums">{formatTime(now, "Asia/Karachi")}</span>
      </span>
      <span className="hidden h-3 w-px bg-primary/30 sm:inline" />
      <span className="text-primary/80">{demo}</span>
    </div>
  );
}

/* ───────────────────────── sections ───────────────────────── */

function Hero({ now }: { now: Date | null }) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-12 pb-16 md:pt-16 md:pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(to right,rgba(9,75,240,0.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(9,75,240,0.06) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 80% 80% at 40% 30%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 40% 30%, black, transparent)",
        }}
      />
      <div className="pointer-events-none absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-primary/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-24 h-[380px] w-[380px] rounded-full bg-[#34E3A0]/10 blur-3xl" />

      <div className="container relative mx-auto max-w-7xl px-5">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary">Home</Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight size={12} className="opacity-60" />
              <span className="text-foreground">About</span>
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-6">
              <StudioStatus now={now} />
            </div>
            <h1 className="mb-6 text-[clamp(2.4rem,5.5vw,4.5rem)] font-extrabold leading-[1.03] tracking-tight text-foreground">
              We build it. <span className={GRADIENT_TEXT}>Then we run it.</span>
            </h1>
            <p className="mb-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-xl">
              DivineeSoft Technologies is a product studio in Lahore, Pakistan, building mobile apps, SaaS platforms
              and AI systems for founders and businesses in the US, UK, Europe and the Middle East.
            </p>
            <p className="mb-9 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Founders don&apos;t need an agency that hands over a zip file and disappears. They need a technical
              partner that <strong className="text-foreground">builds, launches and operates</strong> alongside them.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openCalModal()}
                className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-primary to-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40"
              >
                <Calendar className="size-4" />
                Book a free strategy call
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                href="/products"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-7 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted"
              >
                See our live products
              </Link>
            </div>
          </motion.div>

          {/* Studio image with floating proof cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-primary/25 via-transparent to-[#34E3A0]/20 blur-2xl" />
            <figure className="relative overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-2xl">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/about/office.png"
                  alt="DivineeSoft Technologies engineering studio in Lahore, Pakistan"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white/90">
                  The studio · Lahore, Punjab
                </figcaption>
              </div>
            </figure>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -left-4 top-8 hidden items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur sm:flex"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15">
                <Star size={18} className="fill-amber-400 text-amber-400" />
              </div>
              <div>
                <div className="text-lg font-black leading-none text-foreground">{STATS.appStoreRating}/5</div>
                <div className="text-[11px] text-muted-foreground">App Store rating</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="absolute -right-4 bottom-16 hidden items-center gap-3 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur sm:flex"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Globe2 size={18} />
              </div>
              <div>
                <div className="text-lg font-black leading-none text-foreground">{STATS.countries}+ countries</div>
                <div className="text-[11px] text-muted-foreground">Users of our products</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Metrics */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-sm lg:grid-cols-4"
        >
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className={`border-border px-5 py-6 text-center ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""}`}
            >
              <dd className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                <CountUp value={m.value} decimals={m.decimals} suffix={m.suffix} />
              </dd>
              <dt className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">{m.label}</dt>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  We operate <span className={GRADIENT_TEXT}>what we build.</span>
                </>
              }
              desc="Because we run our own platforms in production every day, we know what it takes to keep software alive and growing long after launch. Every client project benefits from that experience."
            />
            <motion.ul {...reveal} className="-mt-6 space-y-3">
              {[
                "Two platforms we own and run every day",
                "10+ products shipped for clients worldwide",
                "One senior team: strategy, design, engineering, cloud",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-foreground/90">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#34E3A0]" />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="flex flex-col gap-5">
            {PROOF.map((p, i) => (
              <motion.div
                key={p.name}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 sm:p-8"
              >
                <span className="absolute right-6 top-5 text-6xl font-black text-foreground/[0.04] transition-colors group-hover:text-primary/10">
                  0{i + 1}
                </span>
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/25">
                    <p.icon size={24} />
                  </div>
                  <div>
                    <span className="mb-2 inline-block rounded-full border border-primary/20 bg-primary/8 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {p.kind}
                    </span>
                    <h3 className="mb-2 text-2xl font-extrabold tracking-tight text-foreground">{p.name}</h3>
                    <p className="leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(/[\s-]+/)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Stars({ rating }: { rating?: number }) {
  if (!rating) return null;
  return (
    <div className="flex gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={15} className={i < rating ? "fill-amber-400 text-amber-400" : "text-border"} />
      ))}
    </div>
  );
}

function Attribution({ t, large }: { t: Testimonial; large?: boolean }) {
  return (
    <figcaption className="flex items-center gap-3.5">
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary to-[#34E3A0] font-black text-white ${large ? "h-14 w-14 text-base" : "h-11 w-11 text-sm"
          }`}
      >
        {t.image ? <Image src={t.image} alt={t.name} fill className="object-cover" sizes="56px" /> : initials(t.name)}
      </div>
      <div className="min-w-0">
        <cite className="block font-bold not-italic text-foreground">{t.name}</cite>
        <span className="block text-xs text-muted-foreground">
          {[t.role, t.company].filter(Boolean).join(", ")}
          {t.country && <> · {t.country}</>}
        </span>
      </div>
    </figcaption>
  );
}

function SourceLine({ t }: { t: Testimonial }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
      {t.sourceUrl ? (
        <a
          href={t.sourceUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-1 font-semibold text-[#1fb57d] hover:underline dark:text-[#34E3A0]"
        >
          <CheckCircle2 size={13} /> Review on {t.source} <ExternalLink size={11} />
        </a>
      ) : (
        <span className="inline-flex items-center gap-1 font-semibold text-muted-foreground">
          <CheckCircle2 size={13} /> {t.source}
        </span>
      )}
      {t.projectSlug && (
        <Link href={`/work/${t.projectSlug}`} className="font-semibold text-primary hover:underline">
          {t.projectName ?? "See the project"} →
        </Link>
      )}
    </div>
  );
}

function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  const featured = TESTIMONIALS.find((t) => t.featured) ?? TESTIMONIALS[0];
  const rest = TESTIMONIALS.filter((t) => t !== featured);
  const rated = TESTIMONIALS.filter((t) => t.rating);
  const avg = rated.length ? rated.reduce((a, t) => a + (t.rating ?? 0), 0) / rated.length : 0;

  return (
    <section aria-labelledby="testimonials-title" className="relative overflow-hidden border-y border-border bg-muted/30 py-24 dark:bg-[#080910]">
      <div className="aurora-blob pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl" />
      <div className="container relative mx-auto max-w-7xl px-5">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div {...reveal} className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Client stories</p>
            <h2 id="testimonials-title" className="text-3xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              In our clients&apos; <span className={GRADIENT_TEXT}>own words.</span>
            </h2>
          </motion.div>
          {rated.length > 0 && (
            <motion.div {...reveal} className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4">
              <span className="text-4xl font-black tabular-nums text-foreground">{avg.toFixed(1)}</span>
              <span>
                <Stars rating={Math.round(avg)} />
                <span className="mt-1 block text-xs text-muted-foreground">
                  from {rated.length} client review{rated.length > 1 ? "s" : ""}
                </span>
              </span>
            </motion.div>
          )}
        </div>

        {/* Featured */}
        <motion.figure
          {...reveal}
          className="spotlight relative mb-6 overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-xl shadow-black/5 sm:p-12"
        >
          <Quote aria-hidden className="absolute right-8 top-8 h-20 w-20 text-primary/10" />
          <Stars rating={featured.rating} />
          <blockquote cite={featured.sourceUrl} className="relative mt-5">
            <p className="text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">&ldquo;{featured.quote}&rdquo;</p>
          </blockquote>
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Attribution t={featured} large />
            <SourceLine t={featured} />
          </div>
        </motion.figure>

        {rest.length > 0 && (
          <div className={`grid gap-5 md:grid-cols-2 ${rest.length >= 3 ? "lg:grid-cols-3" : ""}`}>
            {rest.map((t, i) => (
              <motion.figure
                key={`${t.name}-${i}`}
                {...reveal}
                transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
                className="spotlight flex h-full flex-col gap-5 rounded-3xl border border-border bg-card p-7 transition-transform duration-300 hover:-translate-y-1"
              >
                <Stars rating={t.rating} />
                <blockquote cite={t.sourceUrl} className="flex-1">
                  <p className="leading-relaxed text-foreground/90">&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
                <Attribution t={t} />
                <div className="border-t border-border pt-4">
                  <SourceLine t={t} />
                </div>
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="relative overflow-hidden bg-[#05060B] py-24 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 80% at 15% 0%, rgba(9,75,240,0.35), transparent 60%), radial-gradient(ellipse 50% 70% at 90% 100%, rgba(52,227,160,0.18), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="container relative mx-auto max-w-7xl px-5">
        <SectionHeading
          dark
          center
          eyebrow="Our principles"
          title="Four commitments we put in writing."
          desc="These aren't slogans on a wall. They are how every project is scoped, built and supported."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#34E3A0]/40 hover:bg-white/[0.07]"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/40">
                  <v.icon size={22} />
                </div>
                <span className="font-terminal text-xs font-bold text-white/40">0{i + 1}</span>
              </div>
              <h3 className="mb-3 text-xl font-bold">{v.title}</h3>
              <p className="text-sm leading-relaxed text-white/65">{v.desc}</p>
              <span className="absolute bottom-0 left-7 right-7 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-[#34E3A0] transition-transform duration-500 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WeekAndClocks({ now }: { now: Date | null }) {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);

  // Lahore weekday → today's tab (Mon–Fri) and the next ritual (Mon / Wed / Fri) as the default tab.
  const d = now ? lahoreWeekday(now) : -1;
  const today = d >= 1 && d <= 5 ? d - 1 : null;
  const nextRitual = WEEK.findIndex((w, i) => w.ritual && i >= d - 1);
  const day = picked ?? (today !== null && nextRitual !== -1 ? nextRitual : 0);
  const setDay = setPicked;

  return (
    <section className="border-y border-border bg-muted/30 py-24 dark:bg-[#080910]">
      <div className="container mx-auto max-w-7xl px-5">
        <SectionHeading
          center
          eyebrow="How we work"
          title={
            <>
              A week with us, <span className={GRADIENT_TEXT}>day by day.</span>
            </>
          }
          desc="Real software you can click and test every week, instead of vague status updates. Select a day."
        />

        <div className="mx-auto max-w-5xl">
          <div role="tablist" aria-label="A week with DivineeSoft" className="mb-5 grid grid-cols-5 gap-2 sm:gap-3">
            {WEEK.map((w, i) => {
              const active = i === day;
              return (
                <button
                  key={w.day}
                  role="tab"
                  type="button"
                  id={`week-tab-${i}`}
                  aria-selected={active}
                  aria-controls="week-panel"
                  onClick={() => setDay(i)}
                  className={`relative min-w-0 rounded-xl border px-1 py-3 text-center transition-all sm:rounded-2xl sm:px-4 sm:py-4 ${active
                      ? "border-primary bg-primary text-white shadow-lg shadow-primary/25"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                >
                  <span className="block text-base font-extrabold min-[360px]:text-lg sm:text-2xl">{w.day}</span>
                  <span className={`mt-1 block text-[8px] font-semibold uppercase leading-tight tracking-normal min-[360px]:text-[9px] sm:text-xs sm:tracking-wider ${active ? "text-white/80" : ""}`}>
                    {today === i ? "Today" : w.ritual ? "Check-in" : "Build day"}
                  </span>
                  {w.ritual && !active && (
                    <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#34E3A0]" aria-hidden />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="week-panel"
            role="tabpanel"
            aria-labelledby={`week-tab-${day}`}
            className="min-h-[150px] rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5 sm:p-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={day}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6"
              >
                <span
                  className={`inline-flex shrink-0 self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${WEEK[day].ritual ? "bg-[#34E3A0]/15 text-[#1fb57d] dark:text-[#34E3A0]" : "bg-primary/10 text-primary"
                    }`}
                >
                  {WEEK[day].ritual ? "Client check-in" : "Build day"}
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-foreground">{WEEK[day].title}</h3>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{WEEK[day].desc}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div {...reveal} className="mt-16">
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-extrabold tracking-tight text-foreground">Your hours, our hours</h3>
              <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
                We work from Lahore with scheduled overlap hours for US, UK and Middle East teams. Here is the time in
                each place right now.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {CLOCKS.map((c, i) => {
                const time = formatTime(now, c.tz);
                const hr = now ? Number(time.slice(0, 2)) : 12;
                const isDay = hr >= 7 && hr < 19;
                return (
                  <li
                    key={c.city}
                    className={`rounded-2xl border p-4 ${i === 0 ? "border-primary/40 bg-primary/5" : "border-border bg-card"
                      } ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}
                  >
                    <p className="flex items-center gap-2 font-terminal text-2xl tabular-nums text-foreground">
                      {time}
                      {now &&
                        (isDay ? (
                          <Sun size={14} className="text-amber-400" aria-label="Daytime" />
                        ) : (
                          <Moon size={14} className="text-muted-foreground" aria-label="Night" />
                        ))}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{c.city}</p>
                    <p className="text-xs text-muted-foreground">{c.note}</p>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto max-w-7xl px-5">
        <SectionHeading eyebrow="Leadership" title="Led by an engineer, not a salesperson." />
        <motion.div
          {...reveal}
          className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-xl shadow-black/5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
        >
          <div className="relative aspect-[4/4.2] bg-muted md:aspect-auto md:min-h-[440px]">
            <Image
              src={LEADER.image}
              alt={`${LEADER.name}, ${LEADER.role}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 480px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:hidden" />
          </div>
          <div className="relative flex flex-col justify-center p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <h3 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{LEADER.name}</h3>
            <p className="mt-2 font-semibold text-primary">{LEADER.role}</p>
            <blockquote className="mt-8 border-l-4 border-primary pl-6 text-xl font-semibold leading-snug text-foreground sm:text-2xl">
              &ldquo;{LEADER.quote}&rdquo;
            </blockquote>
            <p className="mt-5 leading-relaxed text-muted-foreground sm:text-lg">{LEADER.bio}</p>

            <div className="mt-7">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Experience</p>
              <ul className="space-y-2.5">
                {LEADER.experience.map((e) => (
                  <li key={e.org} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#34E3A0]" />
                    <span>
                      <strong className="text-foreground">{e.org}</strong>
                      <span className="text-muted-foreground"> · {e.what}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2">
              {LEADER.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground/80"
                >
                  {h}
                </li>
              ))}
            </ul>

            <a
              href={LEADER.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              See Zeeshan&apos;s portfolio <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>

        <motion.div {...reveal} className="mt-10">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Products our founder has engineered
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {SELECTED_WORK.map((w) => (
              <li
                key={w.name}
                className="rounded-2xl border border-border bg-card px-4 py-3 transition-colors hover:border-primary/40"
              >
                <p className="truncate font-bold text-foreground">{w.name}</p>
                <p className="truncate text-xs text-muted-foreground">{w.tag}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function Team() {
  const roster = team.filter((m) => m.name !== LEADER.name);
  return (
    <section className="border-y border-border bg-muted/30 py-24 dark:bg-[#080910]">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="The team"
            title={
              <>
                The people <span className={GRADIENT_TEXT}>building it.</span>
              </>
            }
          />
          <motion.p {...reveal} className="max-w-sm text-muted-foreground md:mb-14">
            Engineers, AI specialists, designers and growth experts working together under one roof in Lahore.
          </motion.p>
        </div>

        <ul className="-mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roster.map((m, i) => {
            const hasPhoto = m.image && !m.image.includes("placeholder");
            const initials = m.name
              .split(/[\s-]+/)
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
            return (
              <motion.li
                key={m.name}
                {...reveal}
                transition={{ ...reveal.transition, delay: (i % 4) * 0.06 }}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary/15 to-[#34E3A0]/15 ring-2 ring-background">
                  {hasPhoto ? (
                    <Image src={m.image} alt={m.name} fill className="object-cover" sizes="56px" />
                  ) : (
                    <span aria-hidden className="text-base font-black text-primary">
                      {initials}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-bold text-foreground">{m.name}</h3>
                  <p className="text-xs leading-snug text-muted-foreground">{m.role}</p>
                </div>
              </motion.li>
            );
          })}
          <motion.li
            {...reveal}
            className="flex items-center gap-4 rounded-2xl border border-dashed border-primary/40 bg-primary/5 p-4"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
              <UserPlus size={20} />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Want to join us?</h3>
              <Link href="/contact" className="text-xs font-semibold text-primary hover:underline">
                Get in touch →
              </Link>
            </div>
          </motion.li>
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */

export default function AboutClient() {
  const now = useNow();

  return (
    <main className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Hero now={now} />
      <TrustMarquee />
      <Story />
      <Testimonials />
      <Values />
      <WeekAndClocks now={now} />
      <Leadership />
      {/* <Team /> */}
      <FAQSection
        title="What founders"
        titleHighlight="ask first."
        description="Straight answers about who we are, how we work, and what it's like to partner with us."
        items={ABOUT_FAQS}
        showLink
        schema={false}
      />
      <CTASection eyebrow="Ready to build?" title="Build with a team that stays after launch." />
    </main>
  );
}
