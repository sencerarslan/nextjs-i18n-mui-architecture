import '@/app/globals.css';
import Layout from '@/app/layouts/Layout';
import AppProviders from '@/app/providers/AppProviders';
import ClientIntlProvider from '@/i18n/ClientIntlProvider';
import { routing } from '@/i18n/routing';
import AppTheme from '@/theme';
import { CssBaseline } from '@mui/material';
import { Locale, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  params: Promise<{ locale: Locale }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <AppTheme>
          <CssBaseline />
          <AppProviders>
            <ClientIntlProvider locale={locale}>
              <Layout>{children}</Layout>
            </ClientIntlProvider>
          </AppProviders>
        </AppTheme>
      </body>
    </html>
  );
}
