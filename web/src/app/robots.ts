import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/** Only a production build on the real domain invites crawlers; previews and tunnels stay out of search. */
function indexingAllowed(): boolean {
  return process.env.NODE_ENV === "production" && process.env.NBN_INDEXING !== "off";
}

export default function robots(): MetadataRoute.Robots {
  if (!indexingAllowed()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/correspondent", "/login", "/signup", "/offline.html"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
