import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  // Une liste de toutes les langues prises en charge
  locales: ['fr', 'en', 'es', 'pt', 'ja'],
  // Utilisé lorsqu'aucun locale ne correspond
  defaultLocale: 'fr',
  localePrefix: 'always'
});

// Wrappers légers autour des API de navigation de Next.js
export const {Link, redirect, usePathname, useRouter} = createNavigation(routing);
