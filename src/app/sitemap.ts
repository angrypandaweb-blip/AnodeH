import type { MetadataRoute } from "next";
import { listPublishedPosts } from "@/lib/blog";
import { SITE } from "@/lib/seo";

export const dynamic = "force-dynamic";

/** Public marketing/legal pages only — omit auth and app surfaces. */
const PUBLIC_PAGES: Array<{
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly";
  priority: number;
}> = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.5 },
  { path: "/terms", changeFrequency: "monthly", priority: 0.5 },
  { path: "/support", changeFrequency: "monthly", priority: 0.5 },
  { path: "/blog", changeFrequency: "daily", priority: 0.8 },
];

function absoluteUrl(path: string) {
  return path === "/" ? `${SITE}/` : `${SITE}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = PUBLIC_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  let posts: MetadataRoute.Sitemap = [];
  try {
    const published = await listPublishedPosts(365);
    posts = published.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.published_at ? new Date(post.published_at * 1000) : now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

    if (posts[0]?.lastModified) {
      const blogIndex = pages.find((entry) => entry.url === absoluteUrl("/blog"));
      if (blogIndex) blogIndex.lastModified = posts[0].lastModified;
    }
  } catch {
    posts = [];
  }

  return [...pages, ...posts];
}
