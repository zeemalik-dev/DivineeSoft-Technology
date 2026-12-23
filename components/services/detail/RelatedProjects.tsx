"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Project {
  id: string;
  meta: { title: string; slug?: string };
  overview: { summary: string };
  categories?: string[];
  images?: { cover?: string; thumbnail?: string };
}

interface RelatedProjectsProps {
  projects: Project[];
  title?: string;
}

export default function RelatedProjects({ projects, title = "Related projects" }: RelatedProjectsProps) {
  return (
    <section className="border-y border-border bg-muted/30 py-20 dark:bg-[#080910]">
      <div className="container mx-auto max-w-7xl px-5">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Proof, not promises</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{title}</h2>
          </div>
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full border border-border bg-card px-4 py-2.5 text-xs font-semibold text-primary transition-colors hover:border-primary/40 sm:self-auto"
          >
            See all work <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/work/${project.meta.slug ?? project.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={project.images?.thumbnail || project.images?.cover || "/placeholder.jpg"}
                    alt={project.meta.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  {project.categories?.[0] && (
                    <span className="mb-3 self-start rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {project.categories[0]}
                    </span>
                  )}
                  <h3 className="mb-2 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                    {project.meta.title}
                  </h3>
                  <p className="mb-4 line-clamp-2 flex-1 text-sm text-muted-foreground">{project.overview.summary}</p>
                  <span className="inline-flex items-center gap-1 border-t border-border/60 pt-3 text-xs font-semibold text-primary">
                    View case study
                    <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
