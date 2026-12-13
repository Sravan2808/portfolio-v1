import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sravansurya.in";

  const paths = [
    "/",
    "/AboutMe",
    "/Projects",
    "/Skills",
    "/SocailMedia",
    "/view-blogs",
    "/ViewProject",
  ];

  const pages: MetadataRoute.Sitemap = paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...articles.map(({ slug }) => ({
      url: `${baseUrl}/blog/${slug}`,
      images: [`${baseUrl}/blog/${slug}/0.png`],
    })),
  ];
}
