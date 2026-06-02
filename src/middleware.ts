import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Capture les chemins localisés, à l'exception des dossiers système comme _next et des fichiers statiques (images, public)
  matcher: [
    // Détecte la page d'accueil
    '/',
    // Détecte les routes avec une locale
    '/(fr|en|es|pt|ja)/:path*',
    // Exclut les fichiers statiques de la localisation
    '/((?!_next|_vercel|.*\\..*).*)'
  ]
};
