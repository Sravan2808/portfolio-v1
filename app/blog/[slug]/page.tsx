import { siteUrl } from "@/lib/site";
import { blogImage } from "@/lib/media";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { articles } from "@/lib/articles";
import * as nodemailer from "../nodemailer";
import * as redis from "../jwt-logout-redis";
import * as embeddings from "../embeddings-part-1";
import * as embeddingsPart2 from "../embeddings-part-2";
import Contents from "./Contents";
import styles from "./article.module.css";

const posts = {
  nodemailer,
  "jwt-logout-redis": redis,
  "embeddings-part-1": embeddings,
  "embeddings-part-2": embeddingsPart2,
};
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug) ?? notFound();
}

const author = { name: "Sravan Surya", url: siteUrl };

function articleDetails({ slug, publishedDate }: (typeof articles)[number]) {
  const url = `${author.url}/blog/${slug}`;
  return {
    url,
    images: [new URL(blogImage(slug), siteUrl).href],
    datePublished: new Date(`${publishedDate} UTC`).toISOString().slice(0, 10),
  };
}

export async function generateMetadata({ params }: Props) {
  const article = findArticle((await params).slug);
  const { title, description, arr } = article;
  const { url, images, datePublished } = articleDetails(article);
  return {
    title,
    description,
    keywords: [...arr],
    alternates: { canonical: url },
    authors: [author],
    openGraph: {
      type: "article",
      url,
      title,
      description,
      images,
      siteName: "Sravan Surya",
      publishedTime: datePublished,
      authors: [author.url],
      tags: [...arr],
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Article({ params }: Props) {
  const article = findArticle((await params).slug);
  const { slug, title, description, publishedDate, minutes } = article;
  const { intro, sections } = posts[slug];
  const { url, images, datePublished } = articleDetails(article);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    image: images,
    datePublished,
    author: { "@type": "Person", ...author },
    keywords: article.arr.join(", "),
    inLanguage: "en",
  };
  const isEmbeddingCover = slug.startsWith("embeddings-part-");
  const index = articles.indexOf(article);
  const previous = articles[index - 1],
    next = articles[index + 1];
  return (
    <main className="px-5 pt-8 pb-28 sm:px-8 sm:pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Link
        href="/view-blogs"
        className="inline-flex items-center gap-2 text-stone-400 hover:text-white"
      >
        <ArrowLeft size={16} />
        All blogs
      </Link>
      <header className="my-7">
        {isEmbeddingCover ? (
          <picture>
            <source
              media="(max-width: 540px)"
              srcSet={blogImage(slug, "mobile.png")}
            />
            <Image
              src={blogImage(slug)}
              alt=""
              width={1600}
              height={900}
              className="h-auto w-full"
              loading="eager"
              unoptimized
            />
          </picture>
        ) : (
          <div className="relative rounded-xl border border-gray-600 p-1">
            <Image
              src={blogImage(slug)}
              alt=""
              width={1024}
              height={683}
              className="w-full rounded-lg"
              preload
              unoptimized
            />
            <span className="absolute bottom-3 left-3 rounded-md border border-white/20 bg-foreground/90 px-3 py-1 text-sm font-bold tracking-wide text-[#d1ccc2]">
              @SS28
            </span>
          </div>
        )}
        <h1 className="mt-7 text-3xl sm:text-4xl font-bold leading-tight text-gray-100">
          {title}
        </h1>
        <p className="mt-3 text-lg text-stone-300">{description}</p>
        <div className="mt-4 flex items-center gap-2 text-sm text-stone-400">
          <Calendar size={15} />
          {publishedDate}
          <Clock className="ml-3" size={15} />
          {minutes} min read
        </div>
      </header>
      <div className="relative border-t border-stone-800">
        <Contents
          items={[
            { id: "introduction", title: "Introduction" },
            ...sections.map(({ id, title }) => ({ id, title })),
          ]}
        />
        <article id="introduction" className={styles.body}>
          {intro}
          {sections.map(({ id, title, body }) => (
            <section key={id}>
              <h2 id={id}>{title}</h2>
              {body}
            </section>
          ))}
        </article>
      </div>
      <nav
        aria-label="Adjacent articles"
        className="mt-12 border-t border-stone-700 pt-6"
      >
        {previous && (
          <Link
            rel="prev"
            href={`/blog/${previous.slug}`}
            className="block mb-5 hover:underline"
          >
            <span className="mb-1 flex items-center gap-2 text-sm text-stone-400">
              <ArrowLeft size={16} />
              Previous article
            </span>
            {previous.title}
          </Link>
        )}
        {next && (
          <Link
            rel="next"
            href={`/blog/${next.slug}`}
            className="block text-right hover:underline"
          >
            <span className="mb-1 flex items-center justify-end gap-2 text-sm text-stone-400">
              Next article
              <ArrowRight size={16} />
            </span>
            {next.title}
          </Link>
        )}
      </nav>
    </main>
  );
}
