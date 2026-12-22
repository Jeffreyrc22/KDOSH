import { site } from "@/config/site";
import type { Metadata } from "next";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const base = new URL(
  process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"),
);
export function metadata(
  path: string,
  title: string,
  description: string,
  image = "/images/branding/belleza.webp",
): Metadata {
  const full = title + " | " + site.name;
  return {
    title: full,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      locale: "es_CO",
      siteName: site.name,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image],
    },
  };
}
export const organization = {
  "@type": "BeautySalon",
  name: site.name,
  url: base.href,
  email: site.email,
  telephone: site.phone,
  description: site.specialty,
  image: new URL("/images/branding/belleza.webp", base).href,
};
