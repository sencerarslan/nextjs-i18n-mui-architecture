import styled from '@emotion/styled';

export const Styled = styled('div')(({}) => ({
  paddingBlock: 48,

  '.contact': {
    paddingBlock: 24,
  },

  '.card': {
    backgroundColor: '#161b22',
    border: '1px solid #30363d',
    borderRadius: 12,
    padding: 24,
    boxShadow: 'none',
  },

  '.title': {
    fontWeight: 700,
  },

  '.subtitle': {
    color: '#8b949e',
    marginBottom: 16,
  },

  '@media (max-width: 600px)': {
    paddingBlock: 24,
    '.card': {
      padding: 16,
    },
  },
}));
