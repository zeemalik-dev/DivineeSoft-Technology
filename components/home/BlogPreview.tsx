"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { BLOG_API, BLOG_URL, mapFallbackPost, mapWpPost, type BlogPost } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";

const FALLBACK: BlogPost[] = blogPosts.slice(0, 3).map(mapFallbackPost);

export default function BlogPreview() {
  const [posts, setPosts] = useState<BlogPost[]>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BLOG_API}?per_page=3&_embed`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (!cancelled) setPosts(data.map(mapWpPost));
      })
      .catch((error) => console.error("Failed to fetch blog posts for homepage preview:", error));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="bg-background py-24">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">From our blog</p>
            <h2 className="text-3xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              Latest{" "}
              <span className="bg-gradient-to-r from-primary to-[#34E3A0] bg-clip-text text-transparent">insights.</span>
            </h2>
          </div>
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary/40 md:self-auto"
          >
            View all articles
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full"
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
