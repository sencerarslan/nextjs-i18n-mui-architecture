'use client';

import { LinkedIn } from '@mui/icons-material';
import { Box, Container, Link, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Styled } from './index.styles';

export default function Footer() {
  const t = useTranslations('component.footer');

  return (
    <Styled>
      <Container maxWidth="lg" className="footer-container">
        <Typography variant="body2" className="license">
          © {new Date().getFullYear()} {t('license')}
        </Typography>

        <Box className="social">
          <Typography variant="body2">{t('contactVia')}</Typography>
          <Link
            href="https://www.linkedin.com/in/sencerarslan/"
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin"
          >
            <LinkedIn fontSize="small" />
            <span>{t('linkedin')}</span>
          </Link>
        </Box>
      </Container>
    </Styled>
  );
}
