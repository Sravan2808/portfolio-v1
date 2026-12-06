import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { GlobalSounds } from "@/components/GlobalSounds";
import AlternatingPet from "@/components/AlternatingPet";
import ScrollToTop from "@/components/ScrollToTop";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://sravansurya.in"),
  title: {
    default: "Sravan Surya (SravanSurya) | Portfolio",
    template: "%s | Sravan Surya",
  },
  description:
    "Sravan Surya's portfolio. Design. Develop. Deploy. A showcase of my work, skills, and passion for technology.",
  applicationName: "Sravan Surya",
  authors: [{ name: "Sravan Surya", url: "https://sravansurya.in" }],
  creator: "Sravan Surya",
  keywords: ["Sravan Surya", "SravanSurya", "sravansurya", "Sravan Surya portfolio"],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    google: "google91b5da405e92df6e.html",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Sravan Surya",
    title: "Sravan Surya | Portfolio",
    description:
      "Design. Develop. Deploy. A showcase of my work, skills, and passion for technology.",
    url: "/",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sravan Surya | Portfolio",
    description:
      "Design. Develop. Deploy. A showcase of my work, skills, and passion for technology.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${myFont.className} bg-foreground selection:bg-[#D4D4C8] selection:text-black text-[#EBEBEB] max-w-3xl min-h-dvh mx-auto overflow-x-hidden`}
      >
        <GlobalSounds />
        <TooltipProvider>
          {children}
          <AlternatingPet />
          <ScrollToTop />
        </TooltipProvider>
      </body>
    </html>
  );
}
