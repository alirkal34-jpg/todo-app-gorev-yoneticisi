"use client";

import {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Episode } from "../interfaces/episode";

interface AudioPlayerContextValue {
  currentEpisode: Episode | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playEpisode: (episode: Episode) => void;
  togglePlayback: () => void;
  seek: (seconds: number) => void;
  skip: (seconds: number) => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

export function AudioPlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const value = useMemo<AudioPlayerContextValue>(() => ({
    currentEpisode,
    isPlaying,
    currentTime,
    duration,
    playEpisode(episode) {
      const audio = audioRef.current;
      if (!audio) return;
      if (currentEpisode?.id === episode.id) {
        if (audio.paused) {
          void audio.play();
        } else {
          audio.pause();
        }
        return;
      }
      setCurrentEpisode(episode);
      setCurrentTime(0);
      setDuration(episode.durationMinutes * 60);
      audio.src = episode.audioUrl;
      audio.currentTime = 0;
      void audio.play().catch(() => setIsPlaying(false));
    },
    togglePlayback() {
      const audio = audioRef.current;
      if (!audio || !currentEpisode) return;
      if (audio.paused) void audio.play();
      else audio.pause();
    },
    seek(seconds) {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = Math.max(0, Math.min(seconds, audio.duration || duration));
    },
    skip(seconds) {
      const audio = audioRef.current;
      if (!audio) return;
      audio.currentTime = Math.max(0, Math.min(audio.currentTime + seconds, audio.duration || duration));
    },
  }), [currentEpisode, currentTime, duration, isPlaying]);

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
      />
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const context = useContext(AudioPlayerContext);
  if (!context) throw new Error("useAudioPlayer must be used within AudioPlayerProvider");
  return context;
}
