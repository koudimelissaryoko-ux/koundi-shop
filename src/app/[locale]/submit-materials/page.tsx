'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Recycle, Upload, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function SubmitMaterialsPage() {
  const t = useTranslations('SubmitMaterials');
  
  const [materialType, setMaterialType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (materialType && quantity && name && email && phone) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setMaterialType('');
    setQuantity('');
    setDescription('');
    setFileName(null);
    setName('');
    setEmail('');
    setPhone('');
    setIsSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:grid lg:grid-cols-12 lg:gap-12"
          >
            {/* Colonne Gauche : Explications et Dépôt */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-koundi-orange/10 px-3 py-1 text-xs font-semibold text-koundi-orange">
                  <Recycle className="h-3 w-3 animate-spin-slow" />
                  {t('badge')}
                </span>
                <h1 className="mt-4 text-3xl font-extrabold text-koundi-dark font-serif">
                  {t('title')}
                </h1>
                <p className="mt-4 text-sm text-koundi-muted leading-relaxed">
                  {t('desc')}
                </p>
              </div>

              {/* Point de dépôt physique */}
              <div className="rounded-2xl border border-koundi-border p-6 bg-koundi-light/30 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-koundi-dark flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-koundi-orange" />
                  {t('depots')}
                </h3>
                <p className="text-xs text-koundi-muted">
                  {t('depotDesc')}
                </p>
                <div className="border-t border-koundi-border pt-3">
                  <span className="block text-xs font-bold text-koundi-dark">{t('depotName')}</span>
                  <span className="block text-xs text-koundi-muted mt-1">{t('depot1')}</span>
                </div>
              </div>
            </div>

            {/* Colonne Droite : Formulaire */}
            <div className="mt-12 lg:mt-0 lg:col-span-7">
              <form onSubmit={handleSubmit} className="rounded-3xl border border-koundi-border bg-white p-6 md:p-8 shadow-xl space-y-6">
                <h2 className="text-lg font-bold text-koundi-dark border-b border-koundi-light pb-3">
                  {t('formTitle')}
                </h2>

                {/* Type de Matière */}
                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-2">
                    {t('materialType')}
                  </label>
                  <select
                    required
                    value={materialType}
                    onChange={(e) => setMaterialType(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                  >
                    <option value="">{t('selectType')}</option>
                    <option value="fabric">{t('fabric')}</option>
                    <option value="leather">{t('leather')}</option>
                    <option value="thread">{t('thread')}</option>
                    <option value="glass">{t('glass')}</option>
                    <option value="paper">{t('paper')}</option>
                  </select>
                </div>

                {/* Quantité Estimée */}
                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-2">
                    {t('quantity')}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t('quantityPlh')}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-2">
                    {t('descLabel')}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={t('descPlh')}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white p-4 text-xs"
                  />
                </div>

                {/* Téléchargement Photo */}
                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-2">
                    {t('photoLabel')}
                  </label>
                  <div className="relative border-2 border-dashed border-koundi-border rounded-xl p-6 hover:border-koundi-orange transition-colors bg-koundi-light/30">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center justify-center text-center">
                      <Upload className="h-8 w-8 text-koundi-muted mb-2" />
                      <span className="text-xs font-bold text-koundi-dark">
                        {fileName ? fileName : t('photo')}
                      </span>
                      <span className="text-[10px] text-koundi-muted mt-1">
                        {t('photoLimit')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Coordonnées */}
                <div className="pt-6 border-t border-koundi-border space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-koundi-dark">
                    {t('coordinates')}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                        {t('nameLabel')}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={t('namePlh')}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                        {t('emailLabel')}
                      </label>
                      <input
                        type="email"
                        required
                        placeholder={t('emailPlh')}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                      {t('phoneLabel')}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder={t('phonePlh')}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-koundi-dark py-4 text-sm font-bold text-white hover:bg-[#C2450C] transition-colors shadow-lg"
                >
                  {t('submit')}
                </button>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto text-center py-16 px-4"
          >
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600 mb-6 shadow-md">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h1 className="text-3xl font-extrabold text-koundi-dark font-serif">
              {t('success')}
            </h1>
            <p className="mt-4 text-sm text-koundi-muted leading-relaxed max-w-lg mx-auto">
              {t('successDesc')}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={handleReset}
                className="rounded-xl bg-koundi-dark px-8 py-3 text-xs font-bold text-white hover:bg-[#C2450C] transition-colors"
              >
                {t('successBtn')}
              </button>
              <Link
                href="/"
                className="rounded-xl border border-koundi-border bg-white px-8 py-3 text-xs font-bold text-koundi-dark hover:bg-koundi-light transition-colors"
              >
                {t('backHome')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
