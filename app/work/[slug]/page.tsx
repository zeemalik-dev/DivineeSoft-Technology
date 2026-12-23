import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Target, Wrench, Trophy, Lightbulb } from "lucide-react";
import { projects } from "@/lib/data/projects";
import CTASection from "@/components/ui/CTASection";
import RelatedProjects from "@/components/services/detail/RelatedProjects";

export async function generateStaticParams() {
  return projects
    .filter((p) => p.status !== "draft")
    .map((p) => ({ slug: p.meta.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.meta.slug === slug);
  if (!project) return {};
  return {
    title: project.seo.title,
    description: project.seo.description,
    keywords: project.seo.keywords,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.meta.slug === slug);
  if (!project || project.status === "draft") notFound();

  const otherProjects = projects
    .filter((p) => p.id !== project.id && p.status !== "draft")
    .filter((p) => p.categories.some((c) => project.categories.includes(c)))
    .slice(0, 3);

  const links: { href: string; label: string; primary?: boolean }[] = [];
  if (project.links?.website) links.push({ href: project.links.website, label: "Visit live site", primary: true });
  if (project.links?.appStore) links.push({ href: project.links.appStore, label: "App Store", primary: links.length === 0 });
  if (project.links?.playStore) links.push({ href: project.links.playStore, label: "Google Play", primary: links.length === 0 });
  if (project.links?.github) links.push({ href: project.links.github, label: "GitHub" });

  const platforms = [
    project.links?.appStore && "iOS",
    project.links?.playStore && "Android",
    project.links?.website && "Web",
  ].filter(Boolean) as string[];
  const isLive = platforms.length > 0;

  const story = [
    { icon: Target, label: "The challenge", text: project.overview.problem },
    { icon: Wrench, label: "What we built", text: project.overview.solution },
    { icon: Trophy, label: "The result", text: project.overview.outcome, highlight: true },
  ];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border pt-12 pb-16 md:pt-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-100"
          style={{
            backgroundImage:
              "linear-gradient(to right,rgba(9,75,240,0.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(9,75,240,0.06) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 80% 80% at 30% 20%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 30% 20%, black, transparent)",
          }}
        />
        <div className="pointer-events-none absolute -left-32 -top-24 h-[420px] w-[420px] rounded-full bg-primary/12 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl px-5">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">Home</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight size={12} className="opacity-60" /><Link href="/work" className="hover:text-primary">Work</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight size={12} className="opacity-60" /><span className="text-foreground">{project.client.name}</span></li>
            </ol>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                {isLive && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34E3A0]/30 bg-[#34E3A0]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1fb57d] dark:text-[#34E3A0]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34E3A0]" />
                    Live product
                  </span>
                )}
                {project.categories.map((cat) => (
                  <span key={cat} className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[11px] font-semibold text-primary">
                    {cat}
                  </span>
                ))}
              </div>
              <h1 className="mb-5 text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-tight text-foreground">
                {project.meta.title}
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.overview.summary}</p>

              {links.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        l.primary
                          ? "group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5"
                          : "group inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40"
                      }
                    >
                      {l.label}
                      <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* At a glance */}
            <aside className="rounded-2xl border border-border bg-card/80 p-6 shadow-xl shadow-black/5 backdrop-blur-sm">
              <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-primary">At a glance</h2>
              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">Client</dt>
                  <dd className="font-semibold text-foreground">{project.client.name}</dd>
                </div>
                {platforms.length > 0 && (
                  <div>
                    <dt className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">Platforms</dt>
                    <dd className="font-semibold text-foreground">{platforms.join(" · ")}</dd>
                  </div>
                )}
                <div>
                  <dt className="mb-2 text-xs uppercase tracking-wide text-muted-foreground">Services &amp; stack</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {project.services.map((s) => (
                      <span key={s} className="rounded-md border border-border bg-muted px-2 py-1 text-[11px] font-medium text-foreground/80">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Cover in browser frame */}
      <section className="py-12">
        <div className="container mx-auto max-w-6xl px-5">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
            <div className="flex items-center gap-1.5 border-b border-border bg-muted/50 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 truncate font-terminal text-[11px] text-muted-foreground">
                {project.links?.website?.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? project.meta.slug}
              </span>
            </div>
            <div className="relative aspect-[16/8] bg-muted">
              <Image src={project.images.cover} alt={project.meta.title} fill className="object-cover" priority sizes="(max-width: 1200px) 100vw, 1150px" />
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="pb-20">
        <div className="container mx-auto max-w-6xl px-5">
          <div className="grid gap-5 lg:grid-cols-3">
            {story.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className={`relative rounded-2xl border p-7 ${
                    s.highlight
                      ? "border-primary/30 bg-gradient-to-br from-primary/10 via-card to-[#34E3A0]/10"
                      : "border-border bg-card"
                  }`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-lg shadow-primary/25">
                      <Icon size={20} />
                    </div>
                    <div>
                      <div className="font-terminal text-[10px] font-bold text-muted-foreground">0{i + 1}</div>
                      <h2 className="text-lg font-bold text-foreground">{s.label}</h2>
                    </div>
                  </div>
                  <p className="leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              );
            })}
          </div>

          {project.value && (
            <div className="mt-5 flex items-start gap-4 rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-6">
              <Lightbulb className="mt-0.5 shrink-0 text-primary" size={22} />
              <p className="text-base font-medium text-foreground sm:text-lg">
                <span className="font-bold text-primary">The takeaway: </span>
                {project.value}
              </p>
            </div>
          )}

          {project.images.gallery && project.images.gallery.length > 0 && (
            <div className="mt-20">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Inside the product</p>
              <h2 className="mb-8 text-3xl font-extrabold tracking-tight text-foreground">Product screenshots</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {project.images.gallery.map((src, idx) => (
                  <div key={src} className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-border bg-[#06070F] shadow-md transition-transform hover:-translate-y-1">
                    <Image src={src} alt={`${project.meta.title} screen ${idx + 1}`} fill className="object-contain p-1.5" sizes="(max-width: 640px) 50vw, 25vw" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection eyebrow="Build something like this" title={`Want a product like ${project.meta.title.split(/\s[—–-]\s/)[0]}?`} />

      {otherProjects.length > 0 && <RelatedProjects projects={otherProjects} title="More work like this" />}
    </main>
  );
}
