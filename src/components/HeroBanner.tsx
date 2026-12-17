import React from 'react';
import Logo from './Logo';
import leftBannerImg from '../assets/new_banner_sarees/hero_left_saree.jpg';
import rightBannerImg from '../assets/new_banner_sarees/hero_right_saree.jpg';
import './HeroBanner.css';

interface HeroBannerProps {
  onOpenCustomerCare?: () => void;
  onExploreCategory?: (category: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onExploreCategory }) => {
  return (
    <section className="pavun-split-hero" aria-label="Featured Saree Three-Panel Banner">
      {/* Centered Gold Logo Over Hero Banner */}
      <div className="pavun-split-hero__logo">
        <Logo variant="header" color="gold" />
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
