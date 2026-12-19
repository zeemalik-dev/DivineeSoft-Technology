"use client";

import { use } from "react";
import { services, faqs } from "@/lib/data";
import { projects } from "@/lib/data/projects";
import { notFound } from "next/navigation";
import FAQSection from "@/components/ui/FAQSection";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import KeyFeatures from "@/components/services/KeyFeatures";
import ServiceOverview from "@/components/services/detail/ServiceOverview";
import ServiceProcess from "@/components/services/detail/ServiceProcess";
import RelatedProjects from "@/components/services/detail/RelatedProjects";
import TrustMarquee from "@/components/home/TrustMarquee";

export default function ServiceDetailClient({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const service = services.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  // Projects tagged with this service's category
  const filteredProjects = projects.filter((p) =>
    p.categories?.some(
      (cat) => cat === service.title || (service.id === "ai-services" && cat === "AI Services")
    )
  );

  const relatedProjects = filteredProjects.length > 0 ? filteredProjects.slice(0, 3) : projects.slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <PageHero
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        eyebrow={service.title}
        title={service.title}
        subtitle={service.desc}
        buttons={{
          primary: { text: "Book a free strategy call", action: "modal" },
          secondary: { text: "Estimate my project", href: "/estimate" },
        }}
        showBadge
      />

      <TrustMarquee />
      <ServiceOverview service={service} />
      <KeyFeatures features={service.keyFeatures} serviceTitle={service.title} />
      <ServiceProcess process={service.process} />
      <RelatedProjects projects={relatedProjects} title={`${service.title} we have shipped`} />

      <FAQSection
        title="Frequently asked"
        titleHighlight="questions"
        description={`Answers to common questions about our ${service.title.toLowerCase()} services.`}
        items={service.faqs || faqs}
        showLink
      />

      <CTASection
        eyebrow={service.title}
        title={`Ready to start your ${service.title.toLowerCase()} project?`}
      />
    </main>
  );
}
