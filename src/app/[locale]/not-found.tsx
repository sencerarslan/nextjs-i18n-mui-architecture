'use client';

import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import { Box, Button, Container, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <Container
      maxWidth='sm'
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        textAlign: 'center',
        gap: 3,
      }}
    >
      <Box>
        <ErrorOutlineIcon sx={{ fontSize: 96, color: 'text.secondary' }} />
      </Box>

      <Typography variant='h3' fontWeight={600}>
        404
      </Typography>

      <Typography variant='h5' color='text.secondary'>
        Sayfa bulunamadı
      </Typography>

      <Typography variant='body1' color='text.secondary' sx={{ maxWidth: 400 }}>
        Aradığınız sayfa mevcut değil ya da taşınmış olabilir. Lütfen ana sayfaya dönmeyi deneyin.
      </Typography>

      <Button
        variant='contained'
        color='primary'
        onClick={() => router.push('/')}
        sx={{ borderRadius: 2, mt: 2 }}
      >
        Ana Sayfaya Dön
      </Button>
    </Container>
  );
}
