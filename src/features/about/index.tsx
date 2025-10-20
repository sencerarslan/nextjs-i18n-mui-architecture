'use client';

import { Button, Container, Typography } from '@mui/material';
import Grid from '@mui/material/GridLegacy';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Styled } from './index.styles';

export default function AboutFeature() {
  const router = useRouter();
  const t = useTranslations('features.about');

  const handleContactClick = () => {
    router.push('/contact');
  };

  return (
    <Styled>
      {/* Hero Section */}
      <section className="hero">
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            {t('hero.title')}
          </Typography>
          <Typography variant="h6" className="subtitle">
            {t('hero.subtitle')}
          </Typography>
        </Container>
      </section>

      {/* Project Purpose */}
      <section className="content">
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                {t('purpose.title')}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {t('purpose.content')}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                {t('technologies.title')}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {t('technologies.content')}
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </section>

      {/* Folder Structure Overview */}
      <section className="structure">
        <Container maxWidth="md">
          <Typography variant="h5" fontWeight={600} gutterBottom>
            {t('structure.title')}
          </Typography>

          <Typography variant="body2" component="pre" className="code-block">
            {t('structure.code')}
          </Typography>
        </Container>
      </section>

      {/* Design Philosophy */}
      <section className="content">
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                {t('design.featureBased.title')}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {t('design.featureBased.content')}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                {t('design.importance.title')}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {t('design.importance.content')}
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </section>

      {/* Call To Action */}
      <section className="cta">
        <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            {t('cta.text')}
          </Typography>
          <Button variant="contained" color="primary" size="large" onClick={handleContactClick}>
            {t('cta.button')}
          </Button>
        </Container>
      </section>
    </Styled>
  );
}
