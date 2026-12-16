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
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) {
      throw new Error(`GitHub contributions request failed (${res.status})`)
    }
    const data = (await res.json()) as GitHubContributionsResponse
    return data.contributions ?? []
  },
  ["github-contributions"],
  { revalidate: 86400 } // Cache for 1 day (86400 seconds)
)

export async function getCachedContributions(username: string): Promise<Activity[]> {
  try {
    return await fetchCachedContributions(username)
  } catch (error) {
    console.warn("[GitHub contributions]", error)
    return []
  }
}
