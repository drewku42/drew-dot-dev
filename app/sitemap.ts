import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  if (posts.length > 0) {
    entries.push({
      url: `${site.url}/writing/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
    for (const post of posts) {
      entries.push({
        url: `${site.url}/writing/${post.slug}/`,
        lastModified: new Date(`${post.date}T12:00:00Z`),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
