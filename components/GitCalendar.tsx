import { Suspense } from "react";
import {
  GitHubContributions,
  GitHubContributionsFallback,
} from "@/components/github-contributions";
import { getCachedContributions } from "@/lib/get-cached-contributions";

export default function GitCalendar() {
  return (
    <section>
      <h2 className="section-label mb-[11px]">GitHub contributions</h2>
      <div className="activity rounded-[14px] px-2 py-2">
        <Suspense fallback={<GitHubContributionsFallback />}>
          <GitHubContributions
            contributions={getCachedContributions("Sravan2808")}
            githubProfileUrl="https://github.com/Sravan2808"
          />
        </Suspense>
      </div>
    </section>
  );
}
