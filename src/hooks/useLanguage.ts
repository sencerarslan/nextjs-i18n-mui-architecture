'use client';

import { routing } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';

type Locale = (typeof routing.locales)[number];

export function useLanguage() {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const { locales } = routing;

  const changeLanguage = (newLocale: Locale) => {
    if (!locales.includes(newLocale)) {
      return;
    }

    const segments = pathname.split('/');

    if (locales.includes(segments[1] as Locale)) {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }

    const newPath = segments.join('/') || '/';
    router.push(newPath);

    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`;
  };

  return {
    locale: currentLocale as Locale,
    locales,
    changeLanguage,
  };
}
