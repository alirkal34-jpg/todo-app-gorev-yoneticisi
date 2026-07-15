import type { Metadata } from "next";
import { LibraryContent } from "./LibraryContent";

export const metadata: Metadata = {
  title: "My Library",
  description: "Create, organize, update and manage a personal POD.AI listening queue.",
};

export default function LibraryPage() {
  return <LibraryContent />;
}
