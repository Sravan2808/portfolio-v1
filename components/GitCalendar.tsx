"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";

const theme = {
  light: ["#eff2f6", "#d2e4f7", "#a2c6ea", "#669bce", "#32659b"],
  dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
};

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then(module => module.GitHubCalendar),
  { ssr: false },
);

export default function GitCalendar() {
  const { resolvedTheme } = useTheme();
  return (
    <section>
      <h2 className="section-label mb-[11px]">GitHub contributions</h2>
      <a href="https://github.com/Sravan2808" className="activity block rounded-[14px] px-4 py-[14px]" aria-label="View Sravan’s GitHub activity">
        <GitHubCalendar
          username="sravan2808"
          theme={theme}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          blockSize={12}
          blockMargin={4}
          blockRadius={2}
          fontSize={12}
          showMonthLabels
          showColorLegend
          showTotalCount
        />
      </a>
    </section>
  );
}
