import { createGlobalStyle } from "styled-components";

export const theme = {
  colors: {
    primary: "#2563eb",
    primaryText: "#ffffff",
    surface: "#ffffff",
    surfaceAlt: "#f5f7fb",
    text: "#0f172a",
    border: "#e2e8f0",
    focus: "#9333ea"
  },
  radius: "1rem"
} as const;

export const GlobalStyles = createGlobalStyle`
  :root {
    color-scheme: light;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Noto Sans, Ubuntu, Cantarell, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji";
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.surfaceAlt};
  }
  :focus-visible { outline: 3px solid ${({ theme }) => theme.colors.focus}; outline-offset: 2px; }
`;
