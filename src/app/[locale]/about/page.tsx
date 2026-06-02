'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { ShieldCheck, Truck, RefreshCw, Award, Recycle, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  const t = useTranslations('SubmitMaterials');
  const tHome = useTranslations('Home');
  const tProduct = useTranslations('Product');
  const tAbout = useTranslations('About');

  const values = [
    {
      icon: <Award className="h-6 w-6 text-koundi-orange" />,
      title: tAbout('valUniqueTitle'),
      desc: tAbout('valUniqueDesc')
    },
    {
      icon: <Recycle className="h-6 w-6 text-koundi-orange" />,
      title: tAbout('valEcoTitle'),
      desc: tAbout('valEcoDesc')
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-koundi-orange" />,
      title: tAbout('valQualTitle'),
      desc: tAbout('valQualDesc')
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* En-tête de la Page */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-bold uppercase tracking-wider text-koundi-orange"
        >
          {tAbout('ourStory')}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-3 text-4xl font-extrabold text-koundi-dark font-serif"
        >
          {tAbout('title')}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-base text-koundi-muted leading-relaxed"
        >
          {tAbout('desc')}
        </motion.p>
      </div>

      {/* Grid Contenu */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center mb-20">
        <div className="lg:col-span-6 rounded-3xl overflow-hidden aspect-[4/3] bg-koundi-light border border-koundi-border p-3 shadow-md relative">
          <Image
            src="/assets/articles boutique 1.jpeg"
            alt={tAbout('workshopAlt')}
            fill
            className="object-cover rounded-2xl"
          />
        </div>

        <div className="mt-8 lg:mt-0 lg:col-span-6 space-y-6">
          <h2 className="text-2xl font-bold text-koundi-dark font-serif">
            {tAbout('whatDefinesUs')}
          </h2>
          <p className="text-sm text-koundi-muted leading-relaxed">
            {tAbout('whatDefinesUsDesc')}
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4 text-xs font-semibold text-koundi-dark">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{tAbout('handmade')}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{tAbout('upcycled')}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{tAbout('zeroWaste')}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{tAbout('contemporary')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Nos Valeurs */}
      <section className="py-12 border-t border-koundi-border mb-16">
        <h2 className="text-2xl font-bold text-koundi-dark font-serif text-center mb-12">
          {tAbout('commitments')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-koundi-light/30 border border-koundi-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-koundi-orange/10 mb-4">
                {v.icon}
              </div>
              <h3 className="text-sm font-bold text-koundi-dark">{v.title}</h3>
              <p className="mt-2 text-xs text-koundi-muted leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Collecte de matières & Dépôt */}
      <section className="rounded-3xl bg-koundi-dark text-white p-8 md:p-12 lg:grid lg:grid-cols-2 lg:gap-12 items-center">
        <div>
          <h2 className="text-2xl font-bold font-serif mb-4">{tAbout('contributeTitle')}</h2>
          <p className="text-sm text-white/80 leading-relaxed">
            {tAbout('contributeDesc')}
          </p>
          
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="h-6 w-6 text-koundi-orange shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-bold uppercase text-white">{t('depots')}</span>
                <span className="block text-xs text-white/70 mt-1">{t('depot1')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Matières acceptées */}
        <div className="mt-8 lg:mt-0 border border-white/10 rounded-2xl p-6 bg-white/5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
            {t('accepted')}
          </h3>
          <ul className="space-y-3 text-xs text-white/80">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-koundi-orange"></span>
              {t('fabric')} {t('fabricDesc')}
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-koundi-orange"></span>
              {t('leather')} {t('leatherDesc')}
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-koundi-orange"></span>
              {t('thread')} {t('threadDesc')}
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-koundi-orange"></span>
              {t('glass')} {t('glassDesc')}
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
