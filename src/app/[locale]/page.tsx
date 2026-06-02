'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ArrowRight, Recycle, Award, HeartHandshake, ShieldCheck, Sparkles, MessageSquare } from 'lucide-react';
import Marquee from '@/components/Marquee';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function HomePage() {
  const t = useTranslations('Home');
  const tShop = useTranslations('Shop');

  // Sélectionner 4 produits populaires pour la page d'accueil
  const popularProducts = products.filter(p => p.isPopular).slice(0, 4);

  return (
    <div className="w-full">
      {/* 1. SECTION HERO BANNER */}
      <section className="relative overflow-hidden bg-koundi-light/30 py-20 lg:py-32">
        {/* Background blobs for premium aesthetics */}
        <div className="absolute top-0 right-0 -z-10 h-72 w-72 rounded-full bg-koundi-orange/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-koundi-red/5 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            {/* Colonne Texte */}
            <div className="sm:text-center md:mx-auto md:max-w-2xl lg:col-span-6 lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-koundi-orange/10 px-3 py-1 text-xs font-semibold text-koundi-orange">
                  <Sparkles className="h-3 w-3" />
                  {t('slogan')}
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl font-display leading-none"
              >
                {t('heroTitle')}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-base text-foreground/80 sm:text-lg leading-relaxed font-serif italic"
              >
                {t('heroSubtitle')}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 sm:flex sm:justify-center lg:justify-start gap-4"
              >
                <Link
                  href="/shop"
                  className="flex items-center justify-center gap-2 rounded-xl bg-koundi-dark px-8 py-4 text-sm font-bold text-white shadow-xl hover:bg-koundi-orange transition-colors"
                >
                  {t('heroBtn')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/submit-materials"
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-koundi-cacao/20 bg-transparent px-8 py-4 text-sm font-bold text-foreground hover:bg-white/20 transition-colors sm:mt-0"
                >
                  {t('step1')}
                </Link>
              </motion.div>
            </div>

            {/* Image Hero */}
            <div className="relative mt-12 sm:mx-auto sm:max-w-lg lg:col-span-6 lg:mx-0 lg:mt-0 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative aspect-square w-full max-w-[450px] overflow-hidden rounded-3xl bg-transparent p-4 border border-koundi-cacao/20"
              >
                <img
                  src="/assets/articles boutique 1.jpeg"
                  alt="Koundi creation showcase"
                  className="h-full w-full object-cover rounded-2xl"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION MARQUEE */}
      <Marquee />

      {/* 3. SECTION INTRODUCTION */}
      <section className="py-16 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-foreground font-display tracking-wide">
              {t('introTitle')}
            </h2>
            <p className="mt-6 text-base text-koundi-muted leading-relaxed">
              {t('introText')}
            </p>
          </div>
          
          {/* Trois forces de Koundi */}
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-koundi-light/40 border border-koundi-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-koundi-orange/10 text-koundi-orange mb-4">
                <Recycle className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-koundi-dark">{t('feature1Title')}</h3>
              <p className="mt-2 text-xs text-koundi-muted">{t('feature1Desc')}</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-koundi-light/40 border border-koundi-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-koundi-orange/10 text-koundi-orange mb-4">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-koundi-dark">{t('feature2Title')}</h3>
              <p className="mt-2 text-xs text-koundi-muted">{t('feature2Desc')}</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-koundi-light/40 border border-koundi-border">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-koundi-orange/10 text-koundi-orange mb-4">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-koundi-dark">{t('feature3Title')}</h3>
              <p className="mt-2 text-xs text-koundi-muted">{t('feature3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION PRODUITS POPULAIRES */}
      <section className="py-16 bg-koundi-light/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-2xl font-bold text-foreground font-display">{t('popularTitle')}</h2>
              <p className="text-xs text-foreground/70 mt-1 font-serif italic">{t('popularDesc')}</p>
            </div>
            <Link href="/shop" className="text-sm font-bold text-koundi-orange hover:text-koundi-dark transition-colors flex items-center gap-1">
              {t('viewAll')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION IMPACT CIRCULAIRE (DASHBOARD) */}
      <section className="py-16 bg-transparent relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-koundi-cacao text-koundi-rose p-8 md:p-12 lg:grid lg:grid-cols-12 lg:gap-8 items-center shadow-xl">
            {/* Texte impact */}
            <div className="lg:col-span-6">
              <h2 className="text-2xl md:text-3xl font-bold font-display tracking-wide">{t('statsTitle')}</h2>
              <p className="mt-4 text-sm text-koundi-rose/80 leading-relaxed font-serif italic">
                {t('impactText')}
              </p>
              <div className="mt-8">
                <Link
                  href="/submit-materials"
                  className="inline-flex items-center gap-2 rounded-xl bg-koundi-dark px-6 py-3 text-sm font-bold text-white hover:bg-koundi-orange transition-all"
                >
                  {t('giveMaterials')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Statistiques impact */}
            <div className="mt-8 lg:mt-0 lg:col-span-6 grid grid-cols-2 gap-6">
              <div className="rounded-2xl border border-koundi-rose/20 bg-koundi-rose/10 p-6 text-center">
                <span className="block text-4xl font-extrabold text-koundi-orange font-display">1 240+</span>
                <span className="block text-xs text-white/80 font-bold uppercase tracking-wider mt-2">{t('statsKilos')}</span>
                <span className="block text-[10px] text-white/70 mt-1">{t('statsKilosDesc')}</span>
              </div>
              <div className="rounded-2xl border border-koundi-rose/20 bg-koundi-rose/10 p-6 text-center">
                <span className="block text-4xl font-extrabold text-koundi-orange font-display">0%</span>
                <span className="block text-xs text-white/80 font-bold uppercase tracking-wider mt-2">{t('statsWaste')}</span>
                <span className="block text-[10px] text-white/70 mt-1">{t('statsWasteDesc')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION COMMENT ÇA MARCHE */}
      <section className="py-16 bg-koundi-light/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-foreground font-display tracking-wide">{t('howItWorks')}</h2>
            <p className="text-xs text-foreground/70 mt-2 font-serif italic">{t('howItWorksDesc')}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 relative">
            {/* Ligne pointillée connectrice en desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[1px] border-t border-dashed border-koundi-border -z-10" />

            {/* Étape 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-koundi-border text-koundi-orange font-bold text-sm shadow-md mb-4">
                1
              </div>
              <h3 className="text-sm font-bold text-koundi-dark">{t('step1')}</h3>
              <p className="mt-2 text-xs text-koundi-muted max-w-xs">{t('step1Desc')}</p>
            </div>

            {/* Étape 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-koundi-border text-koundi-orange font-bold text-sm shadow-md mb-4">
                2
              </div>
              <h3 className="text-sm font-bold text-koundi-dark">{t('step2')}</h3>
              <p className="mt-2 text-xs text-koundi-muted max-w-xs">{t('step2Desc')}</p>
            </div>

            {/* Étape 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-koundi-border text-koundi-orange font-bold text-sm shadow-md mb-4">
                3
              </div>
              <h3 className="text-sm font-bold text-koundi-dark">{t('step3')}</h3>
              <p className="mt-2 text-xs text-koundi-muted max-w-xs">{t('step3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SECTION TÉMOIGNAGES */}
      <section className="py-16 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl font-bold text-foreground font-display tracking-wide flex items-center justify-center gap-2">
              <MessageSquare className="h-5 w-5 text-koundi-orange" />
              {t('testimonials')}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Avis 1 */}
            <div className="rounded-2xl border border-koundi-border p-6 bg-koundi-light/20 flex flex-col justify-between">
              <p className="text-sm text-koundi-dark italic leading-relaxed">
                "{t('test1')}"
              </p>
              <div className="mt-6 border-t border-koundi-border pt-4">
                <span className="block text-xs font-bold text-koundi-dark">{t('author1')}</span>
                <span className="block text-[10px] text-koundi-muted mt-0.5">{t('author1Role')}</span>
              </div>
            </div>

            {/* Avis 2 */}
            <div className="rounded-2xl border border-koundi-border p-6 bg-koundi-light/20 flex flex-col justify-between">
              <p className="text-sm text-koundi-dark italic leading-relaxed">
                "{t('test2')}"
              </p>
              <div className="mt-6 border-t border-koundi-border pt-4">
                <span className="block text-xs font-bold text-koundi-dark">{t('author2')}</span>
                <span className="block text-[10px] text-koundi-muted mt-0.5">{t('author2Role')}</span>
              </div>
            </div>

            {/* Avis 3 */}
            <div className="rounded-2xl border border-koundi-border p-6 bg-koundi-light/20 flex flex-col justify-between">
              <p className="text-sm text-koundi-dark italic leading-relaxed">
                "{t('test3')}"
              </p>
              <div className="mt-6 border-t border-koundi-border pt-4">
                <span className="block text-xs font-bold text-koundi-dark">{t('author3')}</span>
                <span className="block text-[10px] text-koundi-muted mt-0.5">{t('author3Role')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
