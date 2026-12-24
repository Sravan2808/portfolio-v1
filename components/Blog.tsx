import { Calendar } from "lucide-react";
import Link from "next/link";
import ArrowIcon from "./ArrowIcon";

interface BlogProps {
  arr: readonly string[];
  title: string;
  publishedDate: string;
  slug: string;
  heading?: "h2" | "h3";
}

const Blog = ({ arr, title, publishedDate, slug, heading: Heading = "h2" }: BlogProps) => {
  return (
    <Link
      data-type="blog"
      href={`/blog/${slug}`}
      className="group w-full flex flex-col cursor-pointer h-fit relative items-start justify-between rounded-xl sm:rounded-lg p-4 sm:p-5 border border-gray-800 hover:bg-stone-900 transition-all"
    >
      <div className="flex justify-between w-full items-start gap-4">
        <Heading className="font-bold text-base sm:text-lg lg:text-xl leading-snug text-gray-100 group-hover:text-white transition-colors">
          {title}
        </Heading>
        <ArrowIcon
          className="group-hover:rotate-33 transition-transform duration-200 mt-1 shrink-0"
          rotate={-33}
        />
      </div>

      <p className="flex w-full items-center text-xs sm:text-sm text-gray-500 mt-2 sm:mt-3">
        <Calendar className="mr-1.5 sm:mr-2" size={14} />
        Published on {publishedDate}
      </p>

      <div className="flex items-start justify-start flex-wrap gap-2 mt-3 sm:mt-4 w-full">
        {arr.map((item, index) => (
          <span
            key={index}
            className="text-(--light-gray) px-2.5 py-1 border text-xs sm:text-sm rounded-md border-gray-300/20 whitespace-nowrap hover:bg-gray-800 transition-colors"
          >
            {item}
          </span>
        ))}
      </div>
    </Link>
  );
};

export default Blog;
