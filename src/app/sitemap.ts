import type { MetadataRoute } from "next";
import { youthWings } from "./youth/wings";
import { siteUrl } from "./site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/community",
    "/donors",
    ...youthWings.map((wing) => `/youth/${wing.slug}`),
  ];

  return pages.map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
