import '@mui/material/styles';

declare module '@mui/material/styles' {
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

  interface CustomTokens {
    radius?: {
      xs?: string;
      sm?: string;
      md?: string;
      lg?: string;
      xl?: string;
      xxl?: string;
    };
    shadow?: {
      xs?: string;
      sm?: string;
      md?: string;
      lg?: string;
      xl?: string;
      xxl?: string;
    };
  }
  interface Theme {
    custom: typeof CustomTokens;
  }

  interface ThemeOptions {
    custom?: typeof CustomTokens;
  }
  interface CssVarsThemeOptions {
    custom?: typeof customTokens;
  }
}
