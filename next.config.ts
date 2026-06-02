import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true, // Pour faciliter le déploiement sur Vercel/production
  },
};

export default withNextIntl(nextConfig);
