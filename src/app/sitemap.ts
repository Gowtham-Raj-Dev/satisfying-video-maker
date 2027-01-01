import type { MetadataRoute } from "next";
import { GAMES_REGISTRY } from "@/lib/games";
import { SITE } from "@/lib/site";
import { TOPICS } from "@/lib/topics";

export const dynamic = "force-static";

/** Change this when the pages really change. */
const UPDATED = "2027-01-01";

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string, priority: number) => ({ url: `${SITE.url}${path}`, lastModified: UPDATED, changeFrequency: "weekly" as const, priority });
  return [
    at("/", 1),
    ...TOPICS.map((t) => at(`/${t.slug}/`, 0.9)),
    at("/games/", 0.9), at("/studio/", 0.9), at("/explore/", 0.8),
    ...GAMES_REGISTRY.map((g) => at(`/game/${g.id}/`, 0.8)),
    at("/about/", 0.4), at("/contact/", 0.3), at("/privacy/", 0.2), at("/terms/", 0.2),
  ];
}
