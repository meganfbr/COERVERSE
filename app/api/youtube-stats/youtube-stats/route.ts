
import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "YouTube API key belum ditemukan." },
      { status: 500 }
    );
  }

  try {
    const url = new URL(
      "https://www.googleapis.com/youtube/v3/channels"
    );

    url.searchParams.set("part", "snippet,statistics");
    url.searchParams.set("forHandle", "@cortis_bighit");
    url.searchParams.set("key", apiKey);

    const response = await fetch(url.toString(), {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Gagal mengambil data YouTube." },
        { status: response.status }
      );
    }

    const data = await response.json();
    const channel = data.items?.[0];

    if (!channel) {
      return NextResponse.json(
        { error: "Channel CORTIS tidak ditemukan." },
        { status: 404 }
      );
    }

    const stats = channel.statistics;

    return NextResponse.json({
      channelId: channel.id,
      channelName: channel.snippet.title,
      channelUrl: "https://www.youtube.com/@cortis_bighit",
      subscribers: stats.hiddenSubscriberCount
        ? null
        : Number(stats.subscriberCount ?? 0),
      totalViews: Number(stats.viewCount ?? 0),
      totalVideos: Number(stats.videoCount ?? 0),
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan mengambil statistik." },
      { status: 500 }
    );
  }
}
