import { useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import FavoritesPage from './pages/FavoritesPage';
import HomePage from './pages/HomePage';
import MoviePage from './pages/MoviePage';
import { darkTheme, GlobalStyle, lightTheme } from './styles/theme';
import { Button } from './styles/ui';

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

const Brand = styled(NavLink)`
  font-size: 22px;
  font-weight: 700;
  color: ${({ theme }) => theme.accent};
  text-decoration: none;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 16px;

  a {
    color: inherit;
    text-decoration: none;
  }

  a.active {
    color: ${({ theme }) => theme.accent};
    font-weight: 600;
  }
`;

const Container = styled.main`
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px;
`;

export default function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Header>
        <Brand to="/">pixema</Brand>
        <Nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/favorites">Favorites</NavLink>
          <Button type="button" onClick={() => setIsDark((prev) => !prev)}>
            {isDark ? 'Light theme' : 'Dark theme'}
          </Button>
        </Nav>
      </Header>
      <Container>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/movie/:id" element={<MoviePage />} />
        </Routes>
      </Container>
    </ThemeProvider>
  );
}
