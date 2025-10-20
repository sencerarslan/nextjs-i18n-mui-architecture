import { createTheme, TypographyVariantsOptions } from "@mui/material";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  weight: "variable",
  subsets: ["latin"],
  display: "swap",
});

const defaultTheme = createTheme();

const typographyTokens: TypographyVariantsOptions = {
  fontFamily: outfit.style.fontFamily,
  h1: {
    fontSize: defaultTheme.typography.pxToRem(70),
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: defaultTheme.typography.pxToRem(58),
    fontWeight: 600,
    lineHeight: 1.2,
  },
  h3: {
    fontSize: defaultTheme.typography.pxToRem(46),
    fontWeight: 600,
    lineHeight: 1.2,
  },
  h4: {
    fontSize: defaultTheme.typography.pxToRem(36),
    fontWeight: 600,
    lineHeight: 1.5,
  },
  h5: {
    fontSize: defaultTheme.typography.pxToRem(30),
    fontWeight: 600,
  },
  h6: {
    fontSize: defaultTheme.typography.pxToRem(22),
    fontWeight: 600,
  },
  subtitle1: {
    fontSize: defaultTheme.typography.pxToRem(18),
  },
  subtitle2: {
    fontSize: defaultTheme.typography.pxToRem(16),
    fontWeight: 500,
  },
  body1: {
    fontSize: defaultTheme.typography.pxToRem(14),
  },
  body2: {
    fontSize: defaultTheme.typography.pxToRem(12),
    fontWeight: 400,
  },
  caption: {
    fontSize: defaultTheme.typography.pxToRem(12),
    fontWeight: 400,
  },
  overline: {
    fontSize: defaultTheme.typography.pxToRem(12),
    fontWeight: 400,
  },
};

export default typographyTokens;
