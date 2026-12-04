import React, { useState } from 'react';
import type { Product } from '../types/ecommerce';
import { HeartIcon, BagIcon } from './Icons';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  isWishlisted = false,
  onToggleWishlist,
}) => {
  const [isAdded, setIsAdded] = useState(false);

  const defaultSize = product.sizes[0] || 'Standard 5.5m + 1m Blouse Piece';

  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  // Deterministic luxury rating per product id
  const hash = product.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const ratingValue = (4.5 + (hash % 5) * 0.1).toFixed(1);
  const reviewCount = 6 + (hash % 19);

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, defaultSize);
    setIsAdded(true);
    window.setTimeout(() => setIsAdded(false), 1800);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(product);
    }
  };

  return (
    <article className="pavun-product-card" onClick={() => onQuickView(product)}>
      {/* Clean Portrait Image Container */}
      <div className="pavun-product-card__media">
        <img
          src={product.image}
          alt={product.title}
          className="pavun-product-card__img"
          loading="lazy"
        />

        {/* Top-Left White Discount Pill (Reference Match) */}
        {discountPct ? (
          <span className="pavun-product-card__discount-pill">{discountPct}%</span>
        ) : (
          product.tag && <span className="pavun-product-card__discount-pill">{product.tag}</span>
        )}

        {/* Top-Right Wishlist Heart */}
        <button
          type="button"
          className={`pavun-product-card__wishlist-btn ${
            isWishlisted ? 'pavun-product-card__wishlist-btn--active' : ''
          }`}
          onClick={handleWishlistClick}
          aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <HeartIcon size={15} filled={isWishlisted} />
        </button>

        {/* Subtle Hover Quick Add Bar */}
        <div className="pavun-product-card__overlay">
          <button
            type="button"
            className={`pavun-product-card__quick-add-btn ${
              isAdded ? 'pavun-product-card__quick-add-btn--added' : ''
            }`}
            onClick={handleQuickAdd}
          >
            <BagIcon size={13} />
            <span>{isAdded ? 'ADDED TO BAG' : 'QUICK ADD'}</span>
          </button>
        </div>
      </div>

      {/* Minimalist 3-Line Typography Below Image (Reference Match) */}
      <div className="pavun-product-card__details">
        <h3 className="pavun-product-card__title">{product.title}</h3>

        <div className="pavun-product-card__pricing">
          <span className="pavun-product-card__price">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="pavun-product-card__orig-price">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="pavun-product-card__rating" aria-label={`Rated ${ratingValue} out of 5`}>
          <span className="pavun-product-card__stars" aria-hidden="true">
            ★★★★<span className="pavun-star-half">★</span>
          </span>
          <span className="pavun-product-card__rating-num">{ratingValue}</span>
          <span className="pavun-product-card__review-count">({reviewCount})</span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
