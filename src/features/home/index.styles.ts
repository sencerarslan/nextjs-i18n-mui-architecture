import styled from '@emotion/styled';

export const Styled = styled('div')(({}) => ({
  backgroundColor: '#0d1117',
  color: '#f0f6fc',

  '.hero': {
    textAlign: 'center',
    padding: '100px 0 60px',
  },

  '.subtitle': {
    color: '#8b949e',
    marginBottom: 24,
  },

  '.clone-box': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#161b22',
    border: '1px solid #30363d',
    borderRadius: 8,
    padding: '6px 12px',
    width: '100%',
    maxWidth: 600,
    margin: '0 auto 40px',
    transition: 'border-color 0.2s ease',
    '&:hover': {
      borderColor: '#58a6ff',
    },
  },

  '.clone-input': {
    color: '#f0f6fc',
    fontFamily: 'monospace',
    fontSize: 14,
    padding: '6px 8px',
  },

  '.copy-btn': {
    color: '#8b949e',
    '&:hover': {
      color: '#58a6ff',
    },
  },

  '.features': {
    padding: '60px 0 100px',
  },

  '.feature-card': {
    backgroundColor: '#161b22',
    border: '1px solid #30363d',
    borderRadius: 8,
    padding: 24,
    height: '100%',
    transition: 'background-color 0.2s ease, transform 0.2s ease',
    '&:hover': {
      backgroundColor: '#1c2128',
      transform: 'translateY(-4px)',
    },
    h6: {
      fontWeight: 600,
      marginBottom: 8,
      color: '#f0f6fc',
    },
    p: {
      color: '#8b949e',
      lineHeight: 1.6,
    },
  },

  '@media (max-width: 900px)': {
    '.hero': {
      padding: '80px 0 40px',
    },
    '.features': {
      padding: '40px 0 80px',
    },
  },
}));
