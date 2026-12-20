import type { Metadata } from "next";
import { projects } from "@/components/Data";

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project?.title ?? "Project not found",
    description: `Explore the details of my project ${slug}. Discover its features, technologies used, and more insights about this project.`,
  };
}

export default function Layout({ children }: Props) {
  return <>{children}</>;
}
