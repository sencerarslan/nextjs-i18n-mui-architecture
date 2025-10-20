import styled from '@emotion/styled';

export const Styled = styled('div')(({}) => ({
  backgroundColor: '#0d1117',
  color: '#f0f6fc',
  display: 'flex',
  flexDirection: 'column',
  gap: '80px',

  '.hero': {
    textAlign: 'center',
    padding: '100px 0 60px',
    backgroundColor: '#161b22',
  },

  '.subtitle': {
    color: '#8b949e',
    marginTop: 8,
    maxWidth: 600,
    marginInline: 'auto',
  },

  '.content': {
    padding: '60px 0',
  },

  '.structure': {
    backgroundColor: '#161b22',
    padding: '60px 0',
  },

  '.code-block': {
    backgroundColor: '#0d1117',
    color: '#f0f6fc',
    padding: '16px 20px',
    border: '1px solid #30363d',
    borderRadius: 8,
    fontFamily: 'monospace',
    whiteSpace: 'pre-wrap',
    fontSize: 13,
    marginTop: 8,
  },

  '.cta': {
    padding: '80px 0',
    backgroundColor: '#161b22',
  },

  '.cta button': {
    textTransform: 'none',
    fontWeight: 600,
    backgroundColor: '#238636',
    '&:hover': {
      backgroundColor: '#2ea043',
    },
  },

  '@media (max-width: 900px)': {
    gap: '60px',
    '.hero': {
      padding: '80px 0 40px',
    },
    '.content, .structure': {
      padding: '40px 0',
    },
  },
}));
