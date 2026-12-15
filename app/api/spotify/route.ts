import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const base = "https://api.listenbrainz.org/1/user/Sravan2026";

async function firstListen(path: "playing-now" | "listens?count=1", retry = true): Promise<Listen | undefined> {
  let status: number | undefined;
  let stage = "connection";
  try {
    const response = await fetch(`${base}/${path}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    stage = "HTTP";
    if (!response.ok) {
      status = response.status;
      throw new Error("Music feed unavailable");
    }
    stage = "JSON decoding";
    const listens = (await response.json())?.payload?.listens;
    stage = "response validation";
    if (!Array.isArray(listens)) throw new SyntaxError("Invalid music feed");
    return listens[0];
  } catch (error) {
    const transient = status === undefined || status === 408 || status >= 500;
    const cause = error instanceof Error ? error.cause : undefined;
    const code = cause && typeof cause === "object" && "code" in cause ? cause.code : undefined;
    const reason = status ?? code ?? (error instanceof Error ? error.name : "Unknown error");
    console.warn("[ListenBrainz]", path, stage, reason, retry && transient ? "retrying" : "failed");
    if (!transient) throw error;
    if (!retry) {
      // History can still be available when the live endpoint fails.
      if (path === "playing-now") return undefined;
      throw error;
    }
    await new Promise(resolve => setTimeout(resolve, 300));
    return firstListen(path, false);
  }
}

type Listen = {
  listened_at?: number;
  track_metadata?: {
    track_name?: string;
    artist_name?: string;
    additional_info?: { origin_url?: string; spotify_id?: string };
  };
};

export async function GET() {
  try {
    const live = await firstListen("playing-now");
    const listen = live ?? (await firstListen("listens?count=1"));
    const meta = listen?.track_metadata;
    if (!listen || !meta?.track_name) return NextResponse.json(null);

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
