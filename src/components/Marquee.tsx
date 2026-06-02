'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

export const Marquee: React.FC = () => {
  const t = useTranslations('Home');
  const text = t('marquee');

  return (
    <div className="relative w-full overflow-hidden bg-koundi-dark py-4 text-white uppercase font-semibold text-sm tracking-widest border-y border-white/10">
      <div className="flex w-[200%] animate-marquee whitespace-nowrap">
        {/* Répéter 4 fois pour assurer un défilement continu sans saut visuel */}
        <div className="flex justify-around min-w-full shrink-0">
          <span>{text}</span>
          <span>{text}</span>
        </div>
        <div className="flex justify-around min-w-full shrink-0">
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>
    </div>
  );
};

export default Marquee;
