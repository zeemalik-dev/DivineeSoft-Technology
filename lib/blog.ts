// Shared helpers for posts from the WordPress blog (blogs.divineesoft.com)

export const BLOG_API = "https://blogs.divineesoft.com/wp-json/wp/v2/posts";
export const BLOG_URL = "https://blogs.divineesoft.com";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  link: string;
  tags: string[];
  readMinutes: number | null;
}

export function stripHtml(html: string) {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8211;/g, "–")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8230;/g, "...")
    .replace(/\[&hellip;\]|&hellip;/g, "...")
    .trim();
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

type WpTerm = { name?: string; taxonomy?: string };
type WpPost = {
  id: number;
  date: string;
  link: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: {
    "wp:featuredmedia"?: { source_url?: string }[];
    "wp:term"?: WpTerm[][];
  };
};

/** Map a WordPress REST post (fetched with _embed) to a BlogPost. */
export function mapWpPost(post: WpPost): BlogPost {
  const terms = (post._embedded?.["wp:term"] ?? []).flat();
  const tags = Array.from(
    new Set(terms.map((t) => t?.name).filter((n): n is string => !!n && n !== "Uncategorized"))
  ).slice(0, 2);

  const words = stripHtml(post.content?.rendered ?? "").split(/\s+/).filter(Boolean).length;

  return {
    id: String(post.id),
    title: stripHtml(post.title?.rendered ?? ""),
    excerpt: stripHtml(post.excerpt?.rendered ?? ""),
    date: formatDate(post.date),
    image: post._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "/blog-placeholder.png",
    link: post.link,
    tags,
    readMinutes: words > 0 ? Math.max(1, Math.round(words / 200)) : null,
  };
}

/** Local fallback posts (lib/data blogPosts) mapped to BlogPost. */
export function mapFallbackPost(post: {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category?: string;
  url?: string;
}): BlogPost {
  return {
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    image: post.image,
    link: post.url || BLOG_URL,
    tags: post.category ? [post.category] : [],
    readMinutes: null,
  };
}
