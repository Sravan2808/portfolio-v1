import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/components/Data";

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return { title: "404 – Page not found", alternates: { canonical: null } };
  }

  return {
    title: project.title,
    description: `Explore the details of my project ${slug}. Discover its features, technologies used, and more insights about this project.`,
  };
}

export default async function Layout({ children, params }: Props) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  return <>{children}</>;
}
