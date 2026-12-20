import { siteUrl } from "@/lib/site";
import { blogImage } from "@/lib/media";
import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/view-blogs", "/view-projects", "/learning"];

  const pages: MetadataRoute.Sitemap = paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...articles.map(({ slug }) => ({
      url: `${siteUrl}/blog/${slug}`,
      images: [new URL(blogImage(slug), siteUrl).href],
    })),
  ];
}
