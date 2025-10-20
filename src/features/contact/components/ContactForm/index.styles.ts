import styled from '@emotion/styled';

export const Styled = styled('div')(({}) => ({
  '.form': {
    marginTop: 8,
  },

  '.actions': {
    marginTop: 8,
    display: 'flex',
    gap: 12,
    justifyContent: 'flex-end',
  },

  '.submit': {
    textTransform: 'none',
    fontWeight: 600,
    backgroundColor: '#238636',
    '&:hover': {
      backgroundColor: '#2ea043',
    },
  },

  '.reset': {
    textTransform: 'none',
    color: '#c9d1d9',
    '&:hover': {
      color: '#f0f6fc',
      backgroundColor: 'rgba(240, 246, 252, 0.06)',
    },
  },
}));
