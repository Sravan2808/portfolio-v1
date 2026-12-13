import { siteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/view-blogs", "/view-projects"];

  const pages: MetadataRoute.Sitemap = paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...articles.map(({ slug }) => ({
      url: `${siteUrl}/blog/${slug}`,
      images: [`${siteUrl}/blog/${slug}/0.png`],
    })),
  ];
}
