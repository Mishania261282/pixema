import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY ?? '';

export const omdbClient = axios.create({
  baseURL: 'https://omdbapi.com',
  params: {
    apikey: API_KEY,
    r: 'json',
  },
});

export async function searchMovies(query: string, page = 1, type?: 'movie' | 'series') {
  const { data } = await omdbClient.get('', {
    params: {
      s: query,
      page,
      ...(type ? { type } : {}),
    },
  });
  return data;
}

export async function getMovieById(imdbId: string) {
  const { data } = await omdbClient.get('', {
    params: {
      i: imdbId,
      plot: 'full',
    },
  });
  return data;
}
