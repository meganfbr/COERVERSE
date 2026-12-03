
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { timingSafeEqual } from "node:crypto";

const CHANNEL_ID = "UCZMYvSPulDSUdx7bdtTFdrg";

function validToken(received: string, expected: string) {
  const a = Buffer.from(received);
  const b = Buffer.from(expected);

  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  const token = process.env.SNAPSHOT_CRON_SECRET;
  const apiKey = process.env.YOUTUBE_API_KEY;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SECRET_KEY;

  if (!token || !apiKey || !supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { error: "Konfigurasi server belum lengkap." },
      { status: 500 }
    );
  }

  const received = request.headers
    .get("authorization")
    ?.replace(/^Bearer\s+/i, "") ?? "";

  if (!validToken(received, token)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    // 1. Ambil statistik asli dari YouTube
    const youtubeUrl = new URL(
      "https://www.googleapis.com/youtube/v3/channels"
    );

    youtubeUrl.searchParams.set("part", "snippet,statistics");
    youtubeUrl.searchParams.set("id", CHANNEL_ID);
    youtubeUrl.searchParams.set("key", apiKey);

    const response = await fetch(youtubeUrl.toString(), {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("YouTube API status:", response.status);

      return NextResponse.json(
        { error: "Gagal mengambil data YouTube." },
        { status: 502 }
      );
    }

    const youtubeData = await response.json();
    const channel = youtubeData.items?.[0];

    if (!channel) {
      return NextResponse.json(
        { error: "Channel CORTIS tidak ditemukan." },
        { status: 404 }
      );
    }

    const stats = channel.statistics;

    if (
      stats.viewCount == null ||
      stats.videoCount == null
    ) {
      return NextResponse.json(
        { error: "Statistik YouTube tidak lengkap." },
        { status: 502 }
      );
    }

    // 2. Gunakan tanggal Indonesia
    const recordedDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    const snapshot = {
      channel_id: CHANNEL_ID,
      recorded_date: recordedDate,
      subscribers: stats.hiddenSubscriberCount
        ? null
        : stats.subscriberCount == null
          ? null
          : Number(stats.subscriberCount),
      total_views: Number(stats.viewCount),
      total_videos: Number(stats.videoCount),
      fetched_at: new Date().toISOString(),
    };

    // 3. Hubungkan Supabase melalui server
    const supabase = createClient(
      supabaseUrl,
      supabaseKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    // 4. Simpan atau perbarui snapshot hari ini
    const { error } = await supabase
      .from("youtube_daily_stats")
      .upsert(snapshot, {
        onConflict: "channel_id,recorded_date",
      });

    if (error) {
      console.error("Supabase save error:", {
        code: error.code,
        message: error.message,
      });

      return NextResponse.json(
        { error: "Gagal menyimpan snapshot." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Statistik CORTIS berhasil disimpan!",
      snapshot,
    });
  } catch (error) {
    console.error("Snapshot error:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
