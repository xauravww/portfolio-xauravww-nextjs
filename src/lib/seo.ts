import type { Metadata } from "next";

export const SITE_URL = "https://bysaurav.com";
export const SITE_NAME = "Saurav Maheshwari";
export const SITE_TITLE = "Saurav Maheshwari - Full-Stack Developer";
export const SITE_DESCRIPTION =
  "Portfolio of Saurav Maheshwari, a full-stack developer building AI agents, automations, and production-grade web applications with React, Node.js, TypeScript, and MongoDB.";
export const SITE_SHORT_DESCRIPTION =
  "Full-stack developer building AI agents, automations, and production-grade web apps.";

export const OG_IMAGE = {
  url: "/images/og-cover-v2.png",
  width: 1200,
  height: 630,
  alt: "Saurav Maheshwari - Full-Stack Developer",
};

export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/xauravww" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/itsmesaurav" },
  { label: "X", href: "https://x.com/xauravww" },
  { label: "Blog", href: "https://xauravww.hashnode.dev" },
] as const;

export const CONTACT_EMAIL = "sauravmaheshwari8@gmail.com";

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
