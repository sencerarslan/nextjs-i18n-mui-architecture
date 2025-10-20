import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    colors: {
      blue: Record<number | string, string>;
      green: Record<number | string, string>;
      red: Record<number | string, string>;
      orange: Record<number | string, string>;
      neutrals: Record<number | string, string>;
    };
  }
  interface PaletteOptions {
    colors?: {
      blue?: Record<number | string, string>;
      green?: Record<number | string, string>;
      red?: Record<number | string, string>;
      orange?: Record<number | string, string>;
      neutrals?: Record<number | string, string>;
    };
  }
  interface Theme {
    custom: typeof custom;
  }
  interface ThemeOptions {
    custom?: typeof custom;
  }
}
