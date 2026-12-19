"use client";

import { services } from "@/lib/data";
import CTASection from "@/components/ui/CTASection";
import PageHero from "@/components/ui/PageHero";
import ServiceCard from "@/components/services/ServiceCard";
import HowWeWork from "@/components/home/HowWeWork";
import SelectedWork from "@/components/home/SelectedWork";
import TechTrust from "@/components/home/TechTrust";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function ServicesClient() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="What we do"
        title={
          <>
            Engineering that ships.{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
              Products that last.
            </span>
          </>
        }
        subtitle="Mobile apps, web and SaaS platforms, AI automation, and cloud infrastructure, designed, built, launched, and run by one senior team."
        buttons={{
          primary: { text: "Book a free strategy call", action: "modal" },
          secondary: { text: "Get an instant estimate", href: "/estimate" },
        }}
        showBadge
      />

      <main className="bg-background">
        <section className="py-20">
          <div className="container mx-auto max-w-7xl px-5">
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Capabilities
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Everything you need to launch and grow.
                </h2>
              </div>
              <p className="max-w-md text-muted-foreground">
                Pick one service or bring us the whole product. Every engagement comes with weekly
                demos and 100% code ownership.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <ServiceCard key={s.id} id={s.id} title={s.title} desc={s.desc} icon={s.icon} index={i} />
              ))}
            </div>
          </div>
        </section>

        <WhyChooseUs />
        <HowWeWork />
        <SelectedWork />
        <TechTrust />
        <CTASection />
      </main>
    </>
  );
}
