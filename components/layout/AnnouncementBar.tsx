"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const MESSAGES = [
  "Now booking Q1 2027 builds",
  "Free consultation + project roadmap",
  "Fixed-price MVP packages available",
  "100% code ownership. Zero lock-in.",
];

export default function AnnouncementBar({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="announcement"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 36, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block overflow-hidden bg-gradient-to-r from-[#061a5c] via-primary to-[#061a5c] text-white"
        >
          <div className="container mx-auto flex h-9 max-w-7xl items-center justify-between gap-6 px-6 text-xs">
            <div className="flex min-w-0 items-center gap-2 font-semibold">
              <Sparkles size={13} className="shrink-0 text-[#34E3A0]" />
              <span className="truncate">
                {MESSAGES.map((m, i) => (
                  <span key={m} className={i >= 2 ? "hidden xl:inline" : i === 1 ? "hidden lg:inline" : undefined}>
                    {i > 0 && <span className="mx-3 text-white/40">•</span>}
                    <span className={i === 0 ? "text-white" : "text-white/80"}>{m}</span>
                  </span>
                ))}
              </span>
            </div>
            <Link
              href="/estimate"
              className="group inline-flex shrink-0 items-center gap-1 font-bold text-[#34E3A0] hover:text-white transition-colors"
            >
              Get your free estimate
              <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
