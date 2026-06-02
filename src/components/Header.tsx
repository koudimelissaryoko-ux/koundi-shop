'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User as UserIcon, Menu, X, Plus, Minus, Trash2, Globe } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import Image from 'next/image';

export const Header: React.FC = () => {
  const t = useTranslations('Nav');
  const tHome = useTranslations('Home');
  const tCart = useTranslations('Cart');
  const tProd = useTranslations('Products');
  const tAccount = useTranslations('Account');
  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const {
    cart,
    cartCount,
    cartTotal,
    updateQuantity,
    removeFromCart,
    wishlist,
    user,
    logout,
    searchQuery,
    setSearchQuery
  } = useCart();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  // Gérer le scroll pour le style collant du header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageChange = (nextLocale: string) => {
    setIsLangDropdownOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  const languages = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'pt', label: 'Português' },
    { code: 'ja', label: '日本語' }
  ];

  const currentLangLabel = languages.find(l => l.code === currentLocale)?.label || 'Français';

  return (
    <>
      <header
        className={`fixed top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'glass border-b border-koundi-border/50 py-3 shadow-md'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="inline-block transition-transform hover:scale-[1.02]">
              <Image src="/assets/Logo 1 (1).png" alt="KOUNDI Logo" width={280} height={120} className="h-20 md:h-24 w-auto object-contain" priority />
            </Link>

            {/* Navigation Desktop */}
            <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-koundi-dark">
              <Link href="/shop" className="hover:text-koundi-orange transition-colors">
                {t('shop')}
              </Link>
              <Link href="/about" className="hover:text-koundi-orange transition-colors">
                {t('about')}
              </Link>
              <Link href="/submit-materials" className="rounded-full bg-koundi-dark px-4 py-2 text-white hover:bg-[#C2450C] transition-colors">
                {t('submit')}
              </Link>
            </nav>

            {/* Actions Droite */}
            <div className="flex items-center gap-4">
              {/* Sélecteur de Langue */}
              <div className="relative">
                <button
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-koundi-dark hover:text-koundi-orange py-2"
                  aria-label="Change language"
                >
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline uppercase">{currentLocale}</span>
                </button>
                <AnimatePresence>
                  {isLangDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsLangDropdownOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 w-40 origin-top-right rounded-xl bg-white border border-koundi-border shadow-xl ring-1 ring-black/5 focus:outline-none z-20 overflow-hidden"
                      >
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => handleLanguageChange(lang.code)}
                            className={`flex w-full items-center px-4 py-2.5 text-left text-xs hover:bg-koundi-light transition-colors ${
                              currentLocale === lang.code ? 'font-bold text-koundi-orange bg-koundi-light/50' : 'text-koundi-dark'
                            }`}
                          >
                            {lang.label}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Recherche */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-koundi-dark hover:text-koundi-orange transition-colors p-1"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Compte Utilisateur */}
              <div className="relative group">
                <Link
                  href={user ? "/account" : "/account"}
                  className="text-koundi-dark hover:text-koundi-orange transition-colors p-1 flex items-center gap-1"
                  aria-label="User Account"
                >
                  <UserIcon className="h-5 w-5" />
                  {user && <span className="hidden lg:inline text-xs max-w-[80px] truncate">{tAccount('hello')}, {user.firstName}</span>}
                </Link>
              </div>

              {/* Favoris */}
              <Link
                href="/shop?filter=wishlist"
                className="relative text-koundi-dark hover:text-koundi-orange transition-colors p-1"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-koundi-red text-[9px] font-bold text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Panier */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-koundi-dark hover:text-koundi-orange transition-colors p-1"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C2450C] text-[9px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Menu Hamburger Mobile */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-koundi-dark hover:text-koundi-orange transition-colors p-1"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="h-5.5 w-5.5" /> : <Menu className="h-5.5 w-5.5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 z-30 w-full bg-white border-b border-koundi-border shadow-xl md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6 font-semibold">
              <Link
                href="/shop"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-koundi-dark hover:text-koundi-orange py-2 border-b border-koundi-light"
              >
                {t('shop')}
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-koundi-dark hover:text-koundi-orange py-2 border-b border-koundi-light"
              >
                {t('about')}
              </Link>
              <Link
                href="/submit-materials"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-xl bg-koundi-dark py-3 text-center text-white hover:bg-[#C2450C] transition-colors"
              >
                {t('submit')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recherche Overlay Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-koundi-dark/70 backdrop-blur-sm pt-20 px-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              className="relative w-full max-w-2xl rounded-2xl bg-white border border-koundi-border p-6 shadow-2xl"
            >
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-4 right-4 text-koundi-muted hover:text-koundi-dark"
              >
                <X className="h-5 w-5" />
              </button>
              <h3 className="text-lg font-bold text-koundi-dark mb-4">{t('search')}</h3>
              <div className="relative flex items-center">
                <Search className="absolute left-4 h-5 w-5 text-koundi-muted" />
                <input
                  type="text"
                  placeholder={t('search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-koundi-border bg-koundi-light py-3.5 pl-12 pr-4 text-sm focus:border-koundi-orange"
                  autoFocus
                />
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Link
                  href="/shop"
                  onClick={() => setIsSearchOpen(false)}
                  className="rounded-xl bg-koundi-dark px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2450C]"
                >
                  {t('shop')}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Panier Coulissant (Drawer) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Voile de fond */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-koundi-dark/40 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 z-50 flex flex-col w-full max-w-md bg-white border-l border-koundi-border shadow-2xl"
            >
              {/* Header Drawer */}
              <div className="flex items-center justify-between border-b border-koundi-border px-6 py-5">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-koundi-orange" />
                  <h2 className="text-lg font-bold text-koundi-dark">{tCart('title')}</h2>
                  <span className="rounded-full bg-koundi-light px-2.5 py-0.5 text-xs font-bold text-koundi-muted">
                    {cartCount}
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-full p-1.5 text-koundi-muted hover:bg-koundi-light hover:text-koundi-dark"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Contenu Drawer */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-4">
                    <div className="rounded-full bg-koundi-light p-4 text-koundi-muted mb-4">
                      <ShoppingBag className="h-10 w-10" />
                    </div>
                    <p className="text-sm font-semibold text-koundi-dark">{tCart('empty')}</p>
                    <p className="text-xs text-koundi-muted mt-2">{tCart('explore')}</p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        router.push('/shop');
                      }}
                      className="mt-6 rounded-xl bg-koundi-dark px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#C2450C] transition-colors"
                    >
                      {tHome('heroBtn')}
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 border-b border-koundi-light pb-4">
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-koundi-light">
                        <img
                          src={`/assets/${item.product.image}`}
                          alt={tProd(item.product.nameKey)}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="flex flex-col flex-1">
                        <h4 className="text-sm font-semibold text-koundi-dark line-clamp-1">
                          {tProd(item.product.nameKey)}
                        </h4>
                        <span className="text-xs text-koundi-muted font-medium mt-1">
                          {new Intl.NumberFormat('fr-FR').format(item.product.price)} FCFA
                        </span>
                        
                        {/* Contrôles Quantité */}
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center gap-2 border border-koundi-border rounded-lg bg-koundi-light/50 px-1 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 hover:text-koundi-orange transition-colors"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-bold text-koundi-dark w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 hover:text-koundi-orange transition-colors"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-koundi-muted hover:text-koundi-red transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Pied du Drawer */}
              {cart.length > 0 && (
                <div className="border-t border-koundi-border p-6 bg-koundi-light/30">
                  <div className="flex items-center justify-between font-bold text-koundi-dark text-base mb-2">
                    <span>{tCart('total')}</span>
                    <span>{new Intl.NumberFormat('fr-FR').format(cartTotal)} FCFA</span>
                  </div>
                  <p className="text-[11px] text-koundi-muted mb-6">{tCart('shipping')}</p>
                  
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full rounded-xl bg-koundi-dark py-3.5 text-center text-sm font-bold text-white hover:bg-[#C2450C] transition-colors shadow-lg block"
                  >
                    {tCart('checkout')}
                  </Link>
                  <p className="text-[10px] text-center text-koundi-muted mt-3 flex items-center justify-center gap-1">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500"></span>
                    {tCart('secure')}
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
