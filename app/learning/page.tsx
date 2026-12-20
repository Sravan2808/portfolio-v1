import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import LearningPrinter from "@/components/LearningPrinter";
import { readJournal } from "@/lib/learning";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "What I’m learning",
  description: "Daily notes and images from Sravan Surya’s learning journal.",
  alternates: { canonical: "/learning" },
};

export default async function LearningPage({ searchParams }: {
  searchParams: Promise<{ date?: string }>;
}) {
  const { date } = await searchParams;
  const entries = await readJournal();
  const index = Math.max(0, entries?.findIndex(entry => entry.date === date) ?? 0);

  return (
    <main className="portfolio page-frame learning-page">
      <header className="grid-row flex items-center justify-between">
        <Link href="/" className="page-back text-sm">
          <ChevronLeft size={16} /> Home
        </Link>
        <ThemeToggle />
      </header>
      <section className="grid-row">
        <h1 className="text-center text-3xl font-bold tracking-tight">What I’m learning</h1>
        <LearningPrinter entries={entries} initialIndex={index} />
      </section>
    </main>
  );
}
