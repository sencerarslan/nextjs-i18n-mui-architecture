import '@emotion/react';
import type { CustomTokens, Theme as MuiTheme } from '@mui/material/styles';

declare module '@emotion/react' {
  export interface Theme extends MuiTheme {
    custom?: CustomTokens;
  }
}
