import { imageUrl } from "@/lib/media";
const title = "Blog | Sravan Surya";
const description =
  "Explore Sravan Surya’s articles on AI, embeddings, semantic search, Node.js, Redis and backend development.";
const url = "/view-blogs";
const images = [imageUrl("/images/og-image.png")];

export const metadata = {
  title: "Blog",
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, url, images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
