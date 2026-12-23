"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Calculator,
  Sparkles,
  Loader2,
  MapPin,
  Flame,
  Check,
  Calendar,
  MessageCircle,
  RotateCcw,
  Lightbulb,
  Mail,
} from "lucide-react";
import {
  BUILD_TYPES,
  FEATURES,
  PLATFORM_LABELS,
  REGIONS,
  REGION_IDS,
  SCOPES,
  TIMELINE_LABELS,
  calcEstimate,
  formatMoney,
  isTrending,
  regionFromCountry,
  regionFromTimeZone,
  type BuildType,
  type Platform,
  type RegionId,
  type Scope,
  type Timeline,
} from "@/lib/data/estimator";
import { openCalModal } from "@/lib/cal";

const STEPS = ["Your idea", "Product", "Features", "Platforms", "Timeline", "Estimate"] as const;
const WHATSAPP = "923146256754";

const IDEA_EXAMPLES = [
  "A booking app for salons with online payments and reminders",
  "A SaaS dashboard for gyms to manage members and subscriptions",
  "An AI receptionist that answers calls and books appointments",
];

interface ScopeResponse {
  buildType: BuildType;
  features: string[];
  platforms: Platform[];
  scope: Scope;
  summary: string;
  tips: string[];
  source: "ai" | "rules";
}

async function fetchScope(idea: string, region: RegionId): Promise<ScopeResponse> {
  const res = await fetch("/api/estimate-ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idea, region }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}

interface AiResult {
  summary: string;
  tips: string[];
  source: "ai" | "rules";
}

const chip = (active: boolean) =>
  `rounded-xl border text-left transition-all ${
    active
      ? "border-primary bg-primary/8 text-foreground shadow-sm shadow-primary/10"
      : "border-border text-muted-foreground hover:border-primary/40 hover:bg-muted/50 hover:text-foreground"
  }`;

export default function ProjectEstimator() {
  const [step, setStep] = useState(0);
  const [region, setRegion] = useState<RegionId>("na");
  const [regionSource, setRegionSource] = useState<"detecting" | "auto" | "manual">("detecting");
  const pickedManually = useRef(false);
  const [idea, setIdea] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [ai, setAi] = useState<AiResult | null>(null);
  const [buildType, setBuildType] = useState<BuildType | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [scope, setScope] = useState<Scope>("standard");
  const [timeline, setTimeline] = useState<Timeline | null>(null);
  const [contact, setContact] = useState({ name: "", email: "", whatsapp: "" });
  const [sendState, setSendState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Detect the visitor's region: hosting geo header first, browser time zone as fallback.
  useEffect(() => {
    let cancelled = false;
    // An idea passed in from another page (?idea=…) is scoped automatically once the region is known.
    const incoming = new URLSearchParams(window.location.search).get("idea")?.trim().slice(0, 1200) ?? "";
    (async () => {
      if (incoming) {
        setIdea(incoming);
        setAiLoading(true);
      }
      let detected: RegionId | null = null;
      try {
        const res = await fetch("/api/geo", { cache: "no-store" });
        if (res.ok) detected = regionFromCountry((await res.json()).country);
      } catch {
        /* offline or blocked: use time zone */
      }
      detected ??= regionFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
      if (!cancelled) {
        if (!pickedManually.current) {
          setRegion(detected);
          setRegionSource("auto");
        }
        if (incoming.length >= 8) {
          try {
            const data = await fetchScope(incoming, detected);
            if (cancelled) return;
            setBuildType(data.buildType);
            setFeatures(data.features);
            setPlatforms(data.platforms);
            setScope(data.scope);
            setAi({ summary: data.summary, tips: data.tips, source: data.source });
            setStep(1);
          } catch (e) {
            if (!cancelled) setAiError(e instanceof Error ? e.message : "Something went wrong");
          }
        }
        if (!cancelled) setAiLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const R = REGIONS[region];

  const estimate = useMemo(
    () =>
      buildType
        ? calcEstimate({
            buildType,
            features,
            platforms: platforms.length ? platforms : ["ios"],
            scope,
            timeline: timeline ?? "3-6months",
            region,
          })
        : null,
    [buildType, features, platforms, scope, timeline, region],
  );

  const sortedFeatures = useMemo(() => {
    const trending = FEATURES.filter((f) => isTrending(f, region));
    const core = FEATURES.filter((f) => !f.trending);
    return { trending, core };
  }, [region]);

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const askAi = async (text = idea, forRegion = region) => {
    setAiLoading(true);
    setAiError("");
    try {
      const data = await fetchScope(text, forRegion);
      setBuildType(data.buildType);
      setFeatures(data.features);
      setPlatforms(data.platforms);
      setScope(data.scope);
      setAi({ summary: data.summary, tips: data.tips, source: data.source });
      setStep(1);
    } catch (e) {
      setAiError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setAiLoading(false);
    }
  };

  const canNext =
    step === 0 ? true : step === 1 ? !!buildType : step === 2 ? features.length > 0 : step === 3 ? platforms.length > 0 : step === 4 ? !!timeline : false;

  const reset = () => {
    setStep(0);
    setIdea("");
    setAi(null);
    setBuildType(null);
    setFeatures([]);
    setPlatforms([]);
    setScope("standard");
    setTimeline(null);
    setSendState("idle");
  };

  const summaryText = () => {
    if (!estimate || !buildType) return "";
    return [
      idea && `Idea: ${idea}`,
      `Product: ${BUILD_TYPES[buildType].label} (${SCOPES[scope].label})`,
      `Platforms: ${platforms.map((p) => PLATFORM_LABELS[p]).join(", ")}`,
      `Features: ${FEATURES.filter((f) => features.includes(f.id)).map((f) => f.label).join(", ")}`,
      `Timeline: ${timeline ? TIMELINE_LABELS[timeline] : "-"}`,
      `Region: ${R.label}`,
      `Estimate: ${formatMoney(estimate.lowUSD, R)} – ${formatMoney(estimate.highUSD, R)} (USD ${estimate.lowUSD.toLocaleString()}–${estimate.highUSD.toLocaleString()}), about ${estimate.weeks} weeks`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const sendBreakdown = async () => {
    setSendState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contact.name,
          email: contact.email,
          phone: contact.whatsapp,
          service: "Project estimate",
          budget: estimate ? `USD ${estimate.lowUSD.toLocaleString()}–${estimate.highUSD.toLocaleString()}` : "",
          timeline: timeline ? TIMELINE_LABELS[timeline] : "",
          message: summaryText(),
        }),
      });
      setSendState(res.ok ? "sent" : "error");
    } catch {
      setSendState("error");
    }
  };

  const range = estimate ? `${formatMoney(estimate.lowUSD, R)} – ${formatMoney(estimate.highUSD, R)}` : "";

  return (
    <div>
      {/* Region bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-muted/40 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2 text-sm">
          <MapPin size={16} className="shrink-0 text-primary" />
          <span className="text-muted-foreground">Pricing for</span>
          <label className="sr-only" htmlFor="est-region">Your region</label>
          <select
            id="est-region"
            value={region}
            onChange={(e) => {
              pickedManually.current = true;
              setRegionSource("manual");
              setRegion(e.target.value as RegionId);
            }}
            className="min-w-0 max-w-[60vw] cursor-pointer truncate rounded-lg border border-border bg-card px-2 py-1 font-semibold text-foreground outline-none focus:border-primary sm:max-w-none"
          >
            {REGION_IDS.map((id) => (
              <option key={id} value={id}>
                {REGIONS[id].flag} {REGIONS[id].label}
              </option>
            ))}
          </select>
        </div>
        <span className="text-xs text-muted-foreground">
          {regionSource === "detecting" ? "Detecting your location…" : regionSource === "auto" ? "Detected automatically · change anytime" : "Set by you"}
        </span>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-primary">
            Step {step + 1} of {STEPS.length} · {STEPS[step]}
          </span>
          {step > 0 && step < 5 && estimate && (
            <span className="hidden text-muted-foreground sm:inline">
              Running estimate: <span className="font-bold text-foreground">{range}</span>
            </span>
          )}
        </div>
        <div className="flex gap-1.5">
          {STEPS.map((s, i) => (
            <div key={s} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= step ? "bg-primary" : "bg-border"}`} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.22 }}
        >
          {/* 0 · Idea + AI */}
          {step === 0 && (
            <div>
              <h3 className="mb-1 flex items-center gap-2 text-lg font-bold text-foreground">
                <Sparkles size={18} className="text-primary" /> Describe your idea in a sentence or two
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Our AI scopes it for you: product type, features and platforms, with add-ons trending in {R.label}.
              </p>
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value.slice(0, 1200))}
                rows={4}
                placeholder="e.g. An app where customers book home cleaners, pay online and track the cleaner on a map"
                className="w-full resize-none rounded-xl border border-border bg-muted px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {IDEA_EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => setIdea(ex)}
                    className="rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    {ex}
                  </button>
                ))}
              </div>
              {aiError && <p className="mt-3 text-sm text-red-500">{aiError}</p>}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => askAi()}
                  disabled={idea.trim().length < 8 || aiLoading}
                  className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40"
                >
                  {aiLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                  {aiLoading ? "Scoping your idea…" : "Scope it with AI"}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Skip, I&apos;ll choose myself
                </button>
              </div>
            </div>
          )}

          {/* 1 · Build type */}
          {step === 1 && (
            <div>
              {ai && (
                <div className="mb-6 rounded-2xl border border-primary/25 bg-primary/5 p-4">
                  <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                    <Sparkles size={14} /> {ai.source === "ai" ? "AI scoping" : "Smart match"}
                  </div>
                  <p className="text-sm text-foreground">{ai.summary}</p>
                  <p className="mt-2 text-xs text-muted-foreground">We pre-filled the next steps. Review and adjust anything.</p>
                </div>
              )}
              <h3 className="mb-5 text-lg font-bold text-foreground">What are you building?</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(Object.keys(BUILD_TYPES) as BuildType[]).map((id) => {
                  const t = BUILD_TYPES[id];
                  return (
                    <button key={id} type="button" onClick={() => setBuildType(id)} className={`${chip(buildType === id)} p-4`}>
                      <div className="mb-0.5 flex items-center justify-between font-semibold text-foreground">
                        {t.label}
                        {buildType === id && <Check size={16} className="text-primary" />}
                      </div>
                      <div className="text-xs">{t.desc}</div>
                      <div className="mt-2 text-xs font-medium text-primary/80">
                        from {formatMoney(t.basePrice * R.multiplier, R)} · {t.baseWeeks}+ wks
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2 · Features */}
          {step === 2 && (
            <div>
              <h3 className="mb-1 text-lg font-bold text-foreground">Pick your features</h3>
              <p className="mb-5 text-sm text-muted-foreground">Select all that apply. You can change them later.</p>

              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-500">
                <Flame size={14} /> Trending in {R.label}
              </div>
              <div className="mb-6 flex flex-wrap gap-2.5">
                {sortedFeatures.trending.map((f) => (
                  <FeatureChip key={f.id} label={f.label} weeks={f.weeks} trending active={features.includes(f.id)} onClick={() => setFeatures((l) => toggle(l, f.id))} />
                ))}
              </div>

              <div className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Core features</div>
              <div className="flex flex-wrap gap-2.5">
                {sortedFeatures.core.map((f) => (
                  <FeatureChip key={f.id} label={f.label} weeks={f.weeks} active={features.includes(f.id)} onClick={() => setFeatures((l) => toggle(l, f.id))} />
                ))}
              </div>
              {(() => {
                const hidden = FEATURES.filter((f) => f.trending && !isTrending(f, region));
                if (!hidden.length) return null;
                return (
                  <details className="mt-5">
                    <summary className="cursor-pointer text-sm font-medium text-muted-foreground hover:text-foreground">
                      More add-ons ({hidden.length})
                    </summary>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {hidden.map((f) => (
                        <FeatureChip key={f.id} label={f.label} weeks={f.weeks} active={features.includes(f.id)} onClick={() => setFeatures((l) => toggle(l, f.id))} />
                      ))}
                    </div>
                  </details>
                );
              })()}
            </div>
          )}

          {/* 3 · Platforms + scope */}
          {step === 3 && (
            <div>
              <h3 className="mb-1 text-lg font-bold text-foreground">Which platforms?</h3>
              <p className="mb-4 text-sm text-muted-foreground">iOS and Android share one Flutter codebase, so the second costs far less than double.</p>
              <div className="mb-8 grid grid-cols-3 gap-3">
                {(["ios", "android", "web"] as Platform[]).map((p) => (
                  <button key={p} type="button" onClick={() => setPlatforms((l) => toggle(l, p))} className={`${chip(platforms.includes(p))} px-3 py-4 text-center font-semibold`}>
                    {PLATFORM_LABELS[p]}
                  </button>
                ))}
              </div>
              <h3 className="mb-4 text-lg font-bold text-foreground">How complete should v1 be?</h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {(Object.keys(SCOPES) as Scope[]).map((s) => (
                  <button key={s} type="button" onClick={() => setScope(s)} className={`${chip(scope === s)} p-4`}>
                    <div className="font-semibold text-foreground">{SCOPES[s].label}</div>
                    <div className="mt-0.5 text-xs">{SCOPES[s].desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 4 · Timeline */}
          {step === 4 && (
            <div>
              <h3 className="mb-5 text-lg font-bold text-foreground">When do you need it live?</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {(Object.entries(TIMELINE_LABELS) as [Timeline, string][]).map(([id, label]) => (
                  <button key={id} type="button" onClick={() => setTimeline(id)} className={`${chip(timeline === id)} p-4 font-medium`}>
                    {label}
                    {id === "asap" && <span className="mt-0.5 block text-xs font-normal">Larger team, +30% rush fee</span>}
                    {id === "3-6months" && <span className="mt-0.5 block text-xs font-normal text-[#1fb57d] dark:text-[#34E3A0]">Best value</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 5 · Result */}
          {step === 5 && estimate && buildType && (
            <div>
              <div className="text-center">
                <CheckCircle2 className="mx-auto mb-3 text-[#34E3A0]" size={44} />
                <h3 className="text-2xl font-extrabold text-foreground">Your estimate</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {BUILD_TYPES[buildType].label} · {SCOPES[scope].label} · {platforms.map((p) => PLATFORM_LABELS[p]).join(" + ")}
                </p>
                <div className="mx-auto mt-5 inline-block rounded-2xl border border-primary/30 bg-primary/5 px-6 py-5 sm:px-10">
                  <div className="text-3xl font-black text-primary sm:text-4xl">{range}</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    about {estimate.weeks} weeks
                    {R.currency !== "USD" && <> · ≈ ${estimate.lowUSD.toLocaleString()}–${estimate.highUSD.toLocaleString()} USD</>}
                  </div>
                </div>
              </div>

              {/* Market comparison */}
              <div className="mt-6 rounded-2xl border border-border p-5">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-foreground">Compared with local agencies in {R.label}</span>
                  {estimate.savingsPct > 0 && (
                    <span className="rounded-full bg-[#34E3A0]/15 px-2.5 py-0.5 text-xs font-bold text-[#1fb57d] dark:text-[#34E3A0]">
                      Save ~{estimate.savingsPct}%
                    </span>
                  )}
                </div>
                <CompareBar label="DivineeSoft" value={estimate.midUSD} max={estimate.market.highUSD} text={range} highlight />
                <CompareBar
                  label="Typical local agency"
                  value={(estimate.market.lowUSD + estimate.market.highUSD) / 2}
                  max={estimate.market.highUSD}
                  text={`${formatMoney(estimate.market.lowUSD, R)} – ${formatMoney(estimate.market.highUSD, R)}`}
                />
                <p className="mt-3 text-xs text-muted-foreground">
                  Based on typical agency rates of ${R.marketRate[0]}–{R.marketRate[1]}/hour in your region. {R.note}
                </p>
              </div>

              {/* Breakdown */}
              <details className="mt-4 rounded-2xl border border-border p-5" open>
                <summary className="cursor-pointer text-sm font-bold text-foreground">What&apos;s included</summary>
                <ul className="mt-3 divide-y divide-border text-sm">
                  {estimate.lines.map((l) => (
                    <li key={l.label} className="flex items-center justify-between gap-4 py-2">
                      <span className="min-w-0 text-muted-foreground">{l.label}</span>
                      <span className="shrink-0 font-semibold tabular-nums text-foreground">{formatMoney(l.usd, R)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-muted-foreground">Design, QA, deployment and 30 days of post-launch support are part of every build.</p>
              </details>

              {ai && ai.tips.length > 0 && (
                <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground">
                    <Lightbulb size={16} className="text-amber-500" /> Ways to launch smarter
                  </div>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {ai.tips.map((t) => (
                      <li key={t} className="flex gap-2">
                        <span className="text-amber-500">•</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => openCalModal()}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
                >
                  <Calendar size={16} /> Book a free call to lock this in
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi DivineeSoft, I used your estimator:\n${summaryText()}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-[#25D366]/20"
                >
                  <MessageCircle size={16} className="text-[#25D366]" /> Discuss on WhatsApp
                </a>
              </div>

              {/* Email breakdown */}
              <div className="mt-6 rounded-2xl border border-border bg-muted/30 p-5">
                {sendState === "sent" ? (
                  <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <CheckCircle2 size={18} className="text-[#34E3A0]" /> Sent. We&apos;ll reply within 24 hours with a detailed proposal.
                  </p>
                ) : (
                  <>
                    <div className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                      <Mail size={16} className="text-primary" /> Get this breakdown by email
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        value={contact.name}
                        onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        placeholder="Your name"
                        autoComplete="name"
                        className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
                      />
                      <input
                        type="email"
                        value={contact.email}
                        onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        placeholder="you@company.com"
                        autoComplete="email"
                        className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
                      />
                      <input
                        type="tel"
                        value={contact.whatsapp}
                        onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
                        placeholder="WhatsApp (optional)"
                        autoComplete="tel"
                        className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={sendBreakdown}
                      disabled={!contact.name.trim() || !/^\S+@\S+\.\S+$/.test(contact.email) || sendState === "sending"}
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90 disabled:opacity-40"
                    >
                      {sendState === "sending" ? <Loader2 size={14} className="animate-spin" /> : <Mail size={14} />} Send me the breakdown
                    </button>
                    {sendState === "error" && (
                      <p className="mt-2 text-xs text-red-500">Couldn&apos;t send right now. Please use WhatsApp or book a call instead.</p>
                    )}
                    <p className="mt-2 text-xs text-muted-foreground">No spam. One email with your estimate, and a reply from a senior engineer.</p>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Nav */}
      {step > 0 && (
        <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} /> Back
          </button>

          {step < 4 && (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-40"
            >
              Next <ArrowRight size={16} />
            </button>
          )}
          {step === 4 && (
            <button
              type="button"
              onClick={() => setStep(5)}
              disabled={!canNext}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:opacity-40"
            >
              <Calculator size={16} /> See my estimate
            </button>
          )}
          {step === 5 && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
            >
              <RotateCcw size={14} /> Start over
            </button>
          )}
        </div>
      )}

      {/* Mobile running estimate */}
      {step > 0 && step < 5 && estimate && (
        <div className="mt-4 rounded-xl bg-muted/60 px-4 py-2.5 text-center text-xs text-muted-foreground sm:hidden">
          Running estimate: <span className="font-bold text-foreground">{range}</span>
        </div>
      )}
    </div>
  );
}

function FeatureChip({ label, weeks, active, trending, onClick }: { label: string; weeks: number; active: boolean; trending?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
        active
          ? "border-primary bg-primary/10 text-primary"
          : trending
            ? "border-orange-400/40 bg-orange-400/5 text-foreground hover:border-orange-400/70"
            : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
      }`}
    >
      {active ? <Check size={14} /> : trending ? <Flame size={13} className="text-orange-500" /> : null}
      {label}
      {active && <span className="text-[10px] text-primary/60">+{weeks}w</span>}
    </button>
  );
}

function CompareBar({ label, value, max, text, highlight }: { label: string; value: number; max: number; text: string; highlight?: boolean }) {
  const pct = Math.max(8, Math.min(100, (value / max) * 100));
  return (
    <div className="mb-2.5">
      <div className="mb-1 flex items-center justify-between gap-3 text-xs">
        <span className={highlight ? "font-bold text-foreground" : "text-muted-foreground"}>{label}</span>
        <span className={`tabular-nums ${highlight ? "font-bold text-primary" : "text-muted-foreground"}`}>{text}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-border/60">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-full rounded-full ${highlight ? "bg-gradient-to-r from-primary to-[#34E3A0]" : "bg-muted-foreground/40"}`}
        />
      </div>
    </div>
  );
}
