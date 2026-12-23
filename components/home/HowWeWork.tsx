"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket, TrendingUp, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Discover",
    duration: "1–2 weeks",
    icon: Search,
    desc: "We map your problem, audience, and existing tech, then agree on a clear scope.",
    deliverable: "Product brief & roadmap",
  },
  {
    num: "02",
    title: "Design",
    duration: "1–2 weeks",
    icon: PenTool,
    desc: "High-fidelity UI/UX in Figma. You approve it before a single line of code is written.",
    deliverable: "Clickable Figma prototype",
  },
  {
    num: "03",
    title: "Build",
    duration: "4–10 weeks",
    icon: Code2,
    desc: "Weekly deployments to staging. You test real software at every stage, with no black-box surprises.",
    deliverable: "Working software, weekly",
  },
  {
    num: "04",
    title: "Launch",
    duration: "1 week",
    icon: Rocket,
    desc: "App Store submission, production deployment, DNS, monitoring, and analytics. We handle all of it.",
    deliverable: "Live product",
  },
  {
    num: "05",
    title: "Grow",
    duration: "Ongoing",
    icon: TrendingUp,
    desc: "24/7 uptime monitoring, feature iterations, and long-term partnership. We stay as your tech team.",
    deliverable: "Dedicated partner",
  },
];

export default function HowWeWork() {
  return (
    <section className="relative py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-5 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
              How we work
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground">
              From first call to launch day,{" "}
              <span className="bg-gradient-to-r from-primary to-[#34E3A0] bg-clip-text text-transparent">
                no surprises.
              </span>
            </h2>
          </div>
          <p className="text-muted-foreground text-base sm:text-lg max-w-md">
            A 5-step process that keeps you in control, with a clear deliverable at the end of every stage.
          </p>
        </div>

        <div className="relative">
          {/* Animated connector (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-border" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5 origin-left bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="group flex flex-col"
                >
                  <div className="flex lg:justify-center mb-5">
                    <div className="relative">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/30 ring-8 ring-background group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                        <Icon size={26} />
                      </div>
                      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#34E3A0] font-terminal text-[10px] font-black text-[#0A0B10] ring-4 ring-background">
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  <div className="spotlight flex-1 rounded-2xl border border-border bg-card p-5 group-hover:border-primary/40 group-hover:shadow-xl group-hover:shadow-primary/10 group-hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-2">
                      <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {step.desc}
                    </p>
                    <div className="flex items-center gap-2 border-t border-border/70 pt-3 text-xs font-semibold text-foreground">
                      <CheckCircle2 size={14} className="text-[#34E3A0] shrink-0" />
                      {step.deliverable}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 rounded-2xl border border-dashed border-primary/30 bg-primary/5 px-6 py-4 text-center text-sm"
        >
          <span className="font-semibold text-foreground">Typical MVP: 6–10 weeks end to end</span>
          <span className="hidden sm:inline h-4 w-px bg-border" />
          <span className="text-muted-foreground">
            Direct access to the engineers building your product at every step
          </span>
        </motion.div>
      </div>
    </section>
  );
}
