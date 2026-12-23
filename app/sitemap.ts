import { MetadataRoute } from "next";
import { SITE } from "@/lib/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE, changeFrequency: "monthly", priority: 1 }];
}
