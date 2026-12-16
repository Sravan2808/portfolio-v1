import PortfolioIntro from "./PortfolioIntro";
import { imageUrl } from "@/lib/media";
import { siteUrl } from "@/lib/site";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./home.css";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { GlobalSounds } from "@/components/GlobalSounds";
import AlternatingPet from "@/components/AlternatingPet";
import ScrollToTop from "@/components/ScrollToTop";
import BottomBlur from "@/components/BottomBlur";

const myFont = localFont({
  src: [
    {
      path: "../public/fonts/Instagram Sans.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Instagram Sans Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Instagram Sans Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
});

const portfolioTitle = "Sravan Surya";
const portfolioDescription =
  "I’m Sravan Surya, a full-stack developer building web apps and exploring AI. I share my projects and write about what I learn along the way.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: portfolioTitle,
    template: "%s | Sravan Surya",
  },
  description: portfolioDescription,
  applicationName: "Sravan Surya",
  authors: [{ name: "Sravan Surya", url: siteUrl }],
  creator: "Sravan Surya",
  keywords: ["Sravan Surya", "SravanSurya", "sravansurya", "Sravan Surya portfolio"],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Sravan Surya",
    title: portfolioTitle,
    description: portfolioDescription,
    url: "/",
    images: [{ url: imageUrl("/images/og-image.png"), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: portfolioDescription,
    images: [imageUrl("/images/og-image.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${myFont.className} bg-foreground selection:bg-[#D4D4C8] selection:text-black daylight:selection:bg-[#d2e4f7] daylight:selection:text-[#101735] text-[#EBEBEB] max-w-3xl min-h-dvh mx-auto overflow-x-hidden`}
      >
        <PortfolioIntro />
        <GlobalSounds />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
          enableColorScheme={false}
          storageKey="portfolio:theme"
        >
          <TooltipProvider>
            {children}
            <BottomBlur />
            <AlternatingPet />
            <ScrollToTop />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
