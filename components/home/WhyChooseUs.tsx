"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  MessagesSquare,
  ShieldCheck,
  MonitorPlay,
  Activity,
  Layers,
  CheckCircle2,
} from "lucide-react";

const REASONS = [
  {
    icon: Layers,
    title: "We run our own products",
    desc: "BarberzHub and GYM Pro are ours and live today. We build your product with the same care we put into our own.",
  },
  {
    icon: Rocket,
    title: "MVPs in 6–10 weeks",
    desc: "Focused scope, weekly staging builds, and early releases, so you test real software with real users quickly.",
  },
  {
    icon: MonitorPlay,
    title: "Weekly live demos",
    desc: "Every week you see working software and a shared project board. No black boxes and no surprise invoices.",
  },
  {
    icon: MessagesSquare,
    title: "Direct engineer access",
    desc: "Talk to the people writing your code on Slack or WhatsApp, not through layers of account managers.",
  },
  {
    icon: ShieldCheck,
    title: "100% code & IP ownership",
    desc: "Your repositories, your cloud accounts, your IP from day one. Zero vendor lock-in.",
  },
  {
    icon: Activity,
    title: "We stay after launch",
    desc: "Releases, scaling and 24/7 monitoring as your long-term technical partner, not a one-off vendor.",
  },
];

const PROMISES = [
  "Transparent, milestone-based pricing",
  "Source code handed over at every milestone",
  "App Store & Play Store submission handled",
  "Post-launch support plans available",
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-muted/30 dark:bg-[#080910] border-y border-border overflow-hidden">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {/* Sticky intro */}
          <div className="lg:sticky lg:top-32 self-start">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
              Why DivineeSoft
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground mb-5">
              The agency that{" "}
              <span className="bg-gradient-to-r from-primary to-[#34E3A0] bg-clip-text text-transparent">
                ships and stays.
              </span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              Most agencies hand over a build and disappear. We plan, design, engineer,
              launch, and then keep running it with you.
            </p>

            <div className="rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-[#34E3A0]/10 p-6">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="text-primary" size={20} />
                <span className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Our working promise
                </span>
              </div>
              <ul className="space-y-3">
                {PROMISES.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#34E3A0]" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Reasons grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {REASONS.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                  className="spotlight group relative overflow-hidden rounded-2xl border border-border bg-card p-7 hover:border-primary/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                >
                  <span className="absolute right-5 top-4 text-5xl font-black text-foreground/[0.04] group-hover:text-primary/10 transition-colors select-none">
                    0{i + 1}
                  </span>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{r.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
