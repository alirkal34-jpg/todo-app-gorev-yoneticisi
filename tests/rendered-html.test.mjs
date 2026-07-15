import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("server-renders all POD.AI routes with product content", async () => {
  const expectations = [
    ["../.next/server/app/index.html", /Listen beyond[\s\S]*the/],
    ["../.next/server/app/discover.html", /Find your next/],
    ["../.next/server/app/library.html", /My Library/],
  ];

  for (const [path, pattern] of expectations) {
    const html = await readFile(new URL(path, import.meta.url), "utf8");
    assert.match(html, /POD[\s\S]*\.AI/);
    assert.match(html, pattern);
    assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton|codex-preview/i);
  }
});

test("keeps the JavaScript project requirements visible in the implementation", async () => {
  const [libraryProvider, libraryPage, discoverPage, player] = await Promise.all([
    readFile(new URL("../app/components/LibraryProvider.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/library/LibraryContent.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/discover/DiscoverContent.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AudioPlayerProvider.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(libraryProvider, /localStorage\.setItem/);
  assert.match(libraryProvider, /createCustomEpisode/);
  assert.match(libraryProvider, /updateQueueItem/);
  assert.match(libraryProvider, /removeQueueItem/);
  assert.match(libraryPage, /Save changes/);
  assert.match(libraryPage, /Delete/);
  assert.match(discoverPage, /useMemo/);
  assert.match(discoverPage, /setCategory/);
  assert.match(player, /<audio/);
  assert.match(player, /onTimeUpdate/);

  await Promise.all(
    Array.from({ length: 12 }, (_, index) =>
      access(new URL(`../public/audio/${index + 1}.mp3`, import.meta.url)),
    ),
  );
});
