import type { Preview } from "@storybook/react";
import React from "react";
import { ThemeProvider } from "styled-components";
import { GlobalStyles, theme } from "../src/styles/theme";

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <div style={{ padding: 16 }}>
          <Story />
        </div>
      </ThemeProvider>
    )
  ]
};
export default preview;
