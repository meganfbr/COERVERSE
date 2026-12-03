export type AwardHighlight = {
  id: string;
  year: number;
  event: string;
  award: string;
  detail: string;
  kind: "DAESANG" | "MUSIC SHOW";
  source: string;
};

// Curated, sourced highlights; this is NOT a comprehensive trophy count.
export const awardHighlights: AwardHighlight[] = [
  {
    id: "mma-2026",
    year: 2026,
    event: "MELON MUSIC AWARDS",
    award: "RECORD OF THE YEAR",
    detail: "MMA 2026 / DAESANG",
    kind: "DAESANG",
    source: "https://www.idntimes.com/korea/kpop/daftar-pemenang-mma-2026-day-2-00-sd4vv-gxhrt3",
  },
  {
    id: "mama-2026",
    year: 2026,
    event: "MAMA AWARDS",
    award: "SONG OF THE YEAR",
    detail: "REDRED / MAMA 2026 / DAESANG",
    kind: "DAESANG",
    source: "https://www.antaranews.com/berita/5870119/cortis-raih-penghargaan-lagu-terbaik-tahun-ini-mama-awards-2026",
  },
];

export const musicShowWins = {
  count: 12,
  song: "REDRED",
  source: "https://kpopping.com/profiles/group/CORTIS",
};

export type Platform = "Spotify" | "Melon" | "YouTube";
export type Metric = {
  id: string;
  platform: Platform;
  label: string;
  value: number | null;
  unit: string;
  asOf: string | null;
  source: string | null;
};

// Values MUST be verified before being entered; null means "not available".
// Do not copy values from another date without updating asOf and source.
export const musicMetrics: Metric[] = [
  { id: "spotify-listeners", platform: "Spotify", label: "Monthly listeners", value: null, unit: "listeners", asOf: null, source: null },
  { id: "melon-rank", platform: "Melon", label: "Chart rank (specify chart)", value: null, unit: "rank", asOf: null, source: null },
  { id: "youtube-subs", platform: "YouTube", label: "Channel subscribers", value: null, unit: "subscribers", asOf: null, source: null },
  { id: "youtube-views", platform: "YouTube", label: "Channel total views", value: null, unit: "views", asOf: null, source: null },
];

export type MetricSnapshot = { date: string; value: number };
export const metricHistory: Record<string, MetricSnapshot[]> = {
  "spotify-listeners": [],
  "melon-rank": [],
  "youtube-subs": [],
  "youtube-views": [],
};
