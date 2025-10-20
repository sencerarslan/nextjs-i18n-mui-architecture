'use client';

import { Styled } from '@/features/contact/index.styles';
import { Container, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import ContactForm from './components/ContactForm';

export default function ContactFeature() {
  const t = useTranslations('features.contact');

  return (
    <Styled>
      <Container maxWidth="md">
        <div className="card">
          <Typography variant="h4" className="title" gutterBottom>
            {t('title')}
          </Typography>
          <Typography variant="body1" className="subtitle" gutterBottom>
            {t('subtitle')}
          </Typography>

          <ContactForm />
        </div>
      </Container>
    </Styled>
  );
}
