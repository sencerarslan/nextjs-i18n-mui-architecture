import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const Styled = styled(Box)(({}) => ({
  backgroundColor: '#0d1117',
  color: '#8b949e',
  paddingBlock: 24,
  marginTop: 'auto',

  '.footer-container': {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    rowGap: 8,
  },

  '.license': {
    fontSize: 13,
    color: '#8b949e',
  },

  '.social': {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 13,
    color: '#f0f6fc',
  },

  '.linkedin': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    textDecoration: 'none',
    color: '#58a6ff',
    fontWeight: 500,
    transition: 'opacity 0.2s ease',
    '&:hover': {
      opacity: 0.8,
    },
    '& svg': {
      width: 18,
      height: 18,
    },
  },

  '@media (max-width: 600px)': {
    '.footer-container': {
      flexDirection: 'column',
      textAlign: 'center',
    },
  },
}));
