import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import type { BlogPost } from "@/lib/blog";

// Tag colours, matching blogs.divineesoft.com: same tag name always gets the same colour
const TAG_STYLES = [
  "border-pink-500/30 bg-pink-500/10 text-pink-600 dark:text-pink-300",
  "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-300",
  "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
  "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-300",
];

function tagStyle(tag: string) {
  let h = 0;
  for (const c of tag) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TAG_STYLES[h % TAG_STYLES.length];
}

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_0_1px_rgba(9,75,240,0.35),0_20px_50px_-12px_rgba(9,75,240,0.35)]">
      {/* Gradient top bar, revealed on hover */}
      <span className="absolute inset-x-0 top-0 z-20 h-1 origin-left scale-x-0 bg-gradient-to-r from-fuchsia-500 via-violet-500 to-primary transition-transform duration-500 group-hover:scale-x-100" />

      <a href={post.link} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <PlaceholderImage
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            containerClassName="absolute inset-0"
          />
          {post.readMinutes && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md">
              <Clock size={13} />
              {post.readMinutes} min
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          {post.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tagStyle(t)}`}>
                  {t}
                </span>
              ))}
            </div>
          )}

          <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
            {post.title}
          </h3>
          <p className="mb-6 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
            <span className="inline-flex items-center gap-2 text-muted-foreground">
              <CalendarDays size={15} />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
              Read article
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </a>
    </article>
  );
}
