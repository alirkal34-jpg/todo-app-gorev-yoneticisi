export type EpisodeCategory =
  | "Technology"
  | "Science"
  | "Business"
  | "History"
  | "Psychology"
  | "Health"
  | "Culture"
  | "Design"
  | "Philosophy";

export type CoverTone =
  | "violet"
  | "indigo"
  | "teal"
  | "orange"
  | "red"
  | "magenta"
  | "cyan"
  | "amber";

export interface Episode {
  id: string;
  title: string;
  description: string;
  category: EpisodeCategory;
  durationMinutes: number;
  series: string;
  host: string;
  published: string;
  audioUrl: string;
  coverTone: CoverTone;
  tags: string[];
  featured?: boolean;
}

export type QueueStatus = "queued" | "listening" | "finished";
export type QueuePriority = "low" | "normal" | "high";

export interface QueueItem extends Episode {
  queueId: string;
  status: QueueStatus;
  priority: QueuePriority;
  note: string;
  addedAt: string;
  custom: boolean;
}

export interface CustomEpisodeInput {
  title: string;
  category: EpisodeCategory;
  durationMinutes: number;
  note?: string;
}
