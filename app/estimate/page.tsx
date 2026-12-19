import { Metadata } from "next";
import { Clock, ShieldCheck, Sparkles } from "lucide-react";
import ProjectEstimator from "@/components/ProjectEstimator";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = buildMetadata({
  title: "60-Second Project Estimator",
  description:
    "Tell us what you're building and get an instant price range and timeline estimate in 60 seconds. No sign-up required.",
  path: "/estimate",
  keywords:
    "project cost estimator, app development cost, SaaS pricing, DivineeSoft Technologies",
});

const PERKS = [
  { icon: Clock, title: "60 seconds", desc: "Five quick questions" },
  { icon: Sparkles, title: "Instant range", desc: "Price and timeline" },
  { icon: ShieldCheck, title: "No sign-up", desc: "No spam, no obligation" },
];

export default function EstimatePage() {
  return (
    <main className="min-h-screen bg-background">
      <PageHero
        breadcrumbs={[{ label: "Project estimator" }]}
        eyebrow="Free · No sign-up · 60 seconds"
        title={
          <>
            What will your product{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
              cost to build?
            </span>
          </>
        }
        subtitle="Answer 5 quick questions and get an instant price range and timeline for your project."
      >
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {PERKS.map((p) => (
            <div
              key={p.title}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3 text-left backdrop-blur-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <p.icon size={18} />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">{p.title}</div>
                <div className="text-xs text-muted-foreground">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="relative py-16">
        <div className="container mx-auto max-w-3xl px-5">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-primary/20 via-transparent to-[#34E3A0]/15 blur-2xl" />
            <div className="relative rounded-3xl border border-border bg-card p-6 shadow-2xl shadow-primary/10 sm:p-10">
              <ProjectEstimator />
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Estimates are a starting range. A free strategy call turns it into a detailed proposal.
          </p>
        </div>
      </section>
    </main>
  );
}
