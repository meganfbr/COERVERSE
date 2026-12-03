"use client";

import YouTubeGrowthChart from "./YouTubeGrowthChart";
import { useEffect, useState } from "react";
import { ArrowUpRight, BarChart3, Headphones, Music2, PlayCircle } from "lucide-react";
import { metricHistory, musicMetrics, type Metric, type Platform } from "../../data/recordsStats";

const platforms: Platform[] = ["Spotify", "Melon", "YouTube"];
const platformIcon = {
  Spotify: Headphones,
  Melon: Music2,
  YouTube: PlayCircle,
};

function formatMetric(metric: Metric) {
  if (metric.value === null) return "—";
  if (metric.unit === "rank") return `#${metric.value.toLocaleString("en-US")}`;
  return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 }).format(metric.value);
}

function Trend({ metric }: { metric: Metric }) {
  const series = [...(metricHistory[metric.id] ?? [])]
    .filter((point) => Number.isFinite(point.value) && !Number.isNaN(Date.parse(point.date)))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (series.length < 2) {
    return (
      <div className="flex min-h-[210px] flex-col items-center justify-center gap-3 border border-dashed border-[#999999] px-6 text-center">
        <BarChart3 size={30} aria-hidden="true" className="text-[#777777]" />
        <p className="text-sm font-bold">NOT ENOUGH VERIFIED DATA YET.</p>
        <p className="max-w-md text-xs leading-relaxed text-[#666666]">
          Add at least two dated snapshots to data/recordsStats.ts to display a growth chart. We won’t invent historical values.
        </p>
      </div>
    );
  }

  const values = series.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const width = 840;
  const height = 245;
  const padX = 24;
  const padY = 28;
  const points = series.map((p, i) => {
    const x = padX + (i * (width - 2 * padX)) / (series.length - 1);
    // Rank: lower is better, so invert its display direction.
    const factor = metric.unit === "rank" ? (p.value - min) / span : (max - p.value) / span;
    const y = padY + factor * (height - 2 * padY);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  return (
    <div className="border border-[#AAAAAA] p-4 md:p-6">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${metric.label} trend, ${series.length} dated observations`} className="h-auto w-full">
        {[0, 1, 2, 3, 4].map((n) => (
          <line key={n} x1={padX} x2={width - padX} y1={padY + n * ((height - 2 * padY) / 4)} y2={padY + n * ((height - 2 * padY) / 4)} stroke="#CCCCCC" strokeDasharray="4 6" />
        ))}
        <polyline points={points} fill="none" stroke="#2854F4" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        {series.map((point, i) => {
          const [cx, cy] = points.split(" ")[i].split(",").map(Number);
          return <circle key={`${point.date}-${i}`} cx={cx} cy={cy} r="4" fill="#111111" />;
        })}
      </svg>
      <div className="flex justify-between gap-4 text-[11px] font-semibold text-[#666666]">
        <span>{series[0].date}</span>
        <span>{series[series.length - 1].date}</span>
      </div>
      <p className="mt-3 text-xs text-[#666666]">Historical data points are snapshots, not automatically interpolated daily measurements.</p>
    </div>
  );
}

type YouTubeStats = {
  channelId: string;
  channelName: string;
  subscribers: number | null;
  totalViews: number;
  totalVideos: number;
  updatedAt: string;
};

export default function StreamingStats() {
  const [active, setActive] = useState<Platform>("YouTube");
  const [selectedId, setSelectedId] = useState<string>("youtube-subs");
  const filtered = musicMetrics.filter((metric) => metric.platform === active);
  const selectedMetric = filtered.find((metric) => metric.id === selectedId) ?? filtered[0];

  const [youtubeStats, setYoutubeStats] =
  useState<YouTubeStats | null>(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await fetch("/api/youtube-stats");

        if (!response.ok) {
          throw new Error("Failed to load YouTube stats");
        }

        const data: YouTubeStats = await response.json();
        setYoutubeStats(data);
      } catch (error) {
        console.error("YouTube stats error:", error);
      }
    }

  loadStats();
}, []);

  return (
    <section className="border-t border-black py-16 md:py-20" aria-labelledby="stats-title">
      <p className="text-xs font-bold tracking-[0.18em]">04 / DIGITAL IMPACT</p>
      <h2 id="stats-title" className="mt-4 text-[clamp(2.6rem,6.5vw,6rem)] font-black leading-[0.95] tracking-[-0.06em]">
        CORTIS BY<br />THE NUMBERS.
      </h2>
      <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#666666]">Publicly sourced music metrics and historical snapshots. Each figure will include its measurement date and source once verified.</p>

      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Select music platform">
        {platforms.map((platform) => {
          const Icon = platformIcon[platform];
          const selected = active === platform;
          return (
            <button key={platform} type="button" aria-pressed={selected}
              onClick={() => { setActive(platform); setSelectedId(musicMetrics.find((metric) => metric.platform === platform)?.id ?? ""); }}
              className={`inline-flex items-center gap-2 border px-5 py-3 text-xs font-bold transition-colors ${selected ? "border-[#111111] bg-[#111111] text-white" : "border-[#111111] bg-transparent text-[#111111] hover:bg-[#D4D4D4]"}`}>
              <Icon size={17} aria-hidden="true" />{platform.toUpperCase()}
            </button>
          );
        })}
      </div>

      {active === "YouTube" && youtubeStats && (
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "SUBSCRIBERS",
            value: youtubeStats.subscribers,
          },
          {
            label: "TOTAL CHANNEL VIEWS",
            value: youtubeStats.totalViews,
          },
          {
            label: "TOTAL VIDEOS",
            value: youtubeStats.totalVideos,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-black bg-[#111111] p-6 text-white"
          >
            <p className="text-xs font-bold text-[#B7EF54]">
              {stat.label}
            </p>

            <p className="mt-4 text-3xl font-black tabular-nums">
              {stat.value === null
                ? "—"
                : stat.value.toLocaleString("en-US")}
            </p>
          </div>
        ))}
      </div>
    )}

    {active !== "YouTube" && (
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {filtered.map((metric) => (
          <button
            key={metric.id}
            type="button"
            onClick={() => setSelectedId(metric.id)}
            aria-pressed={selectedMetric.id === metric.id}
            className={`min-h-[160px] border p-6 text-left transition-colors ${
              selectedMetric.id === metric.id
                ? "border-[#2854F4] bg-[#111111] text-white"
                : "border-[#777777] hover:border-black"
            }`}
          >
            <p className="text-xs font-bold">
              {metric.label.toUpperCase()}
            </p>

            <p className="mt-4 text-5xl font-black">
              {formatMetric(metric)}
            </p>

            <p className="mt-2 text-xs">
              {metric.asOf
                ? `AS OF ${metric.asOf}`
                : "AWAITING VERIFIED DATA"}
            </p>
          </button>
        ))}
      </div>
    )}

      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold tracking-widest text-[#666666]">HISTORICAL TREND</p>
            <h3 className="mt-1 text-2xl font-black">{selectedMetric.label}</h3>
          </div>
          {selectedMetric.source && (
            <a href={selectedMetric.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 border-b border-black text-xs font-bold">
              DATA SOURCE <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
        {active !== "YouTube" && (
          <Trend metric={selectedMetric} />
        )}
      </div>
      {active === "YouTube" && <YouTubeGrowthChart />}
    </section>
  );
}
