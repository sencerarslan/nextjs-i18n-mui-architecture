'use client';

import FormField from '@/modules/shared/ui/FormField';
import { Button } from '@mui/material';
import Grid from '@mui/material/GridLegacy';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { Styled } from './index.styles';

export default function ContactForm() {
  const t = useTranslations('component.contactForm');

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    phone: '',
    subject: '',
    content: '',
  });

  const handleChange =
    (key: keyof typeof formData) => (event: React.ChangeEvent<HTMLInputElement>) => {
      setFormData({ ...formData, [key]: event.target.value });
    };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <Styled>
      <form className="form" onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormField
              label={t('labels.name')}
              value={formData.name}
              onChange={handleChange('name')}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormField
              label={t('labels.surname')}
              value={formData.surname}
              onChange={handleChange('surname')}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormField
              label={t('labels.email')}
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormField
              label={t('labels.phone')}
              type="tel"
              value={formData.phone}
              onChange={handleChange('phone')}
            />
          </Grid>

          <Grid item xs={12}>
            <FormField
              label={t('labels.subject')}
              select
              value={formData.subject}
              onChange={handleChange('subject')}
              options={[
                { label: t('placeholders.selectSubject'), value: '' },
                { label: t('subjects.support'), value: 'support' },
                { label: t('subjects.feedback'), value: 'feedback' },
                { label: t('subjects.collaboration'), value: 'collaboration' },
                { label: t('subjects.other'), value: 'other' },
              ]}
            />
          </Grid>

          <Grid item xs={12}>
            <FormField
              label={t('labels.content')}
              multiline
              minRows={5}
              value={formData.content}
              onChange={handleChange('content')}
            />
          </Grid>

          <Grid item xs={12}>
            <div className="actions">
              <Button type="submit" variant="contained" className="submit">
                {t('actions.send')}
              </Button>
              <Button type="reset" variant="text" className="reset">
                {t('actions.clear')}
              </Button>
            </div>
          </Grid>
        </Grid>
      </form>
    </Styled>
  );
}
