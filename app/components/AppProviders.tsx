"use client";

import { AudioPlayerProvider } from "./AudioPlayerProvider";
import { LibraryProvider } from "./LibraryProvider";
import { SiteShell } from "./SiteShell";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LibraryProvider>
      <AudioPlayerProvider>
        <SiteShell>{children}</SiteShell>
      </AudioPlayerProvider>
    </LibraryProvider>
  );
}
