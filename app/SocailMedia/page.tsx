import { LinkPreview } from "@/components/ui/link-preview";
import { socialLinks } from "@/components/Data";
import { Suspense } from "react";
import { GitHubContributions, GitHubContributionsFallback } from "@/components/github-contributions";
import { getCachedContributions } from "@/lib/get-cached-contributions";

export const metadata = { title: "Social Media" };

export default function SocialMedia() {
  return (
    <>
      <section>
        <h3>
          Here are my{" "}
          <span className="font-bold text-primary-foreground">Social Media</span>{" "}
          profiles
        </h3>
        <div className="actions mt-[11px]">
          {socialLinks.map(({ name, url, icon }) => (
            <LinkPreview key={url} url={url} className="gap-2">{icon}{name}</LinkPreview>
          ))}
        </div>
      </section>
      <section>
        <h2 className="section-label mb-[11px]">GitHub contributions</h2>
        <Suspense fallback={<GitHubContributionsFallback />}>
          <GitHubContributions
            className="activity"
            contributions={getCachedContributions("Sravan2808")}
            githubProfileUrl="https://github.com/Sravan2808"
          />
        </Suspense>
      </section>
    </>
  );
}
