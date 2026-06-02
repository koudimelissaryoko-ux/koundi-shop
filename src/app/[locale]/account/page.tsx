'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useCart } from '@/context/CartContext';
import { LogOut, ShoppingBag, User as UserIcon, Settings, Calendar, Award, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AccountPage() {
  const t = useTranslations('Account');
  const tHome = useTranslations('Home');
  const tProd = useTranslations('Products');

  const { user, isLoggedIn, login, register, logout, orders, updateProfile } = useCart();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // États Formulaires
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Édition Profil
  const [editFirstName, setEditFirstName] = useState(user?.firstName || '');
  const [editLastName, setEditLastName] = useState(user?.lastName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editAddress, setEditAddress] = useState(user?.address || '');
  const [editCity, setEditCity] = useState(user?.city || '');
  const [successProfile, setSuccessProfile] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      if (password.length < 6) {
        setErrorMsg(t('passwordShort'));
        return;
      }
      login(email, password);
      setErrorMsg(null);
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && lastName && email && phone && password) {
      if (password.length < 6) {
        setErrorMsg(t('passwordShort'));
        return;
      }
      register({
        firstName,
        lastName,
        email,
        phone,
        address: '',
        city: ''
      }, password);
      setErrorMsg(null);
    }
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      firstName: editFirstName,
      lastName: editLastName,
      phone: editPhone,
      address: editAddress,
      city: editCity
    });
    setSuccessProfile(true);
    setTimeout(() => setSuccessProfile(false), 3000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-[10px] font-bold text-yellow-800">{t('statusPending')}</span>;
      case 'shipped':
        return <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-800">{t('statusShipped')}</span>;
      case 'delivered':
        return <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-[10px] font-bold text-green-800">{t('statusDelivered')}</span>;
      default:
        return <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[10px] font-bold text-red-800">{t('statusCancelled')}</span>;
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div
            key="auth-forms"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-md mx-auto rounded-3xl border border-koundi-border bg-white p-6 md:p-8 shadow-xl"
          >
            {/* Onglets */}
            <div className="flex border-b border-koundi-light mb-6">
              <button
                onClick={() => { setActiveTab('login'); setErrorMsg(null); }}
                className={`flex-1 pb-3 text-center text-sm font-bold transition-all border-b-2 ${
                  activeTab === 'login'
                    ? 'border-koundi-orange text-koundi-orange'
                    : 'border-transparent text-koundi-muted hover:text-koundi-dark'
                }`}
              >
                {t('loginTitle')}
              </button>
              <button
                onClick={() => { setActiveTab('register'); setErrorMsg(null); }}
                className={`flex-1 pb-3 text-center text-sm font-bold transition-all border-b-2 ${
                  activeTab === 'register'
                    ? 'border-koundi-orange text-koundi-orange'
                    : 'border-transparent text-koundi-muted hover:text-koundi-dark'
                }`}
              >
                {t('registerTitle')}
              </button>
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-koundi-red/10 p-3 text-xs font-semibold text-koundi-red text-center mb-4">
                {errorMsg}
              </div>
            )}

            {/* Formulaire Connexion */}
            {activeTab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                    {t('email')}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="melissa@koundi.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                    {t('password')}
                  </label>
                  <input
                    type="password"
                    required
                    placeholder={t('passwordPlh')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-xs"
                  />
                </div>
                <div className="text-right">
                  <a href="#" className="text-[10px] font-bold text-koundi-orange hover:underline">
                    {t('forgot')}
                  </a>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-koundi-dark py-3.5 text-sm font-bold text-white hover:bg-[#C2450C] transition-colors shadow-lg"
                >
                  {t('loginTitle')}
                </button>
                <div className="text-center pt-2">
                  <span className="text-[10px] text-koundi-muted">
                    {t('testCreds')} <span className="font-semibold text-koundi-dark">test@koundi.com</span> / <span className="font-semibold text-koundi-dark">password</span>
                  </span>
                </div>
              </form>
            ) : (
              /* Formulaire Inscription */
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                      {t('firstNameLabel')}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Melissa"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                      {t('lastNameLabel')}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Kouamé"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                    {t('email')}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="melissa@koundi.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                    {t('phoneLabel')}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+225 0707070707"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                    {t('password')}
                  </label>
                  <input
                    type="password"
                    required
                    placeholder={t('passwordPlh')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-koundi-border bg-white px-4 py-2.5 text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-koundi-dark py-3.5 text-sm font-bold text-white hover:bg-[#C2450C] transition-colors shadow-lg"
                >
                  {t('registerBtn')}
                </button>
                <p className="text-[9px] text-center text-koundi-muted leading-normal pt-2">
                  {t('termsAccept')}
                </p>
              </form>
            )}
          </motion.div>
        ) : (
          /* Espace Connecté */
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Bannière d'accueil */}
            <div className="rounded-3xl bg-koundi-dark text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-xs font-semibold text-koundi-orange uppercase tracking-wider">{t('personalSpace')}</span>
                <h1 className="text-2xl md:text-3xl font-extrabold font-serif mt-1">
                  {t('hello')}, {user?.firstName} {user?.lastName}
                </h1>
                <p className="text-xs text-white/80 mt-2">
                  {user?.email} • {user?.phone}
                </p>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-[#C2450C] hover:text-white transition-colors"
              >
                <LogOut className="h-4 w-4" />
                {t('logout').replace('Déconnexion', 'Déconnexion')}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Historique des Commandes */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center gap-2 border-b border-koundi-light pb-3">
                  <ShoppingBag className="h-5 w-5 text-koundi-orange" />
                  <h2 className="text-lg font-bold text-koundi-dark font-serif">{t('orders')}</h2>
                </div>

                {orders.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-koundi-border p-8 text-center text-koundi-muted bg-koundi-light/10">
                    <ShoppingBag className="h-8 w-8 mx-auto mb-3" />
                    <p className="text-xs font-semibold">{t('noOrders')}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="rounded-2xl border border-koundi-border p-4 bg-white shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-koundi-light pb-2">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-extrabold text-koundi-orange">{order.id}</span>
                            <span className="text-[10px] text-koundi-muted flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {order.date}
                            </span>
                          </div>
                          {getStatusBadge(order.status)}
                        </div>

                        {/* Articles de la commande */}
                        <div className="space-y-3">
                          {order.items.map((item) => (
                            <div key={item.product.id} className="flex gap-3 items-center">
                              <div className="h-10 w-10 overflow-hidden rounded-lg bg-koundi-light shrink-0">
                                <img
                                  src={`/assets/${item.product.image}`}
                                  alt={tProd(item.product.nameKey)}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-[11px] font-bold text-koundi-dark truncate">
                                  {tProd(item.product.nameKey)}
                                </h4>
                                <span className="text-[9px] text-koundi-muted">{t('qty')}: {item.quantity}</span>
                              </div>
                              <span className="text-xs font-bold text-koundi-dark">
                                {new Intl.NumberFormat(tHome('localeCode')).format(item.product.price * item.quantity)} {tHome('currency')}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-koundi-light pt-2 flex justify-between items-center text-xs font-bold text-koundi-dark">
                          <span>{t('totalPaid')}</span>
                          <span>{new Intl.NumberFormat(tHome('localeCode')).format(order.total)} {tHome('currency')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Formulaire Modification Informations Profil */}
              <div className="rounded-2xl border border-koundi-border p-6 bg-white shadow-sm h-fit">
                <div className="flex items-center gap-2 border-b border-koundi-light pb-3 mb-4">
                  <Settings className="h-5 w-5 text-koundi-orange" />
                  <h2 className="text-sm font-bold text-koundi-dark uppercase tracking-wider">{t('myProfile')}</h2>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] font-bold uppercase text-koundi-muted mb-1">
                        {t('firstNameLabel')}
                      </label>
                      <input
                        type="text"
                        required
                        value={editFirstName}
                        onChange={(e) => setEditFirstName(e.target.value)}
                        className="w-full rounded-lg border border-koundi-border bg-white px-3 py-2 text-xs font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-bold uppercase text-koundi-muted mb-1">
                        {t('lastNameLabel')}
                      </label>
                      <input
                        type="text"
                        required
                        value={editLastName}
                        onChange={(e) => setEditLastName(e.target.value)}
                        className="w-full rounded-lg border border-koundi-border bg-white px-3 py-2 text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase text-koundi-muted mb-1">
                      {t('phoneLabel')}
                    </label>
                    <input
                      type="tel"
                      required
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full rounded-lg border border-koundi-border bg-white px-3 py-2 text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase text-koundi-muted mb-1">
                      {t('cityLabel')}
                    </label>
                    <input
                      type="text"
                      placeholder={t('cityPlaceholder')}
                      value={editCity}
                      onChange={(e) => setEditCity(e.target.value)}
                      className="w-full rounded-lg border border-koundi-border bg-white px-3 py-2 text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold uppercase text-koundi-muted mb-1">
                      {t('addressLabel')}
                    </label>
                    <input
                      type="text"
                      placeholder={t('addressPlaceholder')}
                      value={editAddress}
                      onChange={(e) => setEditAddress(e.target.value)}
                      className="w-full rounded-lg border border-koundi-border bg-white px-3 py-2 text-xs font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-koundi-dark py-2.5 text-xs font-bold text-white hover:bg-[#C2450C] transition-colors"
                  >
                    {t('updateProfile')}
                  </button>

                  {successProfile && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-center gap-1 text-[10px] font-bold text-green-600 mt-2"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                      {t('profileUpdated')}
                    </motion.div>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
