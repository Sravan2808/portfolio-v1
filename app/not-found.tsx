import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { imageUrl } from "@/lib/media";
import ThemeToggle from "@/components/ThemeToggle";
import { navigationButton } from "@/components/navigationButton";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "404 – Page not found",
  alternates: { canonical: null },
  robots: { index: false },
};

export default function NotFoundPage() {
  return (
    <main className="portfolio page-frame">
      <div className="grid-row flex items-center justify-between">
        <span className="ms-10 text-lg font-bold tracking-tight min-[900px]:ms-0">Sravan Surya</span>
        <ThemeToggle />
      </div>
      <div className="grid-row">
        <div className="aspect-video overflow-hidden rounded-lg border border-(--edge) shadow-xl">
          <Image
            className="h-full w-full object-cover"
            src={imageUrl("/images/404.jpeg")}
            alt="404 Not Found"
            width={1920}
            height={1080}
            unoptimized
          />
        </div>
      </div>
      <section className="grid-row flex flex-col items-center text-center">
        <h1 className="mt-3 text-4xl font-extrabold tracking-wider sm:text-5xl md:text-7xl">404</h1>
        <p className="mt-2 max-w-md text-sm text-(--profile-muted) sm:text-base md:text-lg">
          Oops! The page you are looking for does not exist or has been moved
          to another universe.
        </p>
        <Link href="/" className={cn(navigationButton.frame,
          "mt-6 mb-16 h-11 md:h-12 motion-safe:transition-transform motion-safe:duration-200 motion-safe:active:scale-[.94]")}>
          <span className={cn(navigationButton.face, "group-active:bg-current")}>
            <span className={cn(navigationButton.content,
              "flex items-center gap-2 px-4 text-sm font-semibold group-active:text-black daylight:group-active:text-white")}>
              <ArrowLeft size={18} aria-hidden /> Return Home
            </span>
          </span>
        </Link>
      </section>
    </main>
  );
}
