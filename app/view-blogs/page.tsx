"use client";
import { blogImage } from "@/lib/media";
import ListingPreview from "@/components/ListingPreview";
import FilteredListing from "@/components/FilteredListing";
import { newestArticles } from "@/lib/articles";
import Blog from "@/components/Blog";

const backendTags = new Set(["Node.js", "Redis", "Jwt", "Backend Development"]);
const taggedArticles = newestArticles.map((article) => {
  const tags = new Set<string>();
  if (article.arr.some((tag) => backendTags.has(tag))) tags.add("Backend");
  for (const tag of article.arr) {
    if (tag !== "Backend Development") tags.add(tag);
  }
  return { item: article, tags };
});
export default function ViewBlogs() {
  return (
    <FilteredListing
      title="Blog"
      description="I write about what I’m building, what I’m curious about, and life beyond the screen."
      items={taggedArticles}
    >
      {(results) => (
        <ListingPreview
          images={results.map((item) => blogImage(item.slug))}
          className="mt-6 sm:mt-8 flex flex-col gap-4 md:gap-6 w-full max-w-4xl mx-auto"
        >
          {results.map((article) => (
            <Blog key={article.slug} {...article} />
          ))}
        </ListingPreview>
      )}
    </FilteredListing>
  );
}
