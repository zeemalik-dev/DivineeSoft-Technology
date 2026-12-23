"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Cpu } from "lucide-react";

interface ServiceOverviewProps {
  service: {
    title: string;
    desc: string;
    details: string;
    techStack?: string[];
  };
}

const INCLUDED = [
  "Weekly live demos and staging builds",
  "Direct Slack / WhatsApp access to your engineers",
  "100% code and IP ownership from day one",
  "Launch support plus 24/7 monitoring options",
];

export default function ServiceOverview({ service }: ServiceOverviewProps) {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Overview</p>
            <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              How we approach {service.title.toLowerCase()}
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-muted-foreground">{service.details}</p>

            <div className="rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 via-card to-[#34E3A0]/10 p-7">
              <h3 className="mb-5 text-lg font-bold text-foreground">
                Included with every {service.title.toLowerCase()} project
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34E3A0]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {service.techStack && service.techStack.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl border border-border bg-card p-7 shadow-xl shadow-black/5 lg:sticky lg:top-32"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Cpu size={20} />
                </div>
                <h3 className="text-xl font-bold text-foreground">Technologies we use</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
