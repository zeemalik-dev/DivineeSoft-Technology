import { Metadata } from "next";
import { X, Check, Compass, PenTool, Cog, Cloud, RefreshCw, Rocket, Users, Handshake } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import { FadeIn, StaggerGrid, StaggerCard } from "@/components/ui/MotionPrimitives";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Technical Partnership",
  description:
    "DivineeSoft Technologies becomes your long-term technical partner. Strategy, design, engineering, cloud, and 24/7 support.",
  path: "/partnership",
  keywords:
    "technical partner, dedicated engineering team, MVP development, BarberzLink LLC, DivineeSoft Technologies",
});

const PARTNERSHIP_FEATURES = [
  { icon: Compass, title: "Product Strategy", desc: "We define your roadmap, feature priorities, and go-to-market together." },
  { icon: PenTool, title: "Design", desc: "High-fidelity UI/UX that your users will love." },
  { icon: Cog, title: "Engineering", desc: "Full-stack development: mobile, web, backend, and AI." },
  { icon: Cloud, title: "Cloud & Infrastructure", desc: "AWS/GCP, CI/CD, monitoring, 24/7 uptime management." },
  { icon: RefreshCw, title: "Long-Term Support", desc: "We iterate, improve, and scale with you — not just hand off and disappear." },
];

const VERSUS = [
  { them: "Disappears after the MVP ships", us: "Stays on: 24/7 monitoring, fixes and new releases" },
  { them: "Code on their laptop, no docs", us: "Your repos, your cloud accounts, 100% ownership" },
  { them: "'Almost done' for weeks", us: "A live demo you can click every Friday" },
  { them: "One person, one skill set", us: "Strategy, design, mobile, web, AI and cloud in one team" },
];

export default function PartnershipPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageHero
        align="left"
        breadcrumbs={[{ label: "Partnership" }]}
        eyebrow="Partnership program"
        title={
          <>
            Your idea deserves a{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
              technical co-founder team.
            </span>
          </>
        }
        subtitle="Most founders hire a freelancer who ships an MVP and vanishes: no docs, no handover, no one to fix it at 2am. We're a full technical team that builds your product, then keeps it running and growing."
        buttons={{
          primary: { text: "Pitch your idea", action: "modal" },
          secondary: { text: "Get an estimate first", href: "/estimate" },
        }}
        stats={[
          { value: "2021", label: "Partnering since" },
          { value: "4+", label: "Live systems run" },
          { value: "24/7", label: "Uptime monitoring" },
          { value: "50", label: "US states reached" },
        ]}
      >
        <div className="mt-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm">
          <div className="grid grid-cols-2 border-b border-border text-[11px] font-bold uppercase tracking-widest sm:text-xs">
            <div className="px-4 py-3 text-muted-foreground sm:px-5">Typical freelancer</div>
            <div className="border-l border-border bg-primary/8 px-4 py-3 text-primary sm:px-5">DivineeSoft partnership</div>
          </div>
          {VERSUS.map((v) => (
            <div key={v.us} className="grid grid-cols-2 border-b border-border text-sm last:border-b-0">
              <div className="flex items-start gap-2 px-4 py-3 text-muted-foreground sm:px-5">
                <X size={15} className="mt-0.5 shrink-0 text-red-400" />
                <span className="line-through decoration-red-400/40">{v.them}</span>
              </div>
              <div className="flex items-start gap-2 border-l border-border bg-primary/[0.04] px-4 py-3 font-medium text-foreground sm:px-5">
                <Check size={15} className="mt-0.5 shrink-0 text-[#34E3A0]" />
                <span>{v.us}</span>
              </div>
            </div>
          ))}
        </div>
      </PageHero>

      {/* BarberzLink proof */}
      <section className="py-16 bg-muted/30 border-b border-border">
        <div className="container mx-auto px-5 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#34E3A0] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#34E3A0]">
                  Live Partnership — Active 4+ Years
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-foreground mb-4">
                The BarberzLink LLC story
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Since 2021 we have been the full technical backbone of BarberzLink LLC — a US-based company building professional platforms for the barber industry. We manage 4+ live systems, 24/7 infrastructure, two mobile apps in the US App Stores, two marketing websites, and an admin platform.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                That&apos;s what a true technical partnership looks like. Not a one-time project. A long-term relationship.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {[
                  { label: "Live systems managed", value: "4+" },
                  { label: "Years active", value: "4+" },
                  { label: "Uptime monitoring", value: "24/7" },
                  { label: "US states reached", value: "50" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-2xl font-black text-primary">{item.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture visual */}
            <div className="spotlight rounded-2xl border border-border bg-card p-6">
              <div className="font-bold text-foreground text-sm mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Systems we manage for BarberzLink LLC
              </div>
              <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                {[
                  { label: "Barberz Link App", sub: "iOS + Android" },
                  { label: "CosmoLink App", sub: "iOS + Android" },
                  { label: "BarberzLink Web", sub: "Next.js marketing site" },
                  { label: "CosmoLink Web", sub: "Next.js marketing site" },
                  { label: "Admin Dashboard", sub: "Internal management" },
                  { label: "Cloud Infrastructure", sub: "AWS + Firebase" },
                ].map((sys) => (
                  <div
                    key={sys.label}
                    className="rounded-xl border border-border bg-muted/30 p-3"
                  >
                    <div className="text-sm font-semibold text-foreground">{sys.label}</div>
                    <div className="text-xs text-muted-foreground">{sys.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership model */}
      <section className="py-16 border-b border-border">
        <div className="container mx-auto px-5 max-w-7xl">
          <FadeIn className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">Full stack partnership</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
              What we cover, end to end
            </h2>
          </FadeIn>
          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {PARTNERSHIP_FEATURES.map((f) => (
              <StaggerCard key={f.title} className="h-full">
              <div className="spotlight group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/25">
                  <f.icon size={22} />
                </div>
                <h3 className="font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Engagement models */}
      <section className="py-16 border-b border-border">
        <div className="container mx-auto px-5 max-w-7xl">
          <FadeIn className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">Engagement models</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
              Three ways to work together
            </h2>
          </FadeIn>
          <StaggerGrid className="grid md:grid-cols-3 gap-6 pt-3" stagger={0.12}>
            {[
              {
                icon: Rocket,
                title: "Fixed-Price MVP",
                timeline: "6–10 weeks",
                desc: "Defined scope, defined price, defined deadline. Best for founders with a validated idea who want to launch fast and learn.",
                ideal: "Startups & founders",
                points: ["Fixed scope & price", "Weekly staging builds", "App Store launch included"],
                highlight: false,
              },
              {
                icon: Users,
                title: "Dedicated Team",
                timeline: "Monthly retainer",
                desc: "A full dedicated squad of engineers, a designer, and QA. You set the sprint priorities. We deliver every two weeks.",
                ideal: "Scale-ups & growing products",
                points: ["Engineers, design & QA", "Two-week sprints", "Scale the team up or down"],
                highlight: true,
              },
              {
                icon: Handshake,
                title: "Product Partnership",
                timeline: "Long-term",
                desc: "We become your co-founder tech team, owning tech strategy, build, and operations, as we do for BarberzLink LLC.",
                ideal: "Founders who want a tech co-founder",
                points: ["Roadmap & tech strategy", "Build, cloud & support", "24/7 monitoring"],
                highlight: false,
              },
            ].map((model) => (
              <StaggerCard key={model.title} className="h-full">
              <div
                className={`spotlight relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 ${
                  model.highlight
                    ? "beam-border border-primary bg-gradient-to-b from-primary/10 to-card shadow-2xl shadow-primary/15"
                    : "border-border bg-card hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
                }`}
              >
                {model.highlight && (
                  <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-lg">
                    Most popular
                  </span>
                )}
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <model.icon size={22} />
                  </div>
                  <span className="whitespace-nowrap rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
                    {model.timeline}
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-extrabold text-foreground">{model.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{model.desc}</p>
                <ul className="mb-6 space-y-2.5">
                  {model.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-sm text-foreground">
                      <Check size={15} className="shrink-0 text-[#34E3A0]" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto border-t border-border pt-4 text-xs text-muted-foreground">
                  Ideal for: <strong className="text-foreground">{model.ideal}</strong>
                </div>
              </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* What you own */}
      <section className="py-16 border-b border-border bg-muted/20">
        <div className="container mx-auto px-5 max-w-7xl text-center">
          <h2 className="text-2xl font-extrabold text-foreground mb-6">
            What you own — always, from day one
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "100% of the source code",
              "All cloud accounts",
              "App Store accounts",
              "Domain & DNS",
              "Database & data",
              "IP protection",
              "Full documentation",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm font-semibold border border-border rounded-full px-4 py-2 bg-card"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#34E3A0]" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection eyebrow="Ready to pitch your idea?" title="Tell us what you're building. We'll give you an honest assessment." />
    </main>
  );
}
