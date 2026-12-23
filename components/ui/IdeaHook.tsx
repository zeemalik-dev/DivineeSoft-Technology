"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const PROMPTS = ["a booking app", "a SaaS dashboard", "an AI receptionist", "a marketplace"];

/**
 * "Describe your idea → instant AI estimate" box.
 * Sends the visitor to /estimate?idea=…, where the estimator scopes it automatically.
 */
export default function IdeaHook({
  className,
  label = "What are you building?",
  cta = "Get my AI estimate",
}: {
  className?: string;
  label?: string;
  cta?: string;
}) {
  const router = useRouter();
  const [idea, setIdea] = useState("");

  const go = (text = idea) => {
    const t = text.trim();
    router.push(t ? `/estimate?idea=${encodeURIComponent(t.slice(0, 600))}` : "/estimate");
  };

  return (
    <div className={cn("w-full max-w-xl", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go();
        }}
        className="group relative rounded-2xl border border-border bg-card/80 p-1.5 shadow-xl shadow-primary/10 backdrop-blur-xl transition-colors focus-within:border-primary/60"
      >
        <label htmlFor="idea-hook" className="sr-only">
          {label}
        </label>
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-2 sm:py-0">
            <Sparkles size={18} className="shrink-0 text-primary" />
            <input
              id="idea-hook"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Describe your app idea…"
              autoComplete="off"
              className="h-10 min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground/80"
            />
          </div>
          <button
            type="submit"
            className="btn-sheen inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-blue-600 px-5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40"
          >
            {cta}
            <ArrowRight size={16} className="transition-transform group-focus-within:translate-x-0.5" />
          </button>
        </div>
      </form>
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground">
        <span>Try:</span>
        {PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => go(p)}
            className="rounded-full border border-border bg-card/60 px-2.5 py-1 font-medium transition-colors hover:border-primary/40 hover:text-foreground"
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
