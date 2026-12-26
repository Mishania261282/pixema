import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/moviesSlice';
import type { AppDispatch, RootState } from '../store/store';
import {
  FavButton,
  MovieCard,
  MovieInfo,
  MovieMeta,
  MoviesGrid,
  MovieTitle,
  PosterFallback,
  PosterLink,
  StatusText,
} from '../styles/ui';

export default function FavoritesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const favorites = useSelector((state: RootState) => state.movies.favorites);

  if (favorites.length === 0) {
    return <StatusText>No favorite movies yet.</StatusText>;
  }

  return (
    <MoviesGrid>
      {favorites.map((movie) => (
        <MovieCard key={movie.imdbID}>
          <PosterLink to={`/movie/${movie.imdbID}`}>
            {movie.Poster !== 'N/A' ? (
              <img src={movie.Poster} alt={movie.Title} />
            ) : (
              <PosterFallback>No poster</PosterFallback>
            )}
          </PosterLink>
          <MovieInfo>
            <MovieTitle to={`/movie/${movie.imdbID}`}>{movie.Title}</MovieTitle>
            <MovieMeta>
              {movie.Year} · {movie.Type}
            </MovieMeta>
            <FavButton
              type="button"
              $active
              onClick={() => dispatch(toggleFavorite(movie))}
            >
              Remove
            </FavButton>
          </MovieInfo>
        </MovieCard>
      ))}
    </MoviesGrid>
  );
}
