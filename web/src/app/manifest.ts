import type { MetadataRoute } from "next";
import { BRAND_COLORS } from "@/components/og/BrandMark";
import { SITE_NAME, SITE_NAME_HINDI } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${SITE_NAME} | ${SITE_NAME_HINDI}`,
    short_name: "NBN",
    description: "Verified North Bihar news, jobs, services and culture — Mithila, Tirhut, Kosi, Seemanchal.",
    lang: "hi",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: BRAND_COLORS.cream,
    theme_color: BRAND_COLORS.sindoor,
    categories: ["news", "lifestyle", "business"],
    icons: [
      { src: "/icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "News · समाचार", url: "/news" },
      { name: "Jobs · नौकरी", url: "/jobs" },
      { name: "Services · सेवाएं", url: "/services" },
    ],
  };
}
