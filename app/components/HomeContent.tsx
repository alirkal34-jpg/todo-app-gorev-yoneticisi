"use client";

import Link from "next/link";
import { useState } from "react";
import { dailyMix, featuredEpisode, trendingEpisodes } from "../data/episodes";
import type { EpisodeCategory } from "../interfaces/episode";
import { useAudioPlayer } from "./AudioPlayerProvider";
import { EpisodeArtwork, EpisodeCard } from "./EpisodeCard";
import { useLibrary } from "./LibraryProvider";

const labCategories: EpisodeCategory[] = ["Technology", "Science", "Business", "History", "Psychology", "Health"];

export function HomeContent() {
  const { currentEpisode, isPlaying, playEpisode } = useAudioPlayer();
  const { addEpisode, createCustomEpisode, hasEpisode, queue } = useLibrary();
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState<EpisodeCategory>("Technology");
  const [duration, setDuration] = useState(20);
  const active = currentEpisode?.id === featuredEpisode.id;
  const saved = hasEpisode(featuredEpisode.id);
  const continueItem = queue.find((item) => item.status === "listening") ?? queue[0];

  function createBrief(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTopic = topic.trim();
    if (!cleanTopic) return;
    createCustomEpisode({
      title: cleanTopic,
      category,
      durationMinutes: duration,
      note: "Created from Topic Lab on the POD.AI home page.",
    });
    setTopic("");
  }

  return (
    <>
      <section className="hero section" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="section-inner hero-grid">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow"><i /> GOOD EVENING, ALI</span>
            <h1>Listen beyond<br />the <em>feed.</em></h1>
            <p>
              POD.AI turns a crowded podcast universe into a focused listening
              space — shaped around what you want to understand next.
            </p>
            <div className="hero-actions">
              <button className="primary-button" type="button" onClick={() => playEpisode(featuredEpisode)}>
                <span>{active && isPlaying ? "Ⅱ" : "▶"}</span>
                {active && isPlaying ? "Pause daily mix" : "Play daily mix"}
              </button>
              <Link className="secondary-button" href="/discover">Explore episodes <span>→</span></Link>
            </div>
            <div className="hero-stats" aria-label="POD.AI highlights">
              <div><strong>12</strong><span>curated episodes</span></div>
              <div><strong>9</strong><span>knowledge fields</span></div>
              <div><strong>100%</strong><span>your own queue</span></div>
            </div>
          </div>

          <article className="feature-stage">
            <span className="feature-label">EDITOR’S PICK</span>
            <EpisodeArtwork episode={featuredEpisode} />
            <div className="feature-details">
              <div className="card-kicker"><span>{featuredEpisode.series}</span><span>{featuredEpisode.durationMinutes} min</span></div>
              <h2>{featuredEpisode.title}</h2>
              <p>{featuredEpisode.description}</p>
              <div className="feature-actions">
                <button className="round-play" type="button" onClick={() => playEpisode(featuredEpisode)} aria-label={`Play ${featuredEpisode.title}`}>
                  {active && isPlaying ? "Ⅱ" : "▶"}
                </button>
                <button className="save-button" type="button" onClick={() => addEpisode(featuredEpisode)} disabled={saved}>
                  {saved ? "Saved to library ✓" : "+ Save for later"}
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-raised">
        <div className="section-inner">
          <div className="section-heading">
            <div><span className="eyebrow">CURATED FOR YOU</span><h2>Your Daily Mix</h2></div>
            <Link href="/discover">View all <span>→</span></Link>
          </div>
          <div className="episode-grid">
            {dailyMix.map((episode) => <EpisodeCard key={episode.id} episode={episode} />)}
          </div>
        </div>
      </section>

      {continueItem && (
        <section className="section">
          <div className="section-inner continue-grid">
            <div className="continue-copy">
              <span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span>
              <h2>One idea at a time.<br /><em>Keep going.</em></h2>
              <p>Your listening progress and notes stay organized in My Library, directly in this browser.</p>
              <Link className="secondary-button" href="/library">Open My Library <span>→</span></Link>
            </div>
            <article className="continue-card">
              <EpisodeArtwork episode={continueItem} />
              <div>
                <span className="status-pill">{continueItem.status === "listening" ? "IN PROGRESS" : "UP NEXT"}</span>
                <h3>{continueItem.title}</h3>
                <p>{continueItem.note || continueItem.description}</p>
                <div className="mock-progress"><i style={{ width: continueItem.status === "listening" ? "42%" : "4%" }} /></div>
                <div className="continue-meta"><span>{continueItem.series}</span><span>{continueItem.durationMinutes} min</span></div>
                <button className="primary-button" type="button" onClick={() => playEpisode(continueItem)}>
                  <span>▶</span> Continue listening
                </button>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="section section-raised">
        <div className="section-inner editorial-grid">
          <div>
            <div className="section-heading compact-heading">
              <div><span className="eyebrow">WHAT’S MOVING</span><h2>Trending today</h2></div>
            </div>
            <div className="trending-list">
              {trendingEpisodes.map((episode, index) => (
                <EpisodeCard key={episode.id} episode={episode} layout="row" rank={index + 1} />
              ))}
            </div>
          </div>

          <aside className="topic-lab">
            <span className="lab-orbit" aria-hidden="true" />
            <span className="eyebrow">TOPIC LAB</span>
            <h2>Build your next<br />listening brief.</h2>
            <p>Create a personal topic card, set its scope and save it to your local library.</p>
            <form onSubmit={createBrief}>
              <label htmlFor="topic">What do you want to understand?</label>
              <input id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="e.g. Ethical AI product design" required />
              <div className="form-row">
                <label>Field
                  <select value={category} onChange={(event) => setCategory(event.target.value as EpisodeCategory)}>
                    {labCategories.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>Length
                  <select value={duration} onChange={(event) => setDuration(Number(event.target.value))}>
                    <option value="10">10 min</option><option value="20">20 min</option><option value="30">30 min</option><option value="45">45 min</option>
                  </select>
                </label>
              </div>
              <button className="primary-button lab-button" type="submit">Create local brief <span>→</span></button>
            </form>
            <small>No account or server required. Your brief is stored only in this browser.</small>
          </aside>
        </div>
      </section>
    </>
  );
}
