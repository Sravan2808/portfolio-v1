"use client";

import React from "react";
import Image from "next/image";
import { FaChevronLeft } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { articles } from "@/lib/articles";
import Blog from "@/components/Blog";
import BlurFadeIn from "@/components/BlurFadeIn";

const ViewBlogs = () => {
  const router = useRouter();
  return (
    <BlurFadeIn
      className="px-4 sm:px-6 md:px-8 w-full max-w-5xl mx-auto pb-5"
      inView={false}
    >
      <div className="mt-8 md:mt-14 flex flex-row items-center justify-start gap-3 md:gap-5 font-bold text-lg sm:text-xl md:text-2xl">
        <Button
          aria-label="Back to home"
          onClick={() => router.push("/")}
          variant={"ghost"}
          className={"cursor-pointer"}
        >
          <FaChevronLeft />
        </Button>
        <h1>Blogs</h1>
      </div>

      <div className="mx-auto mt-6 md:mt-8 border border-gray-600 rounded-xl p-1 w-full max-w-4xl">
        <div className="w-full h-full overflow-hidden rounded-lg border border-stone-700 bg-stone-900 shadow-xl">
          <Image
            className="w-full h-auto object-cover"
            src="/images/Blogs.gif"
            alt="Blog Preview"
            width={1920}
            height={1080}
            unoptimized
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 md:gap-6 w-full max-w-4xl mx-auto">
        {articles.map((article) => (
          <Blog key={article.slug} {...article} />
        ))}
      </div>
    </BlurFadeIn>
  );
};

export default ViewBlogs;
