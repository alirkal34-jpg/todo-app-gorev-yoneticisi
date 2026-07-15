# POD.AI Web Experience

A responsive podcast discovery and listening-library prototype built for the
JavaScript web development project. It extends the visual language and product
concept of the POD.AI mobile application into a desktop-first web experience.

## Features

- React component architecture with Home, Discover and My Library routes
- Search, category filters and result sorting
- Persistent mini audio player with local MP3 samples
- Create, read, update and delete operations backed by `localStorage`
- Responsive layouts, keyboard focus styles and reduced-motion support
- Social preview metadata and an original POD.AI preview asset

The project intentionally has no backend. Library records are stored only in
the current browser, matching the assignment's allowance for `localStorage`.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify

```bash
npm run lint
npm test
```

`npm test` creates a production build, checks all three routes and verifies the
required CRUD, persistence, filtering and audio implementation surfaces.

## Deploy

Push the folder to a public GitHub repository and connect the repository to
Netlify. The included `netlify.toml` uses `npm run build`; Netlify's Next.js
runtime handles the application output. No environment variables or database
configuration are required.
