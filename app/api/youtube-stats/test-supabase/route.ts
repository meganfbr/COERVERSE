
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { connected: false, error: "Konfigurasi Supabase belum lengkap." },
      { status: 500 }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { error } = await supabase
    .from("youtube_daily_stats")
    .select("id")
    .limit(1);

  if (error) {
    return NextResponse.json(
      { connected: false, error: "Gagal membaca tabel Supabase." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    connected: true,
    table: "youtube_daily_stats",
    message: "Koneksi Supabase berhasil!",
  });
}
