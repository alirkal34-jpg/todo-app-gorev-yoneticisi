"use client";

import type { Episode } from "../interfaces/episode";
import { useAudioPlayer } from "./AudioPlayerProvider";
import { useLibrary } from "./LibraryProvider";

export function EpisodeArtwork({
  episode,
  compact = false,
}: {
  episode: Episode;
  compact?: boolean;
}) {
  return (
    <div
      className={`episode-art tone-${episode.coverTone}${compact ? " art-compact" : ""}`}
      aria-hidden="true"
    >
      <span className="art-orbit" />
      <span className="art-grid" />
      <span className="sound-wave">
        {[18, 31, 44, 27, 50, 36, 22].map((height, index) => (
          <i key={index} style={{ height }} />
        ))}
      </span>
      {!compact && <b>{episode.category.slice(0, 4).toUpperCase()}</b>}
    </div>
  );
}

export function EpisodeCard({
  episode,
  layout = "card",
  rank,
}: {
  episode: Episode;
  layout?: "card" | "row";
  rank?: number;
}) {
  const { currentEpisode, isPlaying, playEpisode } = useAudioPlayer();
  const { addEpisode, hasEpisode } = useLibrary();
  const active = currentEpisode?.id === episode.id;
  const saved = hasEpisode(episode.id);

  if (layout === "row") {
    return (
      <article className="episode-row">
        {rank !== undefined && <span className="rank">{String(rank).padStart(2, "0")}</span>}
        <EpisodeArtwork episode={episode} compact />
        <div className="episode-copy">
          <span className="eyebrow">{episode.series}</span>
          <h3>{episode.title}</h3>
          <p>{episode.host} · {episode.durationMinutes} min</p>
        </div>
        <div className="row-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => addEpisode(episode)}
            disabled={saved}
            aria-label={saved ? `${episode.title} is saved` : `Save ${episode.title}`}
            title={saved ? "Saved" : "Save to library"}
          >
            {saved ? "✓" : "+"}
          </button>
          <button
            className="play-button play-button-small"
            type="button"
            onClick={() => playEpisode(episode)}
            aria-label={`${active && isPlaying ? "Pause" : "Play"} ${episode.title}`}
          >
            {active && isPlaying ? "Ⅱ" : "▶"}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="episode-card">
      <div className="episode-card-media">
        <EpisodeArtwork episode={episode} />
        <button
          className="play-button card-play"
          type="button"
          onClick={() => playEpisode(episode)}
          aria-label={`${active && isPlaying ? "Pause" : "Play"} ${episode.title}`}
        >
          {active && isPlaying ? "Ⅱ" : "▶"}
        </button>
      </div>
      <div className="episode-card-body">
        <div className="card-kicker">
          <span>{episode.category}</span>
          <span>{episode.durationMinutes} min</span>
        </div>
        <h3>{episode.title}</h3>
        <p>{episode.description}</p>
        <div className="card-footer">
          <span>{episode.series}</span>
          <button
            className="text-button"
            type="button"
            onClick={() => addEpisode(episode)}
            disabled={saved}
          >
            {saved ? "In library ✓" : "+ Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
