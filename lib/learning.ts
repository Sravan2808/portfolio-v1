import { Redis } from "@upstash/redis";

export type LearningEntry = {
  date: string;
  topic: string;
  note: string;
  imageUrl?: string;
  imageAlt?: string;
};

export const journalKey = "portfolio:learning:v1";

export function journalDatabase() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new Error("Missing journal storage configuration");
  return new Redis({ url, token, cache: "no-store" });
}

export async function readJournal() {
  try {
    const rows = await journalDatabase().hgetall<Record<string, LearningEntry>>(journalKey);
    return Object.values(rows ?? {}).sort((a, b) => b.date.localeCompare(a.date));
  } catch {
    return null;
  }
}
