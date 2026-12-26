import { createGlobalStyle, type DefaultTheme } from 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    border: string;
    accent: string;
    btnSecondary: string;
    error: string;
  }
}

export const darkTheme: DefaultTheme = {
  bg: '#0f1115',
  surface: '#171a21',
  text: '#f4f5f7',
  muted: '#9ca3af',
  border: 'rgba(128, 128, 128, 0.25)',
  accent: '#7b61ff',
  btnSecondary: '#323537',
  error: '#ff6b6b',
};

export const lightTheme: DefaultTheme = {
  bg: '#f5f6f8',
  surface: '#ffffff',
  text: '#16181d',
  muted: '#5c6270',
  border: 'rgba(128, 128, 128, 0.25)',
  accent: '#7b61ff',
  btnSecondary: '#4b5563',
  error: '#d93838',
};

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: system-ui, -apple-system, sans-serif;
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
  }
`;
