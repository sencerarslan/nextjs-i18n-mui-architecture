'use client';

import { ThemeProvider, extendTheme } from '@mui/material/styles';
import 'material-symbols';
import * as React from 'react';
import components from './components';
import { colorTokens, customTokens, shapeTokens, typographyTokens } from './tokens';

interface AppThemeProps {
  children: React.ReactNode;
}

export default function AppTheme(props: AppThemeProps): React.JSX.Element {
  const { children } = props;

  const theme = React.useMemo(() => {
    return extendTheme({
      cssVarPrefix: 'mui',
      colorSchemes: {
        light: {
          palette: colorTokens,
        },
      },
      typography: typographyTokens,
      shape: shapeTokens,
      components,
      custom: customTokens,
    });
  }, []);

  return (
    <ThemeProvider theme={theme} disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
