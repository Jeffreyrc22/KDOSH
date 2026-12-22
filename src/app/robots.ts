import { base } from "@/lib/seo";
export default function robots() {
  return {
    rules:
      process.env.VERCEL_ENV === "preview"
        ? { userAgent: "*", disallow: "/" }
        : { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", base).href,
  };
}
