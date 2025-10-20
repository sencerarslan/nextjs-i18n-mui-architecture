import { darken, lighten } from "@mui/material/styles";

export function generateColorScale(mainColor: string) {
  return {
    // Core scale
    10: lighten(mainColor, 0.92),
    20: lighten(mainColor, 0.85),
    30: lighten(mainColor, 0.74),
    40: lighten(mainColor, 0.62),
    50: lighten(mainColor, 0.52),
    100: lighten(mainColor, 0.37),
    200: lighten(mainColor, 0.26),
    300: lighten(mainColor, 0.12),
    400: lighten(mainColor, 0.06),
    500: mainColor,
    600: darken(mainColor, 0.06),
    700: darken(mainColor, 0.12),
    800: darken(mainColor, 0.18),
    900: darken(mainColor, 0.24),
    1000: darken(mainColor, 0.37),
    1100: darken(mainColor, 0.42),
    1200: darken(mainColor, 0.55),
    1300: darken(mainColor, 0.64),
    1400: darken(mainColor, 0.72),
  };
}
