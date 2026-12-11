import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === "production";
  return isProduction
    ? {
        rules: [{ userAgent: "*", allow: "/" }],
        sitemap: `${site.conference.url}/sitemap.xml`,
        host: site.conference.url,
      }
    : {
        rules: [{ userAgent: "*", disallow: "/" }],
      };
}
