// ============================================================
// Project Estimator configuration.
// Prices are indicative starting points in USD. Every number marked
// [CONFIRM] is a business assumption: tune it here, the UI and the
// AI helper both read from this file.
// ============================================================

export type BuildType = "mobile-app" | "web-platform" | "saas" | "ai-agent" | "marketplace";
export type Platform = "ios" | "android" | "web";
export type Timeline = "asap" | "1-3months" | "3-6months" | "6months+";
export type Scope = "mvp" | "standard" | "scale";
export type RegionId = "na" | "uk" | "eu" | "gcc" | "anz" | "pk" | "asia" | "emerging";

export interface EstimatorFeature {
  id: string;
  label: string;
  weeks: number; // additive weeks
  priceUSD: number; // additive USD
  /** Regions where this add-on is in high demand right now ("all" = everywhere). */
  trending?: RegionId[] | "all";
}

// Step 1: build type base costs [CONFIRM]
export const BUILD_TYPES: Record<BuildType, { label: string; desc: string; baseWeeks: number; basePrice: number }> = {
  "mobile-app": { label: "Mobile App", desc: "iOS / Android app", baseWeeks: 8, basePrice: 8000 },
  "web-platform": { label: "Web Platform", desc: "Portal, dashboard or site", baseWeeks: 6, basePrice: 6000 },
  saas: { label: "SaaS Platform", desc: "Subscriptions, teams, billing", baseWeeks: 10, basePrice: 12000 },
  "ai-agent": { label: "AI Agent / Chatbot", desc: "Assistant, voice or automation", baseWeeks: 5, basePrice: 5000 },
  marketplace: { label: "Marketplace", desc: "Buyers, sellers, bookings", baseWeeks: 12, basePrice: 15000 },
};

// Step 2: features. Core first, then 2026 trending add-ons. [CONFIRM prices]
export const FEATURES: EstimatorFeature[] = [
  { id: "auth", label: "Login & user accounts", weeks: 1, priceUSD: 500 },
  { id: "payments", label: "Payments (Stripe)", weeks: 2, priceUSD: 1500 },
  { id: "subscriptions", label: "Subscriptions", weeks: 2, priceUSD: 1200 },
  { id: "admin", label: "Admin dashboard", weeks: 2, priceUSD: 1500 },
  { id: "chat", label: "In-app chat", weeks: 2, priceUSD: 1200 },
  { id: "notifications", label: "Push notifications", weeks: 1, priceUSD: 500 },
  { id: "maps", label: "Maps & location", weeks: 1, priceUSD: 800 },
  { id: "booking", label: "Booking & calendar", weeks: 2, priceUSD: 1400 },
  { id: "video", label: "Video calling", weeks: 2, priceUSD: 2000 },
  { id: "analytics", label: "Analytics & reports", weeks: 1, priceUSD: 600 },
  // Trending add-ons
  { id: "ai-assistant", label: "AI chat assistant", weeks: 2, priceUSD: 2500, trending: "all" },
  { id: "ai-voice", label: "AI voice agent / receptionist", weeks: 3, priceUSD: 3500, trending: ["na", "uk", "anz", "eu"] },
  { id: "ai-search", label: "AI knowledge search (RAG)", weeks: 2, priceUSD: 2500, trending: ["na", "uk", "eu", "gcc"] },
  { id: "whatsapp", label: "WhatsApp Business integration", weeks: 1, priceUSD: 900, trending: ["gcc", "pk", "asia", "emerging", "eu"] },
  { id: "wallets", label: "Apple Pay / Google Pay", weeks: 1, priceUSD: 700, trending: ["na", "uk", "anz", "eu"] },
  { id: "bnpl", label: "Buy now, pay later (Tabby, Klarna)", weeks: 1, priceUSD: 900, trending: ["gcc", "eu", "uk", "anz"] },
  { id: "local-wallets", label: "JazzCash / Easypaisa", weeks: 1, priceUSD: 600, trending: ["pk"] },
  { id: "rtl", label: "Arabic / RTL language support", weeks: 1, priceUSD: 800, trending: ["gcc"] },
  { id: "compliance", label: "GDPR / HIPAA-ready compliance", weeks: 2, priceUSD: 2000, trending: ["na", "uk", "eu"] },
  { id: "offline", label: "Offline-first mode", weeks: 2, priceUSD: 1500, trending: ["pk", "asia", "emerging"] },
];

export const FEATURE_IDS = FEATURES.map((f) => f.id);

export function isTrending(f: EstimatorFeature, region: RegionId) {
  return f.trending === "all" || (Array.isArray(f.trending) && f.trending.includes(region));
}

export const PLATFORM_LABELS: Record<Platform, string> = { ios: "iOS", android: "Android", web: "Web" };

// Scope multiplier [CONFIRM]
export const SCOPES: Record<Scope, { label: string; desc: string; multiplier: number }> = {
  mvp: { label: "Lean MVP", desc: "Core flows only, launch fast", multiplier: 0.8 },
  standard: { label: "Market-ready", desc: "Polished v1 for real customers", multiplier: 1 },
  scale: { label: "Built to scale", desc: "High traffic, audits, extra QA", multiplier: 1.4 },
};

// Timeline urgency surcharge [CONFIRM]
export const TIMELINE_SURCHARGE: Record<Timeline, number> = {
  asap: 0.3,
  "1-3months": 0.1,
  "3-6months": 0,
  "6months+": 0,
};

export const TIMELINE_LABELS: Record<Timeline, string> = {
  asap: "ASAP (rush)",
  "1-3months": "1–3 months",
  "3-6months": "3–6 months",
  "6months+": "No rush (6 months+)",
};

// ── Regions ──────────────────────────────────────────────────────────
// multiplier: our price for clients in that region. [CONFIRM]
// marketRate: typical hourly rate range of a local agency there (USD),
// used for the "what a local agency would charge" comparison. [CONFIRM]
// fx: approximate USD → local currency, display only. [CONFIRM]
export interface Region {
  id: RegionId;
  label: string;
  flag: string;
  currency: string;
  fx: number;
  multiplier: number;
  marketRate: [number, number];
  note: string;
}

export const REGIONS: Record<RegionId, Region> = {
  na: { id: "na", label: "United States & Canada", flag: "🇺🇸", currency: "USD", fx: 1, multiplier: 1, marketRate: [120, 180], note: "Overlap hours: your morning, our evening." },
  uk: { id: "uk", label: "United Kingdom", flag: "🇬🇧", currency: "GBP", fx: 0.79, multiplier: 1, marketRate: [90, 150], note: "4–5 hours of daily overlap with UK office hours." },
  eu: { id: "eu", label: "Europe", flag: "🇪🇺", currency: "EUR", fx: 0.92, multiplier: 0.95, marketRate: [70, 130], note: "Strong overlap with CET business hours." },
  gcc: { id: "gcc", label: "UAE, Saudi Arabia & GCC", flag: "🇦🇪", currency: "AED", fx: 3.67, multiplier: 0.9, marketRate: [60, 110], note: "Only 1 hour from Dubai, full working-day overlap." },
  anz: { id: "anz", label: "Australia & New Zealand", flag: "🇦🇺", currency: "AUD", fx: 1.52, multiplier: 1, marketRate: [110, 170], note: "Your afternoon is our morning: async handovers daily." },
  pk: { id: "pk", label: "Pakistan", flag: "🇵🇰", currency: "PKR", fx: 280, multiplier: 0.45, marketRate: [15, 35], note: "Meet us at our Lahore studio." },
  asia: { id: "asia", label: "Asia", flag: "🌏", currency: "USD", fx: 1, multiplier: 0.75, marketRate: [30, 70], note: "Same-day overlap across most of Asia." },
  emerging: { id: "emerging", label: "Africa & Latin America", flag: "🌍", currency: "USD", fx: 1, multiplier: 0.7, marketRate: [30, 60], note: "Flexible milestone billing available." },
};

export const REGION_IDS = Object.keys(REGIONS) as RegionId[];

// Blended internal rate, used to convert a price into hours for the market comparison [CONFIRM]
export const BLENDED_HOURLY_USD = 35;

// Output price band
export const PRICE_BAND_MARGIN = 0.15; // ±15% around estimate [CONFIRM]

// ── Region detection ────────────────────────────────────────────────
const COUNTRY_REGION: Record<string, RegionId> = {};
const assign = (r: RegionId, codes: string) => codes.split(" ").forEach((c) => (COUNTRY_REGION[c] = r));
assign("na", "US CA");
assign("uk", "GB IE");
assign("eu", "DE FR NL BE LU AT CH IT ES PT SE NO DK FI IS PL CZ SK HU RO BG GR HR SI EE LV LT MT CY");
assign("gcc", "AE SA QA KW BH OM JO EG");
assign("anz", "AU NZ");
assign("pk", "PK");
assign("asia", "IN BD LK NP CN HK TW JP KR SG MY ID PH TH VN TR");

export function regionFromCountry(code?: string | null): RegionId | null {
  if (!code) return null;
  const c = code.toUpperCase();
  if (COUNTRY_REGION[c]) return COUNTRY_REGION[c];
  return c.length === 2 ? "emerging" : null;
}

export function regionFromTimeZone(tz?: string): RegionId {
  if (!tz) return "na";
  if (tz === "Asia/Karachi") return "pk";
  if (/^Asia\/(Dubai|Riyadh|Qatar|Kuwait|Bahrain|Muscat|Amman)$|^Africa\/Cairo$/.test(tz)) return "gcc";
  if (tz === "Europe/London" || tz === "Europe/Dublin") return "uk";
  if (tz.startsWith("Europe/")) return "eu";
  if (tz.startsWith("Australia/") || tz === "Pacific/Auckland") return "anz";
  if (/^America\/(Sao_Paulo|Argentina|Buenos_Aires|Bogota|Lima|Santiago|Caracas|Mexico_City|Montevideo)/.test(tz)) return "emerging";
  if (tz.startsWith("America/")) return "na";
  if (tz.startsWith("Africa/")) return "emerging";
  if (tz.startsWith("Asia/")) return "asia";
  return "na";
}

// ── Calculation ─────────────────────────────────────────────────────
export interface EstimateInput {
  buildType: BuildType;
  features: string[];
  platforms: Platform[];
  scope: Scope;
  timeline: Timeline;
  region: RegionId;
}

export interface Estimate {
  weeks: number;
  lowUSD: number;
  highUSD: number;
  midUSD: number;
  market: { lowUSD: number; highUSD: number };
  savingsPct: number;
  lines: { label: string; usd: number }[];
}

export function calcEstimate(i: EstimateInput): Estimate {
  const base = BUILD_TYPES[i.buildType];
  const picked = FEATURES.filter((f) => i.features.includes(f.id));
  const featureWeeks = picked.reduce((a, f) => a + f.weeks, 0);
  const featureUSD = picked.reduce((a, f) => a + f.priceUSD, 0);

  // Mobile builds on 2 platforms share one Flutter codebase: +30%. Adding web on top: +20% more.
  const p = new Set(i.platforms);
  const mobileBoth = p.has("ios") && p.has("android");
  const webPlus = p.has("web") && (p.has("ios") || p.has("android"));
  const platformMult = (mobileBoth ? 1.3 : 1) * (webPlus ? 1.2 : 1);

  const scope = SCOPES[i.scope].multiplier;
  const rush = TIMELINE_SURCHARGE[i.timeline];
  const region = REGIONS[i.region];

  // Weeks: parallel work trims ~40% of feature weeks once a team is on it.
  const weeks = Math.max(3, Math.round((base.baseWeeks + featureWeeks * 0.6) * scope * (mobileBoth ? 1.15 : 1) * (i.timeline === "asap" ? 0.8 : 1)));

  const globalUSD = (base.basePrice + featureUSD) * platformMult * scope * (1 + rush);
  const midUSD = Math.round(globalUSD * region.multiplier);
  const round = (n: number) => Math.round(n / 100) * 100;

  const hours = globalUSD / BLENDED_HOURLY_USD;
  const market = { lowUSD: round(hours * region.marketRate[0]), highUSD: round(hours * region.marketRate[1]) };
  const marketMid = (market.lowUSD + market.highUSD) / 2;
  const savingsPct = Math.max(0, Math.round((1 - midUSD / marketMid) * 100));

  const regionAdj = region.multiplier;
  const lines = [
    { label: `${base.label} foundation`, usd: base.basePrice },
    ...picked.map((f) => ({ label: f.label, usd: f.priceUSD })),
  ].map((l) => ({ ...l, usd: round(l.usd * platformMult * scope * (1 + rush) * regionAdj) }));

  return {
    weeks,
    midUSD,
    lowUSD: round(midUSD * (1 - PRICE_BAND_MARGIN)),
    highUSD: round(midUSD * (1 + PRICE_BAND_MARGIN)),
    market,
    savingsPct,
    lines,
  };
}

export function formatMoney(usd: number, region: Region) {
  const value = usd * region.fx;
  const rounded = region.fx >= 100 ? Math.round(value / 1000) * 1000 : Math.round(value / 10) * 10;
  return new Intl.NumberFormat("en-US", { style: "currency", currency: region.currency, maximumFractionDigits: 0 }).format(rounded);
}
