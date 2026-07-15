"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAudioPlayer } from "./AudioPlayerProvider";
import { EpisodeArtwork } from "./EpisodeCard";
import { useLibrary } from "./LibraryProvider";

const navItems = [
  { href: "/", label: "Home", symbol: "⌂" },
  { href: "/discover", label: "Discover", symbol: "⌕" },
  { href: "/library", label: "My Library", symbol: "▤" },
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { queue, toast } = useLibrary();
  const {
    currentEpisode,
    isPlaying,
    currentTime,
    duration,
    togglePlayback,
    seek,
    skip,
  } = useAudioPlayer();

  return (
    <div className={currentEpisode ? "site-shell has-player" : "site-shell"}>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="POD.AI home">
            <span className="brand-mark" aria-hidden="true">
              <i /><i /><i /><i />
            </span>
            <span>POD<span>.AI</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} className={active ? "active" : ""}>
                  {item.label}
                  {item.href === "/library" && queue.length > 0 && (
                    <span className="nav-count">{queue.length}</span>
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="profile-chip">
            <span>AR</span>
            <div><b>Ali</b><small>Curious listener</small></div>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <Link className="brand brand-footer" href="/">POD<span>.AI</span></Link>
            <p>Ideas worth hearing, organized around your curiosity.</p>
          </div>
          <div className="footer-links">
            <Link href="/discover">Discover</Link>
            <Link href="/library">My Library</Link>
            <a href="#top">Back to top</a>
          </div>
          <small>© 2026 POD.AI · Local portfolio prototype</small>
        </div>
      </footer>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={active ? "active" : ""}>
              <span>{item.symbol}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {currentEpisode && (
        <aside className="mini-player" aria-label="Audio player">
          <div className="player-inner">
            <EpisodeArtwork episode={currentEpisode} compact />
            <div className="player-title">
              <strong>{currentEpisode.title}</strong>
              <span>{currentEpisode.series} · {currentEpisode.host}</span>
            </div>
            <div className="player-controls">
              <button type="button" onClick={() => skip(-15)} aria-label="Rewind 15 seconds">−15</button>
              <button className="player-main-button" type="button" onClick={togglePlayback} aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? "Ⅱ" : "▶"}
              </button>
              <button type="button" onClick={() => skip(15)} aria-label="Forward 15 seconds">+15</button>
            </div>
            <div className="player-progress">
              <span>{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={Math.max(duration, 1)}
                value={Math.min(currentTime, duration || 1)}
                onChange={(event) => seek(Number(event.target.value))}
                aria-label="Audio progress"
                style={{ "--progress": `${duration ? (currentTime / duration) * 100 : 0}%` } as React.CSSProperties}
              />
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </aside>
      )}

      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
