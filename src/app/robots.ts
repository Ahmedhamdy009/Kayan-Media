import type { MetadataRoute } from "next";
import { KAYAN_BRAND } from "@/data/kayan-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/?porto_builder=*"],
    },
    sitemap: `${KAYAN_BRAND.domain}/sitemap.xml`,
  };
}
