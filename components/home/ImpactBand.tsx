"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { STATS } from "@/lib/data/stats";

function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toFixed(decimals)}
    </span>
  );
}

const METRICS = [
  { value: STATS.liveApps, suffix: "+", label: "Live products shipped", sub: "iOS, Android & Web" },
  { value: STATS.countries, suffix: "+", label: "Countries reached", sub: "US, UK, PK & MENA" },
  { value: 10, prefix: "6–", suffix: " wks", label: "Typical MVP timeline", sub: "Weekly staging builds", static: true },
  { value: 100, suffix: "%", label: "Code & IP ownership", sub: "Zero vendor lock-in" },
];

export default function ImpactBand() {
  return (
    <section className="relative overflow-hidden bg-[#05060B] py-20 text-white">
      {/* Glow + grid backdrop */}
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
          backgroundImage:
            "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="container relative mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#34E3A0]">
              What you get with DivineeSoft
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-[1.05] tracking-tight">
              Built like a product company.{" "}
              <span className="bg-gradient-to-r from-[#6E9BFF] to-[#34E3A0] bg-clip-text text-transparent">
                Priced like a partner.
              </span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-white/65 leading-relaxed lg:max-w-xl lg:justify-self-end"
          >
            We run our own live platforms, so we build yours the same way: with real
            users, real uptime, and real business numbers in mind. You see working
            software every week, not slide decks.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group relative p-5 min-[360px]:p-6 sm:p-8 ${i % 2 === 1 ? "border-l" : ""} ${
                i > 1 ? "border-t lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l" : ""} border-white/10 hover:bg-white/[0.04] transition-colors`}
            >
              <div className="text-[2rem] min-[360px]:text-4xl sm:text-6xl font-black tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                {m.prefix}
                {m.static ? m.value : <Counter to={m.value} />}
                <span className="text-[#34E3A0]">{m.suffix}</span>
              </div>
              <div className="mt-3 text-sm sm:text-base font-semibold text-white">{m.label}</div>
              <div className="mt-1 text-xs sm:text-sm text-white/50">{m.sub}</div>
              <span className="absolute bottom-0 left-6 right-6 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-[#34E3A0] transition-transform duration-500 group-hover:scale-x-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
