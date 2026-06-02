'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Link } from '@/i18n/routing';
import ProductCard from '@/components/ProductCard';
import { ArrowLeft, Star, Heart, ShieldCheck, Truck, RefreshCw, Send, Plus, Minus, Check, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  // Déballer les paramètres asynchrones selon le standard Next.js 15 / React 19
  const { id } = React.use(params);
  const t = useTranslations('Product');
  const tShop = useTranslations('Shop');
  const tProd = useTranslations('Products');
  const tHome = useTranslations('Home');

  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  
  // États pour les Avis
  const [reviews, setReviews] = useState([
    { id: 1, author: "Awa T.", rating: 5, date: "15/05/2026", comment: "Absolument magnifique ! Les finitions sont impeccables." },
    { id: 2, author: "Mamadou D.", rating: 4, date: "02/04/2026", comment: "Très beau produit, livraison rapide et bien emballé." }
  ]);
  const [newAuthor, setNewAuthor] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  // Remettre la quantité à 1 quand on change de produit
  useEffect(() => {
    setQuantity(1);
    setReviewSubmitted(false);
  }, [id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-koundi-dark">{t('notFound')}</h1>
        <Link href="/shop" className="mt-4 inline-block text-koundi-orange font-bold hover:underline">
          {t('backToShop')}
        </Link>
      </div>
    );
  }

  const favorite = isInWishlist(product.id);
  const productName = tProd(product.nameKey);
  const productDesc = tProd(product.descKey);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAuthor.trim() && newComment.trim()) {
      const review = {
        id: Date.now(),
        author: newAuthor,
        rating: newRating,
        date: new Date().toLocaleDateString('fr-FR'),
        comment: newComment
      };
      setReviews([review, ...reviews]);
      setNewAuthor('');
      setNewComment('');
      setNewRating(5);
      setReviewSubmitted(true);
      setTimeout(() => setReviewSubmitted(false), 3000);
    }
  };

  // Sélectionner des produits similaires (même catégorie, sauf lui-même)
  const similarProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Bouton Retour */}
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs font-bold text-koundi-muted hover:text-koundi-dark transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        {tShop('back')}
      </Link>

      {/* Détails Produit */}
      <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-start">
        {/* Colonne Image */}
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-koundi-light border border-koundi-border p-4 shadow-sm">
          <img
            src={`/assets/${product.image}`}
            alt={productName}
            className="h-full w-full object-cover rounded-2xl"
          />
          {product.isUpcycled && (
            <span className="absolute top-6 left-6 rounded-full bg-koundi-orange px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
              {tShop('upcycledBadge')}
            </span>
          )}
        </div>

        {/* Colonne Infos */}
        <div className="mt-8 lg:mt-0 flex flex-col">
          <span className="text-xs font-semibold uppercase tracking-wider text-koundi-muted">
            {product.category}
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-koundi-dark font-serif">
            {productName}
          </h1>

          {/* Notes */}
          <div className="mt-3 flex items-center gap-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? 'fill-koundi-orange text-koundi-orange'
                      : 'text-koundi-gray'
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-bold text-koundi-dark">
                {product.rating} ({product.reviewsCount} {t('reviewsCount')})
              </span>
            </div>
          </div>

          {/* Prix */}
          <div className="mt-5 border-y border-koundi-border py-4">
            <span className="text-2xl font-black text-koundi-dark">
              {new Intl.NumberFormat(tHome('localeCode')).format(product.price)} {tHome('currency')}
            </span>
          </div>

          {/* Description */}
          <p className="mt-6 text-sm text-koundi-muted leading-relaxed">
            {productDesc}
          </p>

          {/* Actions : Quantité, Ajout Panier, Favoris */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            {/* Sélecteur de quantité */}
            <div className="flex items-center justify-between border border-koundi-border rounded-xl bg-koundi-light/50 px-4 py-3 sm:w-32">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-koundi-muted hover:text-koundi-orange transition-colors p-1"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-bold text-koundi-dark">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-koundi-muted hover:text-koundi-orange transition-colors p-1"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Bouton Ajouter */}
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`flex-grow flex items-center justify-center gap-3 rounded-xl py-4 px-8 text-sm font-bold text-white transition-all shadow-lg ${
                added
                  ? 'bg-green-600 text-white'
                  : 'bg-koundi-dark hover:bg-[#C2450C] text-white'
              }`}
            >
              {added ? (
                <>
                  <Check className="h-5 w-5" />
                  {tShop('added')}
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" />
                  {tShop('addToCart')}
                </>
              )}
            </button>

            {/* Bouton Favoris */}
            <button
              onClick={() => toggleWishlist(product)}
              className={`flex items-center justify-center rounded-xl border border-koundi-border p-4 shadow-sm hover:bg-koundi-light transition-colors ${
                favorite ? 'text-koundi-red bg-koundi-red/5 border-koundi-red/20' : 'text-koundi-dark/40 bg-white'
              }`}
              aria-label="Toggle wishlist"
            >
              <Heart className={`h-5 w-5 ${favorite ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Engagements Qualité */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-koundi-border pt-8 text-[11px] text-koundi-muted font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{t('handmade')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{t('upcycled')}</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{t('heritage')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-koundi-orange shrink-0" />
              <span>{t('unique')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION DES AVIS CLIENTS */}
      <section className="mt-16 border-t border-koundi-border pt-12">
        <h2 className="text-xl font-bold text-koundi-dark font-serif mb-8">{t('reviews')}</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Liste des Avis */}
          <div className="lg:col-span-2 space-y-6">
            {reviews.length === 0 ? (
              <p className="text-sm text-koundi-muted">{t('noReviews')}</p>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="border-b border-koundi-light pb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-koundi-dark">{rev.author}</span>
                    <span className="text-[10px] text-koundi-muted">{rev.date}</span>
                  </div>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < rev.rating
                            ? 'fill-koundi-orange text-koundi-orange'
                            : 'text-koundi-gray'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-koundi-muted leading-relaxed">{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          {/* Formulaire Laisser Avis */}
          <div className="rounded-2xl border border-koundi-border p-6 bg-koundi-light/20">
            <h3 className="text-sm font-bold text-koundi-dark mb-4">{t('addReview')}</h3>
            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                  {t('authorPlaceholder')}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t('authorExample')}
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full rounded-xl border border-koundi-border bg-white px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                  {t('ratingLabel')}
                </label>
                <select
                  value={newRating}
                  onChange={(e) => setNewRating(Number(e.target.value))}
                  className="w-full rounded-xl border border-koundi-border bg-white px-3 py-2 text-xs"
                >
                  <option value={5}>5 {t('stars')}</option>
                  <option value={4}>4 {t('stars')}</option>
                  <option value={3}>3 {t('stars')}</option>
                  <option value={2}>2 {t('stars')}</option>
                  <option value={1}>1 {t('star')}</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-koundi-muted mb-1.5">
                  {t('commentLabel')}
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder={t('commentPlaceholder')}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full rounded-xl border border-koundi-border bg-white p-3 text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-koundi-dark py-2.5 text-xs font-bold text-white hover:bg-[#C2450C] transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                {t('submitReview')}
              </button>

              {reviewSubmitted && (
                <p className="text-center text-[10px] font-bold text-green-600">
                  {t('reviewSuccess')}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* SECTION DES PRODUITS SIMILAIRES */}
      {similarProducts.length > 0 && (
        <section className="mt-16 border-t border-koundi-border pt-12">
          <h2 className="text-xl font-bold text-koundi-dark font-serif mb-8">{t('similar')}</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
