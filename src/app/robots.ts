import type { MetadataRoute } from "next";
import { SITE_URL } from "../utils/jobPath";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/verify/", "/delete/", "/wu-release/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
