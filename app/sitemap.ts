import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sravansurya.in";

  const paths = [
    "/",
    "/AboutMe",
    "/Blogs",
    "/Projects",
    "/Skills",
    "/SocailMedia",
    "/view-blogs",
    "/ViewProject",
  ];

  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}