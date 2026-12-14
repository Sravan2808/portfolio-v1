import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const base = "https://api.listenbrainz.org/1/user/Sravan2026";

async function firstListen(path: string) {
  const response = await fetch(`${base}/${path}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error("Music feed unavailable");
  return (await response.json()).payload?.listens?.[0];
}

export async function GET() {
  try {
    const live = await firstListen("playing-now");
    const listen = live ?? (await firstListen("listens?count=1"));
    const meta = listen?.track_metadata;
    if (!meta?.track_name) return NextResponse.json(null);

    const info = meta.additional_info;
    const title = [meta.track_name, meta.artist_name].filter(Boolean).join(" · ");
    const id = [info?.origin_url, info?.spotify_id]
      .map(value => typeof value === "string" && value.match(
        /^(?:https:\/\/open\.spotify\.com\/track\/|spotify:track:)?([A-Za-z0-9]{22})(?:[?#].*)?$/,
      )?.[1])
      .find(Boolean);
    return NextResponse.json({
      title,
      link: id ? `https://open.spotify.com/track/${id}` :
        `https://open.spotify.com/search/${encodeURIComponent([meta.track_name, meta.artist_name].filter(Boolean).join(" "))}`,
      playing: Boolean(live),
      time: listen.listened_at ? listen.listened_at * 1000 : Date.now(),
    });
  } catch {
    return NextResponse.json(null, { status: 503 });
  }
}
