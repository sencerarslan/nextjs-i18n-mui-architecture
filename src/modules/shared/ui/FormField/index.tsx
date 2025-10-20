'use client';

import { MenuItem, TextField, TextFieldProps } from '@mui/material';
import React from 'react';
import { Styled } from './index.styles';

export interface Option {
  label: string;
  value: string | number;
}

export interface FormFieldProps extends Omit<TextFieldProps, 'variant'> {
  options?: Option[];
  type?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  options = [],
  select = false,
  multiline = false,
  error = false,
  helperText,
  ...props
}) => {
  return (
    <Styled>
      <TextField
        fullWidth
        variant="outlined"
        select={select}
        multiline={multiline}
        error={error}
        helperText={helperText}
        {...props}
      >
        {select &&
          options.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
      </TextField>
    </Styled>
  );
};

export default FormField;
