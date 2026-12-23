import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink, ArrowRight, ArrowDown } from "lucide-react";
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
        subtitle="Most agencies show mockups. We show two platforms we own and operate, live right now. Open them, click around, and judge our work before you ever talk to us."
        buttons={null}
      >
        <div className="mt-10 grid w-full max-w-4xl gap-4 text-left sm:grid-cols-2">
          {ownProducts.map((product) => (
            <div
              key={product.id}
              className="spotlight group flex flex-col overflow-hidden rounded-2xl border border-border bg-card/80 shadow-xl shadow-black/5 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="relative aspect-[2/1] overflow-hidden bg-muted">
                <Image
                  src={product.thumbnail}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 440px"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34E3A0]" />
                  Live now
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-extrabold text-foreground">{product.name.split(" — ")[0]}</h2>
                <p className="mb-4 text-sm text-muted-foreground">{product.tagline}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  <a
                    href={product.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary/90"
                  >
                    <ExternalLink size={13} /> Try it live
                  </a>
                  <a
                    href={`#${product.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-border px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-muted"
                  >
                    <ArrowDown size={13} /> See every screen
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Want a private demo account?{" "}
          <Link href="/contact" className="font-semibold text-primary hover:underline">
            Request one
          </Link>{" "}
          · or{" "}
          <Link href="/estimate" className="font-semibold text-primary hover:underline">
            estimate your own product
          </Link>
        </p>
      </PageHero>

      {/* Products */}
      <section className="py-20">
        <div className="container mx-auto px-5 max-w-7xl space-y-28">
          {ownProducts.map((product, i) => (
            <FadeIn key={product.id} delay={0.05}>
              <div
                id={product.id}
                className={`scroll-mt-28 grid lg:grid-cols-2 gap-12 items-center ${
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
