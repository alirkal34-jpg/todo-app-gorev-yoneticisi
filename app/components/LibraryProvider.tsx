"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { episodes } from "../data/episodes";
import type {
  CustomEpisodeInput,
  Episode,
  QueueItem,
} from "../interfaces/episode";

const STORAGE_KEY = "podai-listening-queue-v1";

const defaultQueue: QueueItem[] = [
  {
    ...episodes[3],
    queueId: "welcome-stoicism",
    status: "listening",
    priority: "high",
    note: "Continue from the section about control and attention.",
    addedAt: "2026-07-14T09:00:00.000Z",
    custom: false,
  },
  {
    ...episodes[5],
    queueId: "welcome-attention",
    status: "queued",
    priority: "normal",
    note: "Compare the product ethics segment with the AI episode.",
    addedAt: "2026-07-13T14:30:00.000Z",
    custom: false,
  },
];

interface LibraryContextValue {
  queue: QueueItem[];
  hydrated: boolean;
  toast: string;
  addEpisode: (episode: Episode) => void;
  createCustomEpisode: (input: CustomEpisodeInput) => QueueItem;
  updateQueueItem: (queueId: string, changes: Partial<QueueItem>) => void;
  removeQueueItem: (queueId: string) => void;
  hasEpisode: (episodeId: string) => boolean;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `podai-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = useState<QueueItem[]>(defaultQueue);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setQueue(parsed);
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      } finally {
        setHydrated(true);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
    }
  }, [hydrated, queue]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const value = useMemo<LibraryContextValue>(() => ({
    queue,
    hydrated,
    toast,
    addEpisode(episode) {
      if (queue.some((item) => item.id === episode.id)) {
        setToast("This episode is already in your library.");
        return;
      }
      const next: QueueItem = {
        ...episode,
        queueId: createId(),
        status: "queued",
        priority: "normal",
        note: "",
        addedAt: new Date().toISOString(),
        custom: false,
      };
      setQueue((items) => [next, ...items]);
      setToast("Added to My Library.");
    },
    createCustomEpisode(input) {
      const next: QueueItem = {
        id: `custom-${createId()}`,
        queueId: createId(),
        title: input.title.trim(),
        description: "A custom listening brief created in the POD.AI Topic Lab.",
        category: input.category,
        durationMinutes: input.durationMinutes,
        series: "My Topic Lab",
        host: "POD.AI Brief",
        published: "Just now",
        audioUrl: "/audio/12.mp3",
        coverTone: "magenta",
        tags: [input.category, "Custom"],
        status: "queued",
        priority: "normal",
        note: input.note?.trim() ?? "",
        addedAt: new Date().toISOString(),
        custom: true,
      };
      setQueue((items) => [next, ...items]);
      setToast("Listening brief created and saved locally.");
      return next;
    },
    updateQueueItem(queueId, changes) {
      setQueue((items) => items.map((item) => (
        item.queueId === queueId ? { ...item, ...changes } : item
      )));
      setToast("Library item updated.");
    },
    removeQueueItem(queueId) {
      setQueue((items) => items.filter((item) => item.queueId !== queueId));
      setToast("Removed from My Library.");
    },
    hasEpisode(episodeId) {
      return queue.some((item) => item.id === episodeId);
    },
  }), [hydrated, queue, toast]);

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error("useLibrary must be used within LibraryProvider");
  return context;
}
