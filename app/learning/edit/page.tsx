import Link from "next/link";
import { readJournal } from "@/lib/learning";
import Editor from "./Editor";

export const dynamic = "force-dynamic";
export const metadata = { title: "Journal editor", robots: { index: false, follow: false } };

export default async function EditJournal({ searchParams }: {
  searchParams: Promise<{ date?: string; deleted?: string }>;
}) {
  const { date, deleted } = await searchParams;
  const entries = await readJournal();
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
  const selected = date && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date))
    && new Date(date).toISOString().slice(0, 10) === date ? date : today;
  return (
    <main className="portfolio page-frame">
      <header className="grid-row"><Link href="/learning" className="page-back">← Back to journal</Link></header>
      <section className="grid-row">
        <div className="mx-auto max-w-md pb-24">
          <h1 className="mb-5 text-3xl font-bold">Journal editor</h1>
          {entries === null ? <p>Couldn’t load the journal. Check the Redis connection before editing.</p>
            : <Editor key={selected + deleted} entries={entries} initialDate={selected}
                deleted={deleted === "1" && date === selected} />}
        </div>
      </section>
    </main>
  );
}
