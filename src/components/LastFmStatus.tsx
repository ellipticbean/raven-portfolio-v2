"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type Track = {
  name?: string;
  artist?: string;
  album?: string;
  url?: string;
  albumArt?: string;
  nowPlaying?: boolean;
  timestamp?: string | number;
};

type Feed = { tracks?: Track[]; scrobbles?: number; error?: string };

const PROFILE = "https://www.last.fm/user/MintyCorpse";

function ago(timestamp?: string | number) {
  if (!timestamp) return "";
  const ms =
    typeof timestamp === "number" && timestamp < 10_000_000_000
      ? timestamp * 1000
      : new Date(timestamp).getTime();
  if (Number.isNaN(ms)) return "";
  const mins = Math.round((Date.now() - ms) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

export default function LastFmStatus() {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<"" | "offline" | "setup">("");

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/lastfm", { cache: "no-store" });
      const data = (await response.json()) as Feed;
      if (!response.ok || !data.tracks?.length) {
        setError(data.error === "not_configured" ? "setup" : "offline");
      } else {
        setFeed(data);
        setError("");
      }
    } catch {
      setError("offline");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const first = window.setTimeout(() => void refresh(), 0);
    const interval = window.setInterval(() => void refresh(), 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, [refresh]);

  const tracks = feed?.tracks ?? [];
  const current = tracks.find((t) => t.nowPlaying) ?? tracks[0];
  const recent = tracks.filter((t) => t !== current).slice(0, 4);
  const playing = Boolean(current?.nowPlaying);

  return (
    <section aria-label="Listening status" className="retro-music-panel mt-6" data-reveal>
      <div className="retro-music-heading mono">
        <span>♫ LAST.FM / LISTENING LOG</span>
        <span className="retro-music-live">
          {playing ? "● NOW PLAYING" : "○ RECENTLY PLAYED"}
          {feed?.scrobbles ? ` · ${feed.scrobbles.toLocaleString()} SCROBBLES` : ""}
        </span>
      </div>

      {loading && !feed ? (
        <p className="retro-music-empty">Checking what&apos;s on…</p>
      ) : error && !feed ? (
        <div className="retro-music-content">
          <div className="retro-music-art retro-music-art-empty" aria-hidden="true">♫</div>
          <div>
            <p className="retro-music-title">Can&apos;t see what I&apos;m listening to right now</p>
            <p className="retro-music-meta">
              Last.fm isn&apos;t answering. In the meantime, my{" "}
              <a href={PROFILE} target="_blank" rel="noreferrer">profile is over here</a>.
            </p>
          </div>
        </div>
      ) : current ? (
        <div className="retro-music-body">
          <a className="retro-music-content" href={current.url || PROFILE} target="_blank" rel="noreferrer">
            {current.albumArt ? (
              <Image
                className={`retro-music-art ${playing ? "is-spinning" : ""}`}
                src={current.albumArt}
                alt=""
                width={72}
                height={72}
                unoptimized
              />
            ) : (
              <div className="retro-music-art retro-music-art-empty" aria-hidden="true">♫</div>
            )}
            <div className="retro-music-details">
              <p className="retro-music-title">{current.name || "Unknown track"}</p>
              <p className="retro-music-meta">
                {current.artist || "Unknown artist"}
                {current.album ? ` · ${current.album}` : ""}
              </p>
              <p className="retro-music-time">
                {playing ? "Playing right now" : `Played ${ago(current.timestamp)}`}
              </p>
            </div>
            {playing && (
              <span className="retro-music-bars" aria-label="Currently playing">
                <i /><i /><i /><i />
              </span>
            )}
          </a>

          {recent.length > 0 && (
            <ol className="retro-music-recent">
              {recent.map((t, i) => (
                <li key={`${t.name}-${t.timestamp ?? i}`}>
                  <a href={t.url || PROFILE} target="_blank" rel="noreferrer">
                    <span className="retro-music-recent-name">{t.name}</span>
                    <span className="retro-music-recent-artist">{t.artist}</span>
                    <span className="retro-music-recent-time mono">{ago(t.timestamp)}</span>
                  </a>
                </li>
              ))}
            </ol>
          )}
        </div>
      ) : null}

      <p className="retro-music-updated mono">
        AUTO-REFRESH: 60 SEC ·{" "}
        <button type="button" onClick={() => void refresh()}>refresh</button> ·{" "}
        <a href={PROFILE} target="_blank" rel="noreferrer">full profile ↗</a>
      </p>
    </section>
  );
}
