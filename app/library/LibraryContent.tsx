"use client";

import { useMemo, useState } from "react";
import { categories } from "../data/episodes";
import type { EpisodeCategory, QueueItem, QueuePriority, QueueStatus } from "../interfaces/episode";
import { useAudioPlayer } from "../components/AudioPlayerProvider";
import { EpisodeArtwork } from "../components/EpisodeCard";
import { useLibrary } from "../components/LibraryProvider";

type StatusFilter = "all" | QueueStatus;

interface Draft {
  title: string;
  note: string;
  status: QueueStatus;
  priority: QueuePriority;
}

export function LibraryContent() {
  const { queue, hydrated, createCustomEpisode, updateQueueItem, removeQueueItem } = useLibrary();
  const { currentEpisode, isPlaying, playEpisode } = useAudioPlayer();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<EpisodeCategory>("Technology");
  const [newDuration, setNewDuration] = useState(20);
  const [newNote, setNewNote] = useState("");

  const selected = queue.find((item) => item.queueId === selectedId) ?? null;
  const filtered = useMemo(() => filter === "all" ? queue : queue.filter((item) => item.status === filter), [filter, queue]);
  const completed = queue.filter((item) => item.status === "finished").length;
  const totalMinutes = queue.reduce((sum, item) => sum + item.durationMinutes, 0);

  function editItem(item: QueueItem) {
    setSelectedId(item.queueId);
    setDraft({ title: item.title, note: item.note, status: item.status, priority: item.priority });
  }

  function submitCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newTitle.trim()) return;
    const item = createCustomEpisode({ title: newTitle, category: newCategory, durationMinutes: newDuration, note: newNote });
    setNewTitle(""); setNewNote(""); setNewDuration(20); setShowCreate(false); editItem(item);
  }

  function saveChanges(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || !draft || !draft.title.trim()) return;
    updateQueueItem(selected.queueId, { ...draft, title: draft.title.trim(), note: draft.note.trim() });
  }

  function confirmRemove(item: QueueItem) {
    if (window.confirm(`Remove “${item.title}” from My Library?`)) {
      removeQueueItem(item.queueId);
      if (selectedId === item.queueId) setSelectedId(null);
    }
  }

  return (
    <>
      <section className="page-hero library-hero" id="top">
        <div className="section-inner library-hero-grid">
          <div><span className="eyebrow">YOUR LISTENING WORKSPACE</span><h1>My Library</h1><p>Capture topics, organize your queue and keep useful context beside every episode.</p></div>
          <button className="primary-button" type="button" onClick={() => setShowCreate((value) => !value)}><span>{showCreate ? "×" : "+"}</span>{showCreate ? "Close form" : "Create a brief"}</button>
        </div>
      </section>

      <section className="library-summary">
        <div className="section-inner summary-grid">
          <div><span>IN LIBRARY</span><strong>{queue.length}</strong><small>saved ideas</small></div>
          <div><span>LISTENING TIME</span><strong>{totalMinutes}</strong><small>minutes queued</small></div>
          <div><span>COMPLETED</span><strong>{completed}</strong><small>episodes finished</small></div>
        </div>
      </section>

      {showCreate && (
        <section className="section create-panel-section">
          <div className="section-inner">
            <form className="create-panel" onSubmit={submitCreate}>
              <div><span className="eyebrow">CREATE · LOCAL STORAGE</span><h2>Add a listening brief</h2><p>Use this form to create a new record in your browser-based library.</p></div>
              <label className="field-wide">Title<input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="A topic or working title" required /></label>
              <label>Category<select value={newCategory} onChange={(event) => setNewCategory(event.target.value as EpisodeCategory)}>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
              <label>Target length<select value={newDuration} onChange={(event) => setNewDuration(Number(event.target.value))}><option value="10">10 min</option><option value="20">20 min</option><option value="30">30 min</option><option value="45">45 min</option><option value="60">60 min</option></select></label>
              <label className="field-wide">Listening note<textarea value={newNote} onChange={(event) => setNewNote(event.target.value)} placeholder="What should you pay attention to?" rows={3} /></label>
              <button className="primary-button" type="submit">Save to library <span>→</span></button>
            </form>
          </div>
        </section>
      )}

      <section className="section library-workspace">
        <div className="section-inner">
          <div className="library-toolbar">
            <div className="status-tabs" role="group" aria-label="Filter library">
              {(["all", "queued", "listening", "finished"] as StatusFilter[]).map((status) => (
                <button key={status} className={filter === status ? "active" : ""} type="button" onClick={() => setFilter(status)}>{status === "all" ? "All" : status}</button>
              ))}
            </div>
            <span>{filtered.length} {filtered.length === 1 ? "item" : "items"}</span>
          </div>

          {!hydrated ? (
            <div className="library-loading">Loading your local library…</div>
          ) : filtered.length === 0 ? (
            <div className="empty-state"><span>▤</span><h3>Nothing here yet</h3><p>Create a brief or save an episode from Discover.</p><button className="secondary-button" type="button" onClick={() => setShowCreate(true)}>Create first brief</button></div>
          ) : (
            <div className={`library-grid ${selected ? "with-editor" : ""}`}>
              <div className="library-list">
                {filtered.map((item) => {
                  const active = currentEpisode?.id === item.id;
                  return (
                    <article key={item.queueId} className={selectedId === item.queueId ? "library-item selected" : "library-item"}>
                      <EpisodeArtwork episode={item} compact />
                      <div className="library-item-copy">
                        <div><span className={`status-dot status-${item.status}`} />{item.status}<i className={`priority-${item.priority}`}>{item.priority}</i></div>
                        <h3>{item.title}</h3>
                        <p>{item.note || item.description}</p>
                        <small>{item.category} · {item.durationMinutes} min · {item.custom ? "Custom brief" : item.series}</small>
                      </div>
                      <div className="library-item-actions">
                        <button className="play-button play-button-small" type="button" onClick={() => playEpisode(item)} aria-label={`Play ${item.title}`}>{active && isPlaying ? "Ⅱ" : "▶"}</button>
                        <button className="text-button" type="button" onClick={() => editItem(item)}>Edit</button>
                        <button className="danger-button" type="button" onClick={() => confirmRemove(item)}>Delete</button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {selected && draft && (
                <aside className="editor-panel">
                  <div className="editor-header"><div><span className="eyebrow">UPDATE ITEM</span><h2>Edit details</h2></div><button type="button" onClick={() => setSelectedId(null)} aria-label="Close editor">×</button></div>
                  <form onSubmit={saveChanges}>
                    <label>Title<input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} required /></label>
                    <label>Listening note<textarea rows={5} value={draft.note} onChange={(event) => setDraft({ ...draft, note: event.target.value })} /></label>
                    <div className="form-row">
                      <label>Status<select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as QueueStatus })}><option value="queued">Queued</option><option value="listening">Listening</option><option value="finished">Finished</option></select></label>
                      <label>Priority<select value={draft.priority} onChange={(event) => setDraft({ ...draft, priority: event.target.value as QueuePriority })}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option></select></label>
                    </div>
                    <button className="primary-button" type="submit">Save changes <span>✓</span></button>
                  </form>
                  <div className="crud-note"><b>Local CRUD record</b><span>Changes persist after a refresh through the browser’s localStorage API.</span></div>
                </aside>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
