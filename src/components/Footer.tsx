'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Image from 'next/image';
import { Facebook, Instagram, Twitter, MessageSquare, Send } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const t = useTranslations('Nav');
  const tHome = useTranslations('Home');
  const tAccount = useTranslations('Account');
  const tFooter = useTranslations('Footer');

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-koundi-light border-t border-koundi-border mt-auto">
      {/* Section Newsletter & Info */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Section Gauche : Marque */}
          <div className="space-y-4 xl:col-span-1">
            <Link href="/" className="inline-block">
              <Image src="/assets/Logo 3.png" alt="KOUNDI Logo" width={280} height={120} className="h-24 md:h-32 w-auto object-contain" />
            </Link>
            <p className="text-sm text-koundi-muted leading-relaxed max-w-sm">
              {tHome('heroSubtitle')}
            </p>
            {/* Réseaux Sociaux */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-koundi-muted hover:text-koundi-orange transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-koundi-muted hover:text-koundi-orange transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-koundi-muted hover:text-koundi-orange transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-koundi-muted hover:text-koundi-orange transition-colors">
                <MessageSquare className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Section Droite : Grille de navigation et Newsletter */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            {/* Colonne Liens */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-koundi-dark">
                  {tFooter('navigation')}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-koundi-muted">
                  <li>
                    <Link href="/shop" className="hover:text-koundi-orange transition-colors">
                      {t('shop')}
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-koundi-orange transition-colors">
                      {t('about')}
                    </Link>
                  </li>
                  <li>
                    <Link href="/submit-materials" className="hover:text-koundi-orange transition-colors">
                      {t('submit')}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-koundi-dark">
                  {tFooter('legal')}
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-koundi-muted">
                  <li>
                    <a href="#" className="hover:text-koundi-orange transition-colors">
                      {tFooter('privacy')}
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-koundi-orange transition-colors">
                      {tFooter('terms')}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Colonne Inscription Newsletter */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-koundi-dark">
                {tFooter('newsletter')}
              </h3>
              <p className="text-sm text-koundi-muted leading-relaxed">
                {tFooter('newsletterDesc')}
              </p>
              
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder={tAccount('email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-koundi-dark px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2450C] transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-bold text-green-600"
                >
                  {tFooter('subscribeSuccess')}
                </motion.p>
              )}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-koundi-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-koundi-muted">
            {tFooter('copyright')}
          </p>
          <p className="text-sm text-foreground/80 font-serif italic tracking-wider">
            {tHome('slogan')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
