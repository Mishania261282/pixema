# Pixema

A movie and series search web application built with React, TypeScript, Redux Toolkit, and the OMDb API.

## Live Demo

- GitHub Pages: copy the link from Settings -> Pages

## Features

- Search movies and TV series by title with type filtering (`All types`, `Movies`, `Series`).
- Pagination with the `Show more` button.
- Movie details page with poster, plot, genre, director, cast, runtime, and IMDb rating.
- Favorites list saved in `localStorage`.
- Dark and light theme toggle.
- Hash-based routing (`HashRouter`) for GitHub Pages compatibility.

## Tech Stack

- React
- TypeScript
- Vite
- Redux Toolkit & React Redux
- React Router
- Axios
- OMDb API

## Run Locally

1. Clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the project root with your own OMDb API key:
   ```env
   VITE_OMDB_API_KEY=your_api_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```
