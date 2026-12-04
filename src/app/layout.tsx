import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Omoba Naomi Chinemerem | Full-Stack Software Engineer",
  description:
    "Explore the portfolio of Omoba Naomi Chinemerem, a Full-Stack Software Engineer building web applications across frontend and backend technologies.",
  keywords: [
    "Omoba Naomi Chinemerem",
    "Full-Stack Software Engineer",
    "React",
    "Next.js",
    "Node.js",
    "Portfolio",
    "Nigeria",
  ],
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  openGraph: {
    title: "Omoba Naomi Chinemerem | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer building web applications across frontend and backend technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omoba Naomi Chinemerem | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer building web applications across frontend and backend technologies.",
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} scroll-smooth`}>
      <body className="min-h-screen bg-ink text-cream antialiased">{children}</body>
    </html>
  );
}