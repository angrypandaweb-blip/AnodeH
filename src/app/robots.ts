import type { MetadataRoute } from "next";

/** anodeh.co.za is no longer a public index surface — company site is www.anodeh.com. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
