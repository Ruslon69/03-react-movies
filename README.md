# Movie Search

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)

A movie search application built as individual coursework in the GoIT React.js + Next.js 5.0 course. Search TMDB and open a movie to view its overview, release date and rating.

**[Live demo](https://03-react-movies-liart-beta.vercel.app/)** · **[Source code](https://github.com/Ruslon69/03-react-movies)**

## Features

- Search by movie title, with validation for empty queries.
- Display movie posters and a fallback for missing images.
- Show loading, request error and no-results feedback.
- Open movie details in a portal modal; close it with Escape, the close button or the backdrop.
- Prevent an older search response from replacing newer results.

## Technologies

React, TypeScript, Vite, CSS Modules, native Fetch API, TMDB REST API and Sonner notifications.

## Coursework contribution

Implemented typed components, the search service, state management, conditional feedback and modal interactions using the GoIT starter and its supplied component styles. This is an educational project developed with AI assistance, rather than a commercial product.

## Run locally

```bash
npm ci
cp .env.example .env.local
```

Set `VITE_TMDB_TOKEN` in `.env.local` to your own TMDB API read access token, then run:

```bash
npm run dev
```

Vite includes `VITE_` variables in the browser bundle. Use a token intended for client-side TMDB access; never put server secrets in these variables. Environment files are ignored by Git.

## Checks and production build

```bash
npm run lint
npm run build
npm run preview
```

The production build is generated in `dist/`. The public demo is hosted on Vercel.

## Credits

The starter structure and component styles are supplied by GoIT. Movie information and images are supplied by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.
