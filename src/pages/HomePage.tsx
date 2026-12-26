import { useEffect, useState, type FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { fetchMovies, toggleFavorite, type MovieShort } from '../store/moviesSlice';
import type { AppDispatch, RootState } from '../store/store';
import {
  Button,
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

const SearchBar = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 24px;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 220px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface};
  color: ${({ theme }) => theme.text};
`;

const TypeSelect = styled.select`
  padding: 10px 14px;
  border-radius: 8px;
  border: none;
  background: ${({ theme }) => theme.accent};
  color: #ffffff;
  cursor: pointer;
`;

const LoadMoreWrap = styled.div`
  margin-top: 24px;
  text-align: center;
`;

export default function HomePage() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, favorites, totalResults, query, page, loading, error } = useSelector(
    (state: RootState) => state.movies,
  );

  const [searchInput, setSearchInput] = useState(query);
  const [mediaType, setMediaType] = useState<'' | 'movie' | 'series'>('');

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchMovies({ query: 'Batman', page: 1 }));
    }
  }, [dispatch, items.length]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) return;
    dispatch(fetchMovies({ query: trimmed, page: 1, type: mediaType || undefined }));
  };

  const handleLoadMore = () => {
    dispatch(fetchMovies({ query, page: page + 1, type: mediaType || undefined }));
  };

  const isFavorite = (movie: MovieShort) =>
    favorites.some((fav) => fav.imdbID === movie.imdbID);

  return (
    <section>
      <SearchBar onSubmit={handleSubmit}>
        <SearchInput
          type="text"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Search movies or series..."
        />
        <TypeSelect
          value={mediaType}
          onChange={(event) => setMediaType(event.target.value as '' | 'movie' | 'series')}
        >
          <option value="">All types</option>
          <option value="movie">Movies</option>
          <option value="series">Series</option>
        </TypeSelect>
        <Button type="submit">Search</Button>
      </SearchBar>

      {error && <StatusText $error>{error}</StatusText>}

      <MoviesGrid>
        {items.map((movie) => (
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
                $active={isFavorite(movie)}
                onClick={() => dispatch(toggleFavorite(movie))}
              >
                {isFavorite(movie) ? 'In Favorites' : 'Add to Favorites'}
              </FavButton>
            </MovieInfo>
          </MovieCard>
        ))}
      </MoviesGrid>

      {loading && <StatusText>Loading...</StatusText>}

      {!loading && items.length < totalResults && (
        <LoadMoreWrap>
          <Button type="button" onClick={handleLoadMore}>
            Show more ({items.length} / {totalResults})
          </Button>
        </LoadMoreWrap>
      )}
    </section>
  );
}
