import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, AlertCircle, CheckCircle2, Check, X } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import { industries } from "@/lib/data/industries";
import { projects } from "@/lib/data/projects";
import ProjectEstimator from "@/components/ProjectEstimator";

export async function generateStaticParams() {
  return industries.map((ind) => ({ industry: ind.slug }));
}

import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}): Promise<Metadata> {
  const { industry } = await params;
  const ind = industries.find((i) => i.slug === industry);
  if (!ind) return {};
  return buildMetadata({
    title: `${ind.name} Software & App Development`,
    description: ind.subheadline,
    path: `/for/${ind.slug}`,
  });
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  const ind = industries.find((i) => i.slug === industry);
  if (!ind) notFound();

  const caseStudy = projects.find((p) => p.id === ind.caseStudySlug);

  return (
    <main className="min-h-screen bg-background">
      <PageHero
        align="left"
        breadcrumbs={[{ label: "Industries" }, { label: ind.name }]}
        eyebrow={`Built for ${ind.name}`}
        title={ind.headline}
        subtitle={ind.subheadline}
        buttons={{
          primary: { text: `Start a ${ind.name} project`, action: "modal" },
          secondary: { text: "Estimate the cost", href: "#estimate" },
        }}
      />

      {/* Pain points vs solutions */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-8">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-destructive">
                <AlertCircle size={14} /> The problem
              </p>
              <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-foreground">
                What we hear from {ind.name} businesses
              </h2>
              <ul className="space-y-4">
                {ind.painPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                      <X size={13} strokeWidth={3} />
                    </span>
                    <span className="text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-[#34E3A0]/10 p-8">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <CheckCircle2 size={14} /> What we ship
              </p>
              <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-foreground">
                What we build for {ind.name}
              </h2>
              <ul className="space-y-4">
                {ind.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#34E3A0]/15 text-[#1fb57d] dark:text-[#34E3A0]">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Case study proof */}
      {caseStudy && (
        <section className="border-y border-border bg-muted/30 py-20 dark:bg-[#080910]">
          <div className="container mx-auto max-w-7xl px-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Proof we know this industry</p>
            <Link
              href={`/work/${caseStudy.meta.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 lg:grid-cols-2"
            >
              <div className="relative aspect-video bg-muted lg:aspect-auto lg:min-h-[340px]">
                <Image
                  src={caseStudy.images.thumbnail}
                  alt={caseStudy.meta.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <div className="mb-4 flex flex-wrap gap-2">
                  {caseStudy.categories.slice(0, 2).map((cat) => (
                    <span key={cat} className="rounded-full border border-primary/20 bg-primary/8 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {cat}
                    </span>
                  ))}
                </div>
                <h3 className="mb-3 text-2xl font-extrabold text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                  {caseStudy.meta.title}
                </h3>
                <p className="mb-6 text-muted-foreground">{caseStudy.overview.outcome}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  See the full case study
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Pre-filled estimator */}
      <section id="estimate" className="scroll-mt-24 py-20">
        <div className="container mx-auto px-5 max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">Free estimator</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground mb-3">
              How much would your {ind.name} project cost?
            </h2>
            <p className="text-muted-foreground">
              Get an instant estimate — takes 60 seconds.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-2xl shadow-primary/10 sm:p-10">
            <ProjectEstimator />
          </div>
        </div>
      </section>

      <CTASection eyebrow={`Ready to build for ${ind.name}?`} title="Tell us about your project. We reply within 24 hours." />
    </main>
  );
}
