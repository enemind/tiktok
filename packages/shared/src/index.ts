export type MetricKind = "views" | "likes" | "comments" | "shares";

export interface VideoResearchRecord {
  videoId: string;
  creatorUsername: string;
  videoUrl: string;
  caption: string;
  collectedAt: string;
  metrics: Partial<Record<MetricKind, number>>;
}

export function parseCompactCount(input: string): number | null {
  const value = input.trim().replace(/,/g, "").toUpperCase();
  const match = value.match(/^(\d+(?:\.\d+)?)\s*([KMB])?$/);
  if (!match) return null;
  const multiplier = match[2] === "K" ? 1_000 : match[2] === "M" ? 1_000_000 : match[2] === "B" ? 1_000_000_000 : 1;
  return Math.round(Number(match[1]) * multiplier);
}

export function engagementRate(likes: number, comments: number, shares: number, views: number): number | null {
  if (views <= 0) return null;
  return ((likes + comments + shares) / views) * 100;
}
