"use client";
import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import Blog from "@/components/Blog";
import { newestArticles } from "@/lib/articles";

import BlurFadeIn from "@/components/BlurFadeIn";

const latestArticles = newestArticles.slice(0, 2);

const Blogs = () => {
  return (
    <section className="home-section">
      <BlurFadeIn>
        <h2 className="mb-4 text-2xl font-bold">Blogs</h2>
        {latestArticles.map((article) => (
          <div key={article.slug} className="grid-row">
            <Blog {...article} heading="h3" />
          </div>
        ))}
        <div className="grid-row view-all-row">
          <div className="view-all-frame">
            <Link href="/view-blogs" className="view-all">
              View All <ArrowIcon rotate={-33} color="currentColor" />
            </Link>
          </div>
        </div>
      </BlurFadeIn>
    </section>
  );
};

export default Blogs;
