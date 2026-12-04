import React from 'react';
import poster1 from '../assets/new_banner_sarees/saree_bridal_ornate_desktop.jpg';
import './HeroBanner.css';

interface HeroBannerProps {
  onOpenCustomerCare?: () => void;
  onExploreCategory?: (category: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onExploreCategory }) => {
  return (
    <section className="pavun-hero" aria-label="Featured Saree Video Banner">
      <div className="pavun-hero__slider">
        <div className="pavun-hero__slide pavun-hero__slide--active">
          <video
            className="pavun-hero__video"
            src="/videos/hero_banner.mp4"
            poster={poster1}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
          <div className="pavun-hero__scrim" aria-hidden="true" />
        </div>
      </div>

      {/* Editorial Overlay Content */}
      <div className="pavun-hero__content">
        <h1 className="pavun-hero__title">THE WEDDING CHAPTER</h1>
        <p className="pavun-hero__subtitle">
          Handcrafted heirloom saree motifs, bespoke zardozi, and timeless Indian royalty.
        </p>
        <button
          type="button"
          className="pavun-hero__btn"
          onClick={() => onExploreCategory?.('sarees')}
        >
          EXPLORE COLLECTION
        </button>
      </div>
    </section>
  );
};

export default HeroBanner;
