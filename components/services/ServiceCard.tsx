"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, LucideIcon } from "lucide-react";

interface ServiceCardProps {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  index: number;
}

export default function ServiceCard({ id, title, desc, icon: Icon, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="h-full"
    >
      <Link
        href={`/services/${id}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
      >
        {/* Hover glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/0 blur-2xl transition-colors duration-500 group-hover:bg-primary/15" />
        <span className="absolute right-6 top-5 font-terminal text-xs font-bold text-muted-foreground/50">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/25 transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mb-2 text-xl font-bold text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">{desc}</p>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Explore service
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </motion.div>
  );
}
