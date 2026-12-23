import { unstable_cache } from "next/cache"

import type { Activity } from "@/components/contribution-graph"

type GitHubContributionsResponse = {
  contributions: Activity[]
}

const fetchCachedContributions = unstable_cache(
  async (username: string) => {
    const apiUrl = (
      process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL ??
      "https://github-contributions-api.jogruber.de/v4"
    ).replace(/\/+$/, "")
    const res = await fetch(`${apiUrl}/${encodeURIComponent(username)}?y=last`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) {
      throw new Error(`GitHub contributions request failed (${res.status})`)
    }
    const data = (await res.json()) as GitHubContributionsResponse
    // Reject bad responses before they can replace a working calendar in the cache.
    if (!Array.isArray(data?.contributions) || !data.contributions.length ||
        !data.contributions.every(day =>
          typeof day?.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
          Number.isFinite(Date.parse(day.date)) &&
          Number.isInteger(day.count) && day.count >= 0 &&
          Number.isInteger(day.level) && day.level >= 0 && day.level <= 4
        )) {
      throw new Error("Missing or invalid GitHub contributions")
    }
    return data.contributions
  },
  ["github-contributions-v2"],
  { revalidate: 3600 }
)

export async function getCachedContributions(username: string): Promise<Activity[]> {
  try {
    return await fetchCachedContributions(username)
  } catch (error) {
    console.warn("[GitHub contributions]", error)
    return []
  }
}
