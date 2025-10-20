'use client';

import CheckIcon from '@mui/icons-material/Check';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Container, IconButton, InputBase, Typography } from '@mui/material';
import Grid from '@mui/material/GridLegacy';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Styled } from './index.styles';

export default function HomeFeature() {
  const t = useTranslations('features.home');
  const repoUrl = 'https://github.com/sencerarslan/nextjs-i18n-mui-architecture.git';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(repoUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const features = t.raw('items') as { title: string; desc: string }[];

  return (
    <Styled>
      <section className="hero">
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            {t('title')}
          </Typography>
          <Typography variant="h6" className="subtitle">
            {t('subtitle')}
          </Typography>

          <div className="clone-box">
            <InputBase className="clone-input" value={repoUrl} readOnly sx={{ flex: 1 }} />
            <IconButton className="copy-btn" onClick={handleCopy}>
              {copied ? <CheckIcon /> : <ContentCopyIcon />}
            </IconButton>
          </div>
        </Container>
      </section>

      <section className="features">
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {features.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.title}>
                <div className="feature-card">
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography variant="body2">{item.desc}</Typography>
                </div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </section>
    </Styled>
  );
}
