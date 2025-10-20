import { Locale, NextIntlClientProvider } from 'next-intl';
import { ReactNode } from 'react';

type Props = {
  locale: Locale;
  children: ReactNode;
};

export default async function ClientIntlProvider({ locale, children }: Props) {
  return <NextIntlClientProvider locale={locale}>{children}</NextIntlClientProvider>;
}
