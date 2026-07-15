"use client";

import { useMemo, useState } from "react";
import { categories, episodes } from "../data/episodes";
import type { EpisodeCategory } from "../interfaces/episode";
import { EpisodeCard } from "../components/EpisodeCard";

type SortMode = "recommended" | "shortest" | "longest" | "title";

export function DiscoverContent() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | EpisodeCategory>("All");
  const [sort, setSort] = useState<SortMode>("recommended");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = episodes.filter((episode) => {
      const matchesCategory = category === "All" || episode.category === category;
      const searchable = [episode.title, episode.description, episode.series, episode.host, ...episode.tags].join(" ").toLowerCase();
      return matchesCategory && (!normalized || searchable.includes(normalized));
    });
    return [...filtered].sort((a, b) => {
      if (sort === "shortest") return a.durationMinutes - b.durationMinutes;
      if (sort === "longest") return b.durationMinutes - a.durationMinutes;
      if (sort === "title") return a.title.localeCompare(b.title);
      return episodes.indexOf(a) - episodes.indexOf(b);
    });
  }, [category, query, sort]);

  const clearFilters = () => { setQuery(""); setCategory("All"); setSort("recommended"); };

  return (
    <>
      <section className="page-hero discover-hero" id="top">
        <div className="section-inner">
          <span className="eyebrow">EXPLORE THE CATALOGUE</span>
          <h1>Find your next<br /><em>big idea.</em></h1>
          <p>Search across subjects, voices and series — then shape a listening queue that works for you.</p>
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search episodes, topics or hosts" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
          </label>
        </div>
      </section>

      <section className="section category-section">
        <div className="section-inner">
          <div className="section-heading compact-heading"><div><span className="eyebrow">BROWSE BY FIELD</span><h2>Knowledge, organized</h2></div></div>
          <div className="category-grid">
            {categories.map((item, index) => (
              <button key={item.name} className={category === item.name ? "category-card active" : "category-card"} type="button" onClick={() => setCategory(category === item.name ? "All" : item.name)}>
                <span className={`category-index category-${index}`}>{item.short}</span>
                <strong>{item.name}</strong>
                <p>{item.description}</p>
                <i>Explore →</i>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-raised results-section">
        <div className="section-inner">
          <div className="results-toolbar">
            <div>
              <span className="eyebrow">ALL EPISODES</span>
              <h2>{results.length} {results.length === 1 ? "result" : "results"}</h2>
            </div>
            <div className="filter-controls">
              <label>Category
                <select value={category} onChange={(event) => setCategory(event.target.value as "All" | EpisodeCategory)}>
                  <option>All</option>{categories.map((item) => <option key={item.name}>{item.name}</option>)}
                </select>
              </label>
              <label>Sort
                <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
                  <option value="recommended">Recommended</option><option value="shortest">Shortest first</option><option value="longest">Longest first</option><option value="title">Title A–Z</option>
                </select>
              </label>
            </div>
          </div>
          {results.length > 0 ? (
            <div className="episode-grid results-grid">{results.map((episode) => <EpisodeCard key={episode.id} episode={episode} />)}</div>
          ) : (
            <div className="empty-state"><span>⌕</span><h3>No matching episodes</h3><p>Try a broader topic or clear the active category.</p><button className="secondary-button" type="button" onClick={clearFilters}>Reset filters</button></div>
          )}
        </div>
      </section>
    </>
  );
}
