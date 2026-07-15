# POD.AI Web Experience

POD.AI is a responsive podcast discovery and listening-library experience. It
extends the visual language and product concept of the POD.AI mobile application
into a desktop-first web project built with React and Next.js.

## Live Demo

**[Open POD.AI on Netlify](https://podaiweb.netlify.app/)**

## Screenshots

### Home

![POD.AI home page](public/screenshots/podai-home.png)

### Discover

![POD.AI discover page](public/screenshots/podai-discover.png)

### My Library

![POD.AI library page](public/screenshots/podai-library.png)

## Features

- React component architecture with Home, Discover and My Library routes
- Search, category filters and result sorting
- Persistent mini audio player with local MP3 samples
- Create, read, update and delete operations backed by `localStorage`
- Custom listening briefs with editable status, priority and notes
- Responsive layouts, keyboard focus styles and reduced-motion support
- Netlify deployment and social preview metadata

The project intentionally has no backend. Library records are stored only in
the current browser, matching the assignment's allowance for `localStorage`.

## Technologies

- Next.js 16
- React 19
- TypeScript
- Pure CSS
- Browser `localStorage` API
- Netlify

## Assignment Requirements

- [x] Modern JavaScript framework
- [x] Component, page and interface separation
- [x] Pure CSS implementation
- [x] Create operation
- [x] Read/list operation
- [x] Update operation
- [x] Delete operation
- [x] Project screenshots
- [x] Public GitHub repository
- [x] Netlify deployment

## Run Locally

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

## Deployment

The included `netlify.toml` uses `npm run build`. Netlify's Next.js runtime
handles the application output. No environment variables, database or backend
configuration are required.
