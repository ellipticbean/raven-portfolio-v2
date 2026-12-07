import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const LASTFM_USER = "MintyCorpse";
const API = "https://ws.audioscrobbler.com/2.0/";

type LastFmImage = { "#text"?: string; size?: string };
type LastFmTrack = {
  name?: string;
  url?: string;
  artist?: { "#text"?: string; name?: string };
  album?: { "#text"?: string };
  image?: LastFmImage[];
  date?: { uts?: string };
  "@attr"?: { nowplaying?: string };
};

function pickImage(images?: LastFmImage[]) {
  if (!images?.length) return "";
  const large = images.find((img) => img.size === "extralarge") ?? images[images.length - 1];
  const src = large?.["#text"] ?? "";
  // Last.fm returns this placeholder star image when a track has no art
  return src.includes("2a96cbd8b46e442fc41c2b86b821562f") ? "" : src;
}

export async function GET() {
  const key = process.env.LASTFM_API_KEY;

  if (!key) {
    return NextResponse.json(
      { error: "not_configured", tracks: [] },
      { status: 503 }
    );
  }

  const params = (method: string, extra = "") =>
    `${API}?method=${method}&user=${LASTFM_USER}&api_key=${key}&format=json${extra}`;

  try {
    const [recentRes, infoRes] = await Promise.all([
      fetch(params("user.getrecenttracks", "&limit=6"), {
        signal: AbortSignal.timeout(6000),
      }),
      fetch(params("user.getinfo"), { signal: AbortSignal.timeout(6000) }),
    ]);

    if (!recentRes.ok) throw new Error(`Last.fm ${recentRes.status}`);

    const recent = (await recentRes.json()) as {
      recenttracks?: { track?: LastFmTrack[] | LastFmTrack };
    };
    const info: { user?: { playcount?: string } } = infoRes.ok
      ? ((await infoRes.json()) as { user?: { playcount?: string } })
      : {};

    const raw = recent.recenttracks?.track ?? [];
    const list = Array.isArray(raw) ? raw : [raw];

    const tracks = list.slice(0, 6).map((t) => ({
      name: t.name ?? "",
      artist: t.artist?.["#text"] ?? t.artist?.name ?? "",
      album: t.album?.["#text"] ?? "",
      url: t.url ?? "",
      albumArt: pickImage(t.image),
      nowPlaying: t["@attr"]?.nowplaying === "true",
      timestamp: t.date?.uts ? Number(t.date.uts) : undefined,
    }));

    return NextResponse.json(
      {
        user: LASTFM_USER,
        scrobbles: info.user?.playcount ? Number(info.user.playcount) : undefined,
        tracks,
      },
      { headers: { "Cache-Control": "public, max-age=30" } }
    );
  } catch {
    return NextResponse.json(
      { error: "unreachable", tracks: [] },
      { status: 502 }
    );
  }
}
