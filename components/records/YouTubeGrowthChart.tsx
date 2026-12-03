
"use client";

import { useEffect, useMemo, useState } from "react";
import { BarChart3, RefreshCw } from "lucide-react";

type Snapshot = {
  recorded_date: string;
  subscribers: number | null;
  total_views: number;
  total_videos: number;
};

type MetricKey = "subscribers" | "total_views" | "total_videos";
type Period = "daily" | "monthly" | "yearly";

const metrics: { key: MetricKey; label: string }[] = [
  { key: "subscribers", label: "SUBSCRIBERS" },
  { key: "total_views", label: "TOTAL VIEWS" },
  { key: "total_videos", label: "VIDEOS" },
];

const periods: { key: Period; label: string }[] = [
  { key: "daily", label: "DAILY" },
  { key: "monthly", label: "MONTHLY" },
  { key: "yearly", label: "YEARLY" },
];

function formatValue(value: number) {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function groupHistory(data: Snapshot[], period: Period) {
  const grouped = new Map<string, Snapshot>();

  for (const snapshot of data) {
    const key =
      period === "yearly"
        ? snapshot.recorded_date.slice(0, 4)
        : period === "monthly"
          ? snapshot.recorded_date.slice(0, 7)
          : snapshot.recorded_date;

    // Simpan snapshot terakhir yang tersedia untuk tiap periode.
    grouped.set(key, snapshot);
  }

  return [...grouped.entries()].map(([date, snapshot]) => ({
    date,
    snapshot,
  }));
}

export default function YouTubeGrowthChart() {
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [metric, setMetric] = useState<MetricKey>("subscribers");
  const [period, setPeriod] = useState<Period>("daily");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadHistory() {
      try {
        const response = await fetch("/api/youtube-history");

        if (!response.ok) {
          throw new Error("Failed to fetch YouTube history");
        }

        const result = await response.json();

        if (!cancelled) {
          setHistory(result.history ?? []);
          setError("");
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load historical statistics.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadHistory();

    return () => {
      cancelled = true;
    };
  }, []);

  const grouped = useMemo(() => {
    const sorted = [...history]
      .filter((item) =>
        /^\d{4}-\d{2}-\d{2}$/.test(item.recorded_date)
      )
      .sort((a, b) =>
        a.recorded_date.localeCompare(b.recorded_date)
      );

    return groupHistory(sorted, period).filter(
      (item) =>
        item.snapshot[metric] !== null &&
        Number.isFinite(item.snapshot[metric])
    );
  }, [history, metric, period]);

  const values = grouped.map(
    (item) => Number(item.snapshot[metric])
  );

  const latest = values.at(-1);
  const first = values[0];
  const growth =
    values.length >= 2 && latest !== undefined
      ? latest - first
      : null;

  const width = 840;
  const height = 260;
  const padX = 65;
  const padY = 35;

  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 1;
  const span = max - min || 1;

  const chartPoints = values.map((value, index) => {
    const x =
      values.length === 1
        ? width / 2
        : padX +
          (index * (width - padX * 2)) /
            (values.length - 1);

    const y =
      max === min
        ? height / 2
        : padY +
          ((max - value) / span) * (height - padY * 2);

    return { x, y, value, date: grouped[index].date };
  });

  const polyline = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  return (
    <section className="mt-12 border-t border-black pt-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.18em]">
            YOUTUBE / HISTORICAL ANALYTICS
          </p>

          <h3 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
            THE GROWTH STORY.
          </h3>

          <p className="mt-3 text-sm text-[#666666]">
            Verified channel statistics stored by COERVERSE.
          </p>
        </div>

        <BarChart3 size={28} className="text-[#2854F4]" />
      </div>

      {/* Pilihan metrik */}
      <div className="mt-8 flex flex-wrap gap-2">
        {metrics.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setMetric(item.key)}
            aria-pressed={metric === item.key}
            className={`border px-4 py-3 text-xs font-bold ${
              metric === item.key
                ? "border-black bg-black text-[#B7EF54]"
                : "border-black text-black hover:bg-[#E2E2E2]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Pilihan periode */}
      <div className="mt-4 flex flex-wrap gap-2">
        {periods.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setPeriod(item.key)}
            aria-pressed={period === item.key}
            className={`px-4 py-2 text-xs font-bold ${
              period === item.key
                ? "bg-[#2854F4] text-white"
                : "bg-[#E4E4E4] text-[#555555]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Ringkasan */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="border border-black p-5">
          <p className="text-xs font-bold text-[#666666]">
            LATEST RECORDED VALUE
          </p>
          <p className="mt-3 text-4xl font-black tabular-nums">
            {latest === undefined ? "—" : formatValue(latest)}
          </p>
        </div>

        <div className="border border-black p-5">
          <p className="text-xs font-bold text-[#666666]">
            CHANGE IN SELECTED PERIOD
          </p>
          <p className="mt-3 text-4xl font-black tabular-nums">
            {growth === null
              ? "—"
              : `${growth > 0 ? "+" : ""}${formatValue(growth)}`}
          </p>
        </div>
      </div>

      {/* Grafik */}
      <div className="mt-5 border border-black p-4 md:p-6">
        {loading ? (
          <div className="flex min-h-[260px] items-center justify-center gap-2">
            <RefreshCw size={18} className="animate-spin" />
            <span className="text-sm">Loading YouTube history...</span>
          </div>
        ) : error ? (
          <p className="py-20 text-center text-sm">{error}</p>
        ) : chartPoints.length === 0 ? (
          <p className="py-20 text-center text-sm">
            No historical data available yet.
          </p>
        ) : (
          <>
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full"
              role="img"
              aria-label={`${metric} historical chart with ${chartPoints.length} points`}
            >
              {[0, 1, 2, 3, 4].map((index) => {
                const y =
                  padY +
                  (index * (height - padY * 2)) / 4;

                return (
                  <line
                    key={index}
                    x1={padX}
                    x2={width - padX}
                    y1={y}
                    y2={y}
                    stroke="#CCCCCC"
                    strokeDasharray="5 7"
                  />
                );
              })}

              {chartPoints.length >= 2 && (
                <polyline
                  points={polyline}
                  fill="none"
                  stroke="#2854F4"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {chartPoints.map((point) => (
                <g key={point.date}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="7"
                    fill="#2854F4"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />
                  <title>
                    {point.date}: {point.value.toLocaleString("en-US")}
                  </title>
                </g>
              ))}
            </svg>

            <div className="mt-3 flex justify-between text-xs font-bold text-[#666666]">
              <span>{grouped[0]?.date}</span>
              <span>{grouped[grouped.length - 1]?.date}</span>
            </div>
          </>
        )}
      </div>

      {grouped.length === 1 && !loading && !error && (
        <p className="mt-4 text-sm text-[#666666]">
          Only one verified snapshot is available. Growth
          will be displayed after another date is recorded.
        </p>
      )}

      <p className="mt-4 text-xs text-[#777777]">
        Monthly and yearly views use the last available
        snapshot in each period. Data collection began on
        3 December 2026.
      </p>
    </section>
  );
}
