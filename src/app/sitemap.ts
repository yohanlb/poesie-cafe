import type { MetadataRoute } from "next";
import { pageUrls } from "@lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return pageUrls.map((url) => ({ url }));
}
