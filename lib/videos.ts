import { videos, type Video } from "@/data/videos";

export type { Video };

function assertUniqueSlugs(list: Video[]) {
  const seen = new Set<string>();
  for (const v of list) {
    if (seen.has(v.slug)) {
      throw new Error(`Duplicate video slug in data/videos.ts: "${v.slug}"`);
    }
    seen.add(v.slug);
  }
}

assertUniqueSlugs(videos);

/** All videos, newest first. */
export function getAllVideos(): Video[] {
  return [...videos].sort((a, b) => b.date.localeCompare(a.date));
}

export function getVideoBySlug(slug: string): Video | undefined {
  return videos.find((v) => v.slug === slug);
}

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

export function getAllTags(): string[] {
  return uniqueSorted(videos.flatMap((v) => v.tags));
}

export function getAllTools(): string[] {
  return uniqueSorted(videos.flatMap((v) => v.tools));
}

/** Formats "2026-01-31" as "January 31, 2026" without timezone drift. */
export function formatDate(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Converts "1:24" / "1:02:10" to an ISO 8601 duration ("PT1M24S") for <time> / metadata. */
export function toIsoDuration(duration: string): string | undefined {
  const parts = duration.split(":").map(Number);
  if (parts.length < 2 || parts.length > 3 || parts.some(Number.isNaN)) return undefined;
  const [h, m, s] = parts.length === 3 ? parts : [0, ...parts];
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${s}S`;
}
