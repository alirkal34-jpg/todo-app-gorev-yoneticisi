import type { Metadata } from "next";
import { HomeContent } from "./components/HomeContent";

export const metadata: Metadata = {
  title: "Listen beyond the feed",
  description: "A personal podcast workspace for discovering, organizing and listening to ideas that matter.",
};

export default function Home() {
  return <HomeContent />;
}
