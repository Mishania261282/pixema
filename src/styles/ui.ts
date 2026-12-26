import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const Button = styled.button`
  padding: 10px 14px;
  border-radius: 8px;
  border: none;
  background: ${({ theme }) => theme.accent};
  color: #ffffff;
  cursor: pointer;
`;

export const FavButton = styled(Button)<{ $active?: boolean }>`
  margin-top: auto;
  background: ${({ theme, $active }) => ($active ? theme.accent : theme.btnSecondary)};
`;

export const MoviesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
`;

export const MovieCard = styled.article`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.surface};
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
`;

export const PosterLink = styled(Link)`
  display: block;

  img {
    width: 100%;
    height: 290px;
    object-fit: cover;
    display: block;
  }
`;

export const PosterFallback = styled.div`
  width: 100%;
  height: 290px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.muted};
`;

export const MovieInfo = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

export const MovieTitle = styled(Link)`
  color: inherit;
  font-weight: 600;
  text-decoration: none;
`;

export const MovieMeta = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
`;

export const StatusText = styled.p<{ $error?: boolean }>`
  color: ${({ theme, $error }) => ($error ? theme.error : theme.text)};
`;
