import type { Metadata, Viewport } from "next";
import { AppProviders } from "./components/AppProviders";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  title: {
    default: "POD.AI — Listen beyond the feed",
    template: "%s · POD.AI",
  },
  description: "A personal podcast workspace for discovering, organizing and listening to ideas that matter.",
  keywords: ["podcast", "audio", "discovery", "listening library", "POD.AI"],
  openGraph: {
    title: "POD.AI — Listen beyond the feed",
    description: "Discover, organize and listen to ideas that matter.",
    type: "website",
    images: ["/podai-social-preview.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "POD.AI — Listen beyond the feed",
    description: "Discover, organize and listen to ideas that matter.",
    images: ["/podai-social-preview.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#09060f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
