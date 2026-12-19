import { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { ownProducts } from "@/lib/data/products";
import { buildMetadata } from "@/lib/seo";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import ProductShowcaseSlider from "@/components/products/ProductShowcaseSlider";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Product Lab",
  description:
    "BarberzHub (barberzhub.com) and GYM Pro (gym.divineesoft.com) — our two live in-house platforms built and operated by DivineeSoft Technologies.",
  path: "/products",
  keywords:
    "BarberzHub, GYM Pro, Gym Management System, live SaaS products, DivineeSoft Technologies",
});

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageHero
        breadcrumbs={[{ label: "Products" }]}
        eyebrow="Product lab · our own platforms"
        title={
          <>
            We don&apos;t just build products.{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
              We run them every day.
            </span>
          </>
        }
        subtitle="BarberzHub and GYM Pro are built, owned, and operated by DivineeSoft Technologies. Browse every live screen below, then imagine yours."
        buttons={{
          primary: { text: "Request a demo account", href: "/contact" },
          secondary: { text: "See client work", href: "/work" },
        }}
      />

      {/* Products */}
      <section className="py-20">
        <div className="container mx-auto px-5 max-w-7xl space-y-28">
          {ownProducts.map((product, i) => (
            <FadeIn key={product.id} delay={0.05}>
              <div
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "lg:grid-flow-dense" : ""
                }`}
              >
                {/* Interactive Slider */}
                <div className={`${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <ProductShowcaseSlider
                    name={product.name}
                    featuredImages={product.featuredImages}
                    screens={product.screens}
                  />
                </div>

                {/* Content */}
                <div
                  className={`${
                    i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-widest bg-[#34E3A0]/10 text-[#34E3A0] border border-[#34E3A0]/20 rounded-full px-3 py-1 inline-block mb-4">
                    {product.badge}
                  </span>
                  <h2 className="text-3xl font-extrabold text-foreground mb-2">
                    {product.name}
                  </h2>
                  <p className="text-primary font-semibold mb-4">
                    {product.tagline}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {product.description}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span className="text-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-muted-foreground mb-6">
                    <strong className="text-foreground">
                      Who it&apos;s for:
                    </strong>{" "}
                    {product.whoItsFor}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary/90 shadow-md shadow-primary/20 transition-colors"
                    >
                      <ExternalLink size={14} />
                      Open Live Product
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-muted transition-colors"
                    >
                      Build something like this <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Want to try it yourself?"
        title="Request a demo account, or let's build your product next."
        description="Test GYM Pro or BarberzHub firsthand, or book a free call to talk through your own platform."
      />
    </main>
  );
}
