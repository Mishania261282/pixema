import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { fetchMovieDetails, toggleFavorite } from '../store/moviesSlice';
import type { AppDispatch, RootState } from '../store/store';
import { FavButton, MovieMeta, StatusText } from '../styles/ui';

const BackLink = styled(Link)`
  color: ${({ theme }) => theme.accent};
  text-decoration: none;
`;

const DetailsLayout = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin-top: 16px;
`;

const DetailsPoster = styled.img`
  max-width: 300px;
  border-radius: 10px;
`;

export default function MoviePage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { selectedMovie, favorites, loading, error } = useSelector(
    (state: RootState) => state.movies,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieDetails(id));
    }
  }, [dispatch, id]);

  if (loading) return <StatusText>Loading...</StatusText>;
  if (error) return <StatusText $error>{error}</StatusText>;
  if (!selectedMovie) return null;

  const isFavorite = favorites.some((fav) => fav.imdbID === selectedMovie.imdbID);

  return (
    <article>
      <BackLink to="/">← Back to search</BackLink>
      <DetailsLayout>
        {selectedMovie.Poster !== 'N/A' && (
          <DetailsPoster src={selectedMovie.Poster} alt={selectedMovie.Title} />
        )}
        <div>
          <h1>{selectedMovie.Title}</h1>
          <MovieMeta>
            {selectedMovie.Year} · {selectedMovie.Runtime} · IMDb {selectedMovie.imdbRating}
          </MovieMeta>
          <p>{selectedMovie.Plot}</p>
          <p>
            <strong>Genre:</strong> {selectedMovie.Genre}
          </p>
          <p>
            <strong>Director:</strong> {selectedMovie.Director}
          </p>
          <p>
            <strong>Actors:</strong> {selectedMovie.Actors}
          </p>
          <FavButton
            type="button"
            $active={isFavorite}
            onClick={() =>
              dispatch(
                toggleFavorite({
                  imdbID: selectedMovie.imdbID,
                  Title: selectedMovie.Title,
                  Year: selectedMovie.Year,
                  Type: selectedMovie.Type,
                  Poster: selectedMovie.Poster,
                }),
              )
            }
          >
            {isFavorite ? 'In Favorites' : 'Add to Favorites'}
          </FavButton>
        </div>
      </DetailsLayout>
    </article>
  );
}
