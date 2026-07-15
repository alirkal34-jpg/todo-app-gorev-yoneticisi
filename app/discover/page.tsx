import type { Metadata } from "next";
import { DiscoverContent } from "./DiscoverContent";

export const metadata: Metadata = {
  title: "Discover",
  description: "Search and filter the POD.AI episode catalogue by subject, series and duration.",
};

export default function DiscoverPage() {
  return <DiscoverContent />;
}
