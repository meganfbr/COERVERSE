
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const CHANNEL_ID = "UCZMYvSPulDSUdx7bdtTFdrg";

export async function GET() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { error: "Konfigurasi Supabase belum lengkap." },
      { status: 500 }
    );
  }

  try {
    const supabase = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const { data, error } = await supabase
      .from("youtube_daily_stats")
      .select(
        "recorded_date,subscribers,total_views,total_videos"
      )
      .eq("channel_id", CHANNEL_ID)
      .order("recorded_date", { ascending: true })
      .limit(1000);

    if (error) {
      console.error("YouTube history query error:", error.code);

      return NextResponse.json(
        { error: "Gagal membaca riwayat statistik." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      channelId: CHANNEL_ID,
      history: data ?? [],
    });
  } catch (error) {
    console.error("YouTube history error:", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}
