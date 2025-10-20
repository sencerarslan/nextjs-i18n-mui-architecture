import React from "react";
import type { Decorator, Preview } from "@storybook/nextjs";
import AppTheme from "../src/theme";

const withTheme: Decorator = (Story) => {
  return React.createElement(AppTheme, null, React.createElement(Story));
};

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
    options: {
      storySort: {
        order: ["Welcome", "Components", "Atoms", "Molecules"],
      },
    },
  },
  decorators: [withTheme],
  tags: [],
};

export default preview;
