import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, priority: 1 },
    { url: `${SITE_URL}/#courses`, lastModified: now, priority: 0.9 },
    { url: `${SITE_URL}/#results`, lastModified: now, priority: 0.8 },
    { url: `${SITE_URL}/#faculty`, lastModified: now, priority: 0.7 },
    { url: `${SITE_URL}/#contact`, lastModified: now, priority: 0.7 },
  ];
}
