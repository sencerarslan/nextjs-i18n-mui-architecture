import styled from '@emotion/styled';
import { AppBar, Toolbar } from '@mui/material';

export const StyledHeader = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.primary,
  boxShadow: 'none',
  borderBottom: `1px solid ${theme.palette.divider}`,
  top: 0,
  zIndex: 1,
}));

export const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  justifyContent: 'space-between',
});

export const StyledRoot = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',

  '.logo': {
    fontWeight: 600,
    cursor: 'pointer',
    userSelect: 'none',
    color: 'inherit',
    textDecoration: 'none',
  },

  '.nav': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    flex: 1,
    [theme.breakpoints.down('md')]: { display: 'none' },
  },

  '.nav-item': {
    textTransform: 'none',
    fontWeight: 500,
    '&:hover': { color: theme.palette.primary.main },
  },

  '.nav-item.active': {
    color: theme.palette.primary.main,
    fontWeight: 600,
  },

  '.right': {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },

  '.lang-select': {
    minWidth: 80,
    fontWeight: 500,
    [theme.breakpoints.down('md')]: { display: 'none' },
  },

  '.menu-btn': {
    display: 'none',
    [theme.breakpoints.down('md')]: { display: 'inline-flex' },
    color: theme.palette.text.primary,
  },
}));

export const StyledDrawer = styled('div')(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#fff',
  padding: '16px 20px',

  '.drawer-header': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  '.drawer-close': {
    color: '#000',
  },

  '.drawer-divider': {
    margin: '12px 0',
  },

  '.drawer-content, .drawer-nav': {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },

  '.drawer-link': {
    justifyContent: 'flex-start',
    textTransform: 'none',
    fontWeight: 500,
    borderRadius: 8,
    padding: '10px 12px',
    '&.active': {
      color: theme.palette.primary.main,
      fontWeight: 600,
    },
  },
}));
