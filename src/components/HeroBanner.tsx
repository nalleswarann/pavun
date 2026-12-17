import React, { useEffect, useState } from 'react';
import { AlignLeft, ShoppingBag, Heart, UserRound } from 'lucide-react';
import Logo from './Logo';
import leftBannerImg from '../assets/new_banner_sarees/hero_left_saree.jpg';
import rightBannerImg from '../assets/new_banner_sarees/hero_right_saree.jpg';
import './HeroBanner.css';

interface HeroBannerProps {
  cartCount?: number;
  wishlistCount?: number;
  onOpenMobileMenu?: () => void;
  onOpenCart?: () => void;
  onOpenWishlist?: () => void;
  onOpenAccount?: () => void;
  onOpenCustomerCare?: () => void;
  onExploreCategory?: (category: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  cartCount = 0,
  wishlistCount = 0,
  onOpenMobileMenu,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onExploreCategory,
}) => {
  const [fadeOpacity, setFadeOpacity] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55)));
      setFadeOpacity(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      className="pavun-split-hero"
      aria-label="Featured Saree Three-Panel Banner"
      style={{ '--hero-fade-opacity': fadeOpacity } as React.CSSProperties}
    >
      {/* Centered Gold Logo in the Middle of the Banner */}
      <div className="pavun-split-hero__center-logo">
        <Logo variant="header" color="gold" />
      </div>

      {/* Top-Left Hamburger Menu Trigger */}
      <button
        type="button"
        className="pavun-split-hero__menu-btn"
        onClick={(e) => {
          e.stopPropagation();
          onOpenMobileMenu?.();
        }}
        aria-label="Open Navigation Menu"
      >
        <AlignLeft size={24} strokeWidth={1.6} />
      </button>

      {/* Top-Right Vertical Icons: Cart first, then Profile */}
      <div className="pavun-split-hero__right-actions">
        <button
          type="button"
          className="pavun-split-hero__action-btn"
          onClick={(e) => {
            e.stopPropagation();
            onOpenCart?.();
          }}
          aria-label={`Shopping Cart, ${cartCount} items`}
          title="Cart"
        >
          <ShoppingBag size={22} strokeWidth={1.6} />
          {cartCount > 0 && (
            <span className="pavun-split-hero__badge">{cartCount}</span>
          )}
        </button>

        <button
          type="button"
          className="pavun-split-hero__action-btn"
          onClick={(e) => {
            e.stopPropagation();
            onOpenWishlist?.();
          }}
          aria-label={`Wishlist, ${wishlistCount} items`}
          title="Wishlist"
        >
          <Heart size={22} strokeWidth={1.6} />
          {wishlistCount > 0 && (
            <span className="pavun-split-hero__badge">{wishlistCount}</span>
          )}
        </button>

        <button
          type="button"
          className="pavun-split-hero__action-btn"
          onClick={(e) => {
            e.stopPropagation();
            onOpenAccount?.();
          }}
          aria-label="Account Profile"
          title="Profile"
        >
          <UserRound size={22} strokeWidth={1.6} />
        </button>
      </div>

      {/* First Panel (Left): Editorial Saree Image */}
      <div
        className="pavun-split-hero__panel"
        onClick={() => onExploreCategory?.('banarasi')}
      >
        <img
          src={leftBannerImg}
          alt="New Saree Weaves"
          className="pavun-split-hero__media pavun-split-hero__media--enhanced"
          loading="eager"
        />
      </div>

      {/* Center Panel (Middle): Full-Bleed Looping Video */}
      <div
        className="pavun-split-hero__panel"
        onClick={() => onExploreCategory?.('sarees')}
      >
        <video
          className="pavun-split-hero__media pavun-split-hero__media--enhanced"
          src="/videos/hero_banner.mp4"
          poster={rightBannerImg}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      </div>

      {/* Last Panel (Right): Editorial Saree Image */}
      <div
        className="pavun-split-hero__panel"
        onClick={() => onExploreCategory?.('kanjivaram')}
      >
        <img
          src={rightBannerImg}
          alt="Most-Loved Saree Picks"
          className="pavun-split-hero__media pavun-split-hero__media--enhanced"
          loading="eager"
        />
      </div>
    </section>
  );
};

export default HeroBanner;
