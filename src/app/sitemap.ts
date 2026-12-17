import type { MetadataRoute } from "next";

/** No public URLs — anodeh.co.za redirects to www.anodeh.com. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
