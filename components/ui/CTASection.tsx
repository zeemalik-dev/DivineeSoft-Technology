"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, Calendar, MessageCircle } from "lucide-react";
import { openCalModal } from "@/lib/cal";
import { cn } from "@/lib/utils";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}

export default function CTASection({
  eyebrow = "Have an idea?",
  title = "Let's turn it into a product people pay for.",
  description = "Get a free 30-minute strategy call with our engineering team. You leave with a clear scope, a tech recommendation, and a realistic timeline.",
  className,
}: CTASectionProps) {
  return (
    <section className={cn("bg-transparent py-16", className)}>
      <div className="container mx-auto max-w-7xl px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="beam-border rounded-[2rem] shadow-2xl shadow-primary/30"
        >
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0636B8] via-primary to-[#0B1E66] px-6 py-14 text-white sm:px-14 sm:py-16">
          {/* Animated grid */}
          <div
            className="grid-pan pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse 70% 90% at 70% 20%, black, transparent)",
              WebkitMaskImage: "radial-gradient(ellipse 70% 90% at 70% 20%, black, transparent)",
            }}
          />
          {/* Decorative rings */}
          <div className="float-y pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/15" />
          <div className="float-y pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" style={{ animationDelay: "-2s" }} />
          <div className="aurora-blob pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#34E3A0]/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#34E3A0]">
                {eyebrow}
              </p>
              <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">{description}</p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => openCalModal()}
                className="btn-sheen group flex items-center justify-between rounded-2xl bg-white px-6 py-4 text-left text-[#0A0B10] shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-3">
                  <Calendar size={20} className="text-primary" />
                  <span>
                    <span className="block font-bold">Book a free strategy call</span>
                    <span className="block text-xs text-[#0A0B10]/60">30 min · no obligation</span>
                  </span>
                </span>
                <ArrowRight size={18} className="text-primary transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href="/estimate"
                className="group flex items-center justify-between rounded-2xl border border-white/25 bg-white/10 px-6 py-4 backdrop-blur transition-colors hover:bg-white/15"
              >
                <span className="flex items-center gap-3">
                  <Calculator size={20} className="text-[#34E3A0]" />
                  <span>
                    <span className="block font-bold">Get an AI estimate</span>
                    <span className="block text-xs text-white/60">Price range in your currency, in seconds</span>
                  </span>
                </span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="https://wa.me/+923146256754"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/25 bg-white/10 px-6 py-4 backdrop-blur transition-colors hover:bg-white/15"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle size={20} className="text-[#34E3A0]" />
                  <span>
                    <span className="block font-bold">Chat on WhatsApp</span>
                    <span className="block text-xs text-white/60">Talk directly to our team</span>
                  </span>
                </span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
        </motion.div>
      </div>
    </section>
  );
}
