'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react';

type CategoryType = 'all' | 'bags' | 'accessories' | 'clothing' | 'decor';
type SortType = 'new' | 'price-asc' | 'price-desc';

export default function ShopPage() {
  const t = useTranslations('Shop');
  const searchParams = useSearchParams();
  const { searchQuery, setSearchQuery, wishlist } = useCart();

  const [category, setCategory] = useState<CategoryType>('all');
  const [sortBy, setSortBy] = useState<SortType>('new');
  const [onlyUpcycled, setOnlyUpcycled] = useState(false);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  // Détecter les requêtes de filtre (ex: depuis les favoris du Header)
  useEffect(() => {
    const filterQuery = searchParams.get('filter');
    if (filterQuery === 'wishlist') {
      setShowWishlistOnly(true);
      setCategory('all');
    } else {
      setShowWishlistOnly(false);
    }
  }, [searchParams]);

  // Filtrer les produits
  const filteredProducts = products.filter((product) => {
    // Filtre de catégorie
    if (category !== 'all' && product.category !== category) return false;

    // Filtre Upcyclé
    if (onlyUpcycled && !product.isUpcycled) return false;

    // Filtre Favoris uniquement
    if (showWishlistOnly && !wishlist.some(p => p.id === product.id)) return false;

    // Filtre de recherche
    if (searchQuery.trim() !== '') {
      const name = t.raw(`Products.${product.nameKey}`) || ''; // Fallback locale
      const matchName = product.nameKey.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTags = product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      if (!matchName && !matchTags) return false;
    }

    return true;
  });

  // Trier les produits
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (sortBy === 'price-desc') {
      return b.price - a.price;
    }
    // Nouveautés par défaut (ordre inverse des IDs pour simuler)
    return b.id - a.id;
  });

  const handleResetFilters = () => {
    setCategory('all');
    setSortBy('new');
    setOnlyUpcycled(false);
    setShowWishlistOnly(false);
    setSearchQuery('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Boutique */}
      <div className="border-b border-koundi-border pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-koundi-dark font-serif">{t('title')}</h1>
          <p className="text-xs text-koundi-muted mt-1">
            {sortedProducts.length} {t('results')}
          </p>
        </div>

        {/* Barre de Recherche Locale */}
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 h-4 w-4 text-koundi-muted top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('back') + '...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-koundi-border bg-koundi-light py-2 pl-9 pr-4 text-xs"
          />
        </div>
      </div>

      <div className="mt-8 lg:grid lg:grid-cols-4 lg:gap-8">
        {/* Barre de filtres latérale (Desktop) / Supérieure (Mobile) */}
        <div className="space-y-6 lg:col-span-1">
          <div className="flex items-center gap-2 font-bold text-sm text-koundi-dark uppercase tracking-wider pb-3 border-b border-koundi-light">
            <SlidersHorizontal className="h-4 w-4 text-koundi-orange" />
            {t('filters')}
          </div>

          {/* Onglets Catégories */}
          <div>
            <h3 className="text-xs font-bold uppercase text-koundi-dark mb-3">{t('filterCategory')}</h3>
            <div className="flex flex-col gap-1">
              {(['all', 'bags', 'accessories', 'clothing', 'decor'] as CategoryType[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setCategory(cat);
                    setShowWishlistOnly(false);
                  }}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    category === cat && !showWishlistOnly
                      ? 'bg-koundi-dark text-white'
                      : 'hover:bg-koundi-light text-koundi-muted hover:text-koundi-dark'
                  }`}
                >
                  {cat === 'all' ? t('filterAll') : cat === 'bags' ? t('catBags') : cat === 'accessories' ? t('catAccessories') : cat === 'clothing' ? t('catClothing') : t('catDecor')}
                </button>
              ))}
            </div>
          </div>

          {/* Tri par */}
          <div>
            <h3 className="text-xs font-bold uppercase text-koundi-dark mb-3">{t('sortBy')}</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortType)}
              className="w-full rounded-lg border border-koundi-border bg-white p-2.5 text-xs"
            >
              <option value="new">{t('sortNew')}</option>
              <option value="price-asc">{t('sortPriceAsc')}</option>
              <option value="price-desc">{t('sortPriceDesc')}</option>
            </select>
          </div>

          {/* Matières Spéciales */}
          <div className="space-y-3 pt-3 border-t border-koundi-light">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-koundi-dark cursor-pointer">
              <input
                type="checkbox"
                checked={onlyUpcycled}
                onChange={(e) => setOnlyUpcycled(e.target.checked)}
                className="rounded border-koundi-border text-koundi-orange focus:ring-koundi-orange"
              />
              {t('upcycledProducts')}
            </label>

            <label className="flex items-center gap-2.5 text-xs font-semibold text-koundi-dark cursor-pointer">
              <input
                type="checkbox"
                checked={showWishlistOnly}
                onChange={(e) => {
                  setShowWishlistOnly(e.target.checked);
                  if (e.target.checked) setCategory('all');
                }}
                className="rounded border-koundi-border text-koundi-orange focus:ring-koundi-orange"
              />
              {t('wishlistOnly')} ({wishlist.length})
            </label>
          </div>

          {/* Réinitialiser les filtres */}
          <button
            onClick={handleResetFilters}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-koundi-border hover:border-koundi-orange bg-white px-4 py-2.5 text-xs font-bold text-koundi-dark hover:text-koundi-orange transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t('reset')}
          </button>
        </div>

        {/* Grille de Produits */}
        <div className="mt-8 lg:mt-0 lg:col-span-3">
          {sortedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-koundi-border rounded-2xl bg-koundi-light/20">
              <SlidersHorizontal className="h-10 w-10 text-koundi-muted mb-4" />
              <h3 className="text-base font-bold text-koundi-dark">{t('noProducts')}</h3>
              <p className="text-xs text-koundi-muted mt-2">{t('tryAgain')}</p>
              <button
                onClick={handleResetFilters}
                className="mt-6 rounded-xl bg-koundi-dark px-6 py-2 text-xs font-semibold text-white hover:bg-[#C2450C]"
              >
                {t('reset')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
