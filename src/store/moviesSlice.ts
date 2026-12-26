import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { getMovieById, searchMovies } from '../api/omdbApi';

export interface MovieShort {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export interface MovieDetails extends MovieShort {
  Plot: string;
  Genre: string;
  Director: string;
  Actors: string;
  Runtime: string;
  imdbRating: string;
}

interface MoviesState {
  items: MovieShort[];
  totalResults: number;
  selectedMovie: MovieDetails | null;
  favorites: MovieShort[];
  query: string;
  page: number;
  loading: boolean;
  error: string | null;
}

const FAVORITES_KEY = 'pixema_favorites';

function loadFavorites(): MovieShort[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? (JSON.parse(raw) as MovieShort[]) : [];
  } catch {
    return [];
  }
}

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (
    { query, page = 1, type }: { query: string; page?: number; type?: 'movie' | 'series' },
    { rejectWithValue },
  ) => {
    const data = await searchMovies(query, page, type);
    if (data.Response === 'False') {
      return rejectWithValue(data.Error || 'Movies not found');
    }
    return {
      items: data.Search as MovieShort[],
      totalResults: Number(data.totalResults || 0),
      query,
      page,
    };
  },
);

export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchMovieDetails',
  async (imdbId: string, { rejectWithValue }) => {
    const data = await getMovieById(imdbId);
    if (data.Response === 'False') {
      return rejectWithValue(data.Error || 'Movie details not found');
    }
    return data as MovieDetails;
  },
);

const initialState: MoviesState = {
  items: [],
  totalResults: 0,
  selectedMovie: null,
  favorites: loadFavorites(),
  query: 'Batman',
  page: 1,
  loading: false,
  error: null,
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<MovieShort>) {
      const exists = state.favorites.some((item) => item.imdbID === action.payload.imdbID);
      state.favorites = exists
        ? state.favorites.filter((item) => item.imdbID !== action.payload.imdbID)
        : [action.payload, ...state.favorites];
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.items =
          action.payload.page > 1
            ? [...state.items, ...action.payload.items]
            : action.payload.items;
        state.totalResults = action.payload.totalResults;
        state.query = action.payload.query;
        state.page = action.payload.page;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Request failed';
      })
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedMovie = action.payload;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Request failed';
      });
  },
});

export const { toggleFavorite } = moviesSlice.actions;
export default moviesSlice.reducer;
