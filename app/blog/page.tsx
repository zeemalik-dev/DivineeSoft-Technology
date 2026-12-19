import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { blogPosts as fallbackPosts } from "@/lib/data";
import { BLOG_API, BLOG_URL, mapFallbackPost, mapWpPost, type BlogPost } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog & Insights",
  description:
    "Explore the latest insights, trends, and expert guides on AI, mobile app engineering, web development, and SaaS growth.",
  path: "/blog",
  keywords:
    "tech blog, AI insights, web development articles, mobile app trends, DivineeSoft Technologies",
});

// Latest posts from the WordPress blog, falling back to local data if it is unreachable
async function getBlogs(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${BLOG_API}?per_page=12&_embed`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`WordPress API returned status ${res.status}`);
    const data = await res.json();
    return data.map(mapWpPost);
  } catch (error) {
    console.error("Error fetching blogs from WordPress API, falling back to local data:", error);
    return fallbackPosts.map(mapFallbackPost);
  }
}

export default async function BlogPage() {
  const posts = await getBlogs();

  return (
    <main className="bg-background">
      <PageHero
        breadcrumbs={[{ label: "Blog" }]}
        eyebrow="Insights"
        title={
          <>
            Notes from the team{" "}
            <span className="bg-gradient-to-r from-primary via-blue-400 to-[#34E3A0] bg-clip-text text-transparent">
              building real products.
            </span>
          </>
        }
        subtitle="Practical guides on mobile apps, SaaS, AI, and growth, written by the engineers who ship them."
      />

      <section className="container mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
          >
            Browse all articles on our blog
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
