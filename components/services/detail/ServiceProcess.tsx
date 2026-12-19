"use client";

import { motion } from "framer-motion";

interface ServiceProcessProps {
  process?: {
    title: string;
    desc: string;
  }[];
}

export default function ServiceProcess({ process }: ServiceProcessProps) {
  if (!process || process.length === 0) return null;

  return (
    <section className="bg-background py-24">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Our process</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            A clear path from idea to launch.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[12%] right-[12%] top-7 hidden h-0.5 bg-border lg:block" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-[12%] right-[12%] top-7 hidden h-0.5 origin-left bg-gradient-to-r from-primary to-[#34E3A0] lg:block"
          />

          <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col items-start lg:items-center lg:text-center"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 font-terminal text-lg font-black text-white shadow-lg shadow-primary/30 ring-8 ring-background transition-transform duration-300 group-hover:scale-110">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="h-full w-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-primary/40 group-hover:shadow-xl group-hover:shadow-primary/10">
                  <h3 className="mb-2 text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
