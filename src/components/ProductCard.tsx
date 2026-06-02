'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Check } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const t = useTranslations('Shop');
  const tp = useTranslations('Products');
  const th = useTranslations('Home');
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [added, setAdded] = useState(false);

  const favorite = isInWishlist(product.id);
  const productName = tp(`${product.nameKey}`);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  // Formatage du prix
  const formattedPrice = new Intl.NumberFormat(th('localeCode')).format(product.price) + ' ' + th('currency');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col w-full overflow-hidden rounded-2xl bg-white border border-koundi-border p-3 transition-all hover:shadow-xl hover:border-koundi-orange/20"
    >
      {/* Conteneur Image */}
      <Link href={`/shop/${product.id}`} className="relative aspect-square w-full overflow-hidden rounded-xl bg-koundi-light block">
        <img
          src={`/assets/${product.image}`}
          alt={productName}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badge Upcyclé */}
        {product.isUpcycled && (
          <div className="absolute top-2 left-2 rounded-full bg-koundi-dark px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {t('upcycledBadge')}
          </div>
        )}

        {/* Bouton Favoris */}
        <button
          onClick={handleWishlist}
          className={`absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition-colors hover:bg-koundi-light ${
            favorite ? 'text-koundi-red' : 'text-koundi-dark/40'
          }`}
          aria-label="Add to wishlist"
        >
          <Heart className={`h-4.5 w-4.5 ${favorite ? 'fill-current' : ''}`} />
        </button>
      </Link>

      {/* Détails Produit */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-koundi-muted">
            {t(`filterCategory`)}: {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-koundi-orange text-koundi-orange" />
            <span className="text-xs font-semibold text-koundi-dark">{product.rating}</span>
          </div>
        </div>

        <Link href={`/shop/${product.id}`} className="mt-1 block">
          <h3 className="text-sm font-semibold text-koundi-dark line-clamp-1 group-hover:text-koundi-orange transition-colors">
            {productName}
          </h3>
        </Link>

        {/* Prix et Ajout Panier */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-koundi-light">
          <span className="text-sm font-bold text-koundi-dark">{formattedPrice}</span>

          <button
            onClick={handleAddToCart}
            disabled={added}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
              added
                ? 'bg-green-600 text-white'
                : 'bg-koundi-dark text-white hover:bg-[#C2450C]'
            }`}
            aria-label="Add to cart"
          >
            {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
