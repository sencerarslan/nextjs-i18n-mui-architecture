import { Box, LinearProgress } from '@mui/material';

export default function Loading() {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 9999,
      }}
    >
      <LinearProgress color="secondary" />
    </Box>
  );
}
