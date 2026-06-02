'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useCart } from '@/context/CartContext';
import { Link } from '@/i18n/routing';
import { CheckCircle, ShieldCheck, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckoutPage() {
  const t = useTranslations('Checkout');
  const tCart = useTranslations('Cart');
  const tProd = useTranslations('Products');
  const tHome = useTranslations('Home');
  const tAccount = useTranslations('Account');

  const { cart, cartTotal, createOrder, user } = useCart();

  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || '');
  
  const [isOrdered, setIsOrdered] = useState(false);
  const [generatedOrder, setGeneratedOrder] = useState<any>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && lastName && phone && address && city) {
      const order = createOrder(address, city, phone);
      if (order) {
        setGeneratedOrder(order);
        setIsOrdered(true);
      }
    }
  };

  if (cart.length === 0 && !isOrdered) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-koundi-dark">{tCart('empty')}</h1>
        <Link href="/shop" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-koundi-dark px-6 py-3 text-sm font-bold text-white hover:bg-[#C2450C]">
          {tCart('checkout').replace('Payer', 'Boutique')}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        {!isOrdered ? (
          <motion.div
            key="checkout-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:grid lg:grid-cols-12 lg:gap-12"
          >
            {/* Formulaire de livraison */}
            <div className="lg:col-span-7">
              <form onSubmit={handlePlaceOrder} className="rounded-3xl border border-koundi-border p-6 md:p-8 bg-white shadow-xl space-y-6">
                <h1 className="text-2xl font-extrabold text-koundi-dark font-serif border-b border-koundi-light pb-3">
                  {t('title')}
                </h1>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-koundi-dark">
                    {t('contactInfo')}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                        {t('firstName')}
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                        {t('lastName')}
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                        {t('phone')}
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
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                        {t('city')}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={tAccount('cityPlaceholder')}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                      {t('address')}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={tAccount('addressPlaceholder')}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-koundi-border bg-white px-4 py-3 text-xs"
                    />
                  </div>
                </div>

                {/* Section Paiement Fictive */}
                <div className="pt-6 border-t border-koundi-border space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-koundi-dark flex items-center gap-1.5">
                    <CreditCard className="h-4 w-4 text-koundi-orange" />
                    {t('paymentMethod')}
                  </h3>
                  <div className="rounded-xl border border-koundi-orange bg-koundi-orange/5 p-4 flex items-start gap-3">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="mt-1 text-koundi-orange focus:ring-koundi-orange"
                    />
                    <div>
                      <span className="block text-xs font-bold text-koundi-dark">{t('cod')}</span>
                      <span className="block text-[10px] text-koundi-muted mt-0.5">{t('codDesc')}</span>
                    </div>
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

            {/* Récapitulatif Panier */}
            <div className="mt-8 lg:mt-0 lg:col-span-5">
              <div className="rounded-3xl border border-koundi-border p-6 bg-koundi-light/30 shadow-sm space-y-6">
                <h2 className="text-lg font-bold text-koundi-dark font-serif border-b border-koundi-border pb-3">
                  {t('summary')}
                </h2>

                <div className="max-h-80 overflow-y-auto space-y-4 pr-2">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 items-center">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white border border-koundi-border p-1">
                        <img
                          src={`/assets/${item.product.image}`}
                          alt={tProd(item.product.nameKey)}
                          className="h-full w-full object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-koundi-dark truncate">
                          {tProd(item.product.nameKey)}
                        </h4>
                        <span className="text-[10px] text-koundi-muted block mt-0.5">
                          {tAccount('qty')}: {item.quantity}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-koundi-dark">
                        {new Intl.NumberFormat(tHome('localeCode')).format(item.product.price * item.quantity)} {tHome('currency')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-koundi-border pt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-koundi-muted">
                    <span>{t('subtotal')}</span>
                    <span>{new Intl.NumberFormat(tHome('localeCode')).format(cartTotal)} {tHome('currency')}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-koundi-muted">
                    <span>{t('shippingFee')}</span>
                    <span className="italic">{tCart('shipping')}</span>
                  </div>
                  <div className="flex items-center justify-between font-black text-koundi-dark text-base pt-2 border-t border-koundi-light">
                    <span>{t('total')}</span>
                    <span>{new Intl.NumberFormat(tHome('localeCode')).format(cartTotal)} {tHome('currency')}</span>
                  </div>
                </div>

                <div className="rounded-xl border border-koundi-border bg-white p-4 flex items-center justify-center gap-2 text-[10px] text-koundi-muted font-bold">
                  <ShieldCheck className="h-4 w-4 text-green-600" />
                  {tCart('secure')}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success-checkout"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto text-center py-16 px-4"
          >
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600 mb-6 shadow-md">
              <CheckCircle className="h-10 w-10 animate-bounce" />
            </div>
            <h1 className="text-3xl font-extrabold text-koundi-dark font-serif">
              {t('success')}
            </h1>
            <p className="mt-4 text-sm text-koundi-muted leading-relaxed max-w-lg mx-auto">
              {t('orderSuccessRef')} <span className="font-bold text-koundi-orange">{generatedOrder?.id}</span> {t('forTotal')} <span className="font-bold text-koundi-dark">{new Intl.NumberFormat(tHome('localeCode')).format(generatedOrder?.total)} {tHome('currency')}</span>.
            </p>
            <p className="mt-2 text-xs text-koundi-muted">
              {t('advisorContact')} <span className="font-semibold text-koundi-dark">{phone}</span>.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/shop"
                className="rounded-xl bg-koundi-dark px-8 py-3 text-xs font-bold text-white hover:bg-[#C2450C] transition-colors"
              >
                {t('backToShop')}
              </Link>
              <Link
                href="/account"
                className="rounded-xl border border-koundi-border bg-white px-8 py-3 text-xs font-bold text-koundi-dark hover:bg-koundi-light transition-colors"
              >
                {t('trackOrders')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
