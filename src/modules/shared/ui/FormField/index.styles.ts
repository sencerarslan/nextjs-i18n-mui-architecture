import styled from '@emotion/styled';

export const Styled = styled('div')(() => ({
  '.MuiOutlinedInput-root': {
    backgroundColor: '#0d1117',
    color: '#f0f6fc',
    borderRadius: 6,
    '& fieldset': {
      borderColor: '#30363d',
    },
    '&:hover fieldset': {
      borderColor: '#8b949e',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#58a6ff',
      boxShadow: '0 0 0 0px #58a6ff',
    },
  },

  '.MuiInputLabel-root': {
    color: '#8b949e',
    '&.Mui-focused': {
      color: '#58a6ff',
    },
  },

  '.MuiInputBase-input': {
    color: '#f0f6fc',
    fontSize: 14,
    '&::placeholder': {
      color: '#8b949e',
      opacity: 0.8,
    },
  },

  '.MuiSelect-icon': {
    color: '#f0f6fc',
  },

  '.MuiFormHelperText-root': {
    color: '#8b949e',
    marginLeft: 4,
  },

  '.Mui-error': {
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#f85149',
    },
    '& .MuiFormHelperText-root': {
      color: '#f85149',
    },
  },
}));
