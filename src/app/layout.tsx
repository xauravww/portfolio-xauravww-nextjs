import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  title: "Saurav Maheshwari - Full-Stack Developer",
  description:
    "Portfolio of Saurav Maheshwari, a full-stack developer building AI agents, automations, and production-grade web applications with React, Node.js, TypeScript, and MongoDB.",
  keywords: [
    "Saurav Maheshwari",
    "Full-Stack Developer",
    "AI agents",
    "automation",
    "React",
    "Node.js",
    "TypeScript",
    "MongoDB",
  ],
  openGraph: {
    title: "Saurav Maheshwari - Full-Stack Developer",
    description: "Full-stack developer building AI agents, automations, and production-grade web apps.",
    type: "website",
    url: "/",
    siteName: "Saurav Maheshwari",
    images: [{ url: "/images/author.jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saurav Maheshwari - Full-Stack Developer",
    description: "Full-stack developer building AI agents, automations, and production-grade web apps.",
    images: ["/images/author.jpeg"],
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
        className={`${inter.variable} ${playfair.variable} ${sourceSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
