import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const USERNAME = "Sravan2026";
const BASE = `https://api.listenbrainz.org/1/user/${USERNAME}`;

async function getFirstListen(path: string) {
  const res = await fetch(`${BASE}/${path}`, { cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  return data?.payload?.listens?.[0] ?? null;
}

export async function GET() {
  try {
    const nowPlaying = await getFirstListen("playing-now");
    const listen = nowPlaying ?? (await getFirstListen("listens?count=1"));

    const meta = listen?.track_metadata;
    if (!meta?.track_name) return NextResponse.json(null);

    const title = meta.track_name.replace(/\s*\(.*?\)\s*/g, "").trim();
    const artist = meta.artist_name;
    const link =
      meta.additional_info?.origin_url ??
      `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`)}`;

    return NextResponse.json({ title, artist, link, isPlaying: !!nowPlaying });
  } catch (err) {
    console.error("ListenBrainz error:", err);
    return NextResponse.json(null);
  }
}