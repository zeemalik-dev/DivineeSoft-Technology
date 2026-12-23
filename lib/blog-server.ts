// Server-side loading of WordPress blog posts.
// Fetching on the server (cached for an hour) avoids browser-side failures from
// ad-blockers or privacy extensions, and puts the posts in the initial HTML for SEO.
import { blogPosts as fallbackPosts } from "@/lib/data";
import { BLOG_API, mapFallbackPost, mapWpPost, type BlogPost } from "@/lib/blog";

export async function getLatestPosts(count: number): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${BLOG_API}?per_page=${count}&_embed`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`WordPress API returned status ${res.status}`);
    const data = await res.json();
    return data.map(mapWpPost);
  } catch (error) {
    console.error("Error fetching blogs from WordPress API, falling back to local data:", error);
    return fallbackPosts.slice(0, count).map(mapFallbackPost);
  }
}
