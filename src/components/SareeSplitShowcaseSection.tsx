import React, { useState, useEffect } from 'react';
import type { Product } from '../types/ecommerce';
import { PRODUCTS } from '../data/products';
import sareeMagentaCutout from '../assets/products/saree_rani_magenta_cutout.png';
import sareeGoldCutout from '../assets/products/saree_haldi_gold_cutout.png';
import sareeCrimsonCutout from '../assets/products/saree_crimson_red_cutout.png';
import sareeEmeraldCutout from '../assets/products/saree_emerald_green_cutout.png';
import sareeRoyalBlueCutout from '../assets/products/saree_royal_blue_cutout.png';
import { ArrowRightIcon } from './Icons';
import './SareeSplitShowcaseSection.css';

interface SareeSplitShowcaseSectionProps {
  onQuickView: (product: Product) => void;
}

interface SareeColorSlide {
  id: string;
  colorName: string;
  colorHex: string;
  swatchHex: string;
  image: string;
  alt: string;
  productId: string;
}

const SAREE_SLIDES: SareeColorSlide[] = [
  {
    id: 'magenta',
    colorName: 'MAGENTA',
    colorHex: '#9B0A4E',
    swatchHex: '#B80E5E',
    image: sareeMagentaCutout,
    alt: 'Rani Magenta Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-rani-magenta',
  },
  {
    id: 'gold',
    colorName: 'GOLD',
    colorHex: '#B87300',
    swatchHex: '#D98E04',
    image: sareeGoldCutout,
    alt: 'Imperial Haldi Gold Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-06',
  },
  {
    id: 'crimson',
    colorName: 'CRIMSON',
    colorHex: '#8F0A14',
    swatchHex: '#B30E1C',
    image: sareeCrimsonCutout,
    alt: 'Shahi Crimson Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-02',
  },
  {
    id: 'emerald',
    colorName: 'EMERALD',
    colorHex: '#0B4D3B',
    swatchHex: '#127359',
    image: sareeEmeraldCutout,
    alt: 'Royal Emerald Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-03',
  },
  {
    id: 'royal-blue',
    colorName: 'SAPPHIRE',
    colorHex: '#0A2472',
    swatchHex: '#1036A3',
    image: sareeRoyalBlueCutout,
    alt: 'Royal Sapphire Blue Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-mrunal-navy',
  },
];

export const SareeSplitShowcaseSection: React.FC<SareeSplitShowcaseSectionProps> = ({
  onQuickView,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Cycle saree image and matching right-half color every 2 seconds
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SAREE_SLIDES.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = SAREE_SLIDES[activeIndex];
  const baseProduct =
    PRODUCTS.find((p) => p.id === activeSlide.productId) ||
    PRODUCTS.find((p) => p.id === 'sar-rani-magenta') ||
    PRODUCTS[0];

  const handleOpenActiveSaree = () => {
    onQuickView({
      ...baseProduct,
      image: activeSlide.image,
      color: `${activeSlide.colorName} & Antique Gold`,
    });
  };

  return (
    <section
      className="pavun-split-showcase"
      aria-label="Kanjivaram Pure Silk Saree Color Spotlight"
      onClick={handleOpenActiveSaree}
      style={{ '--split-saree-color': activeSlide.colorHex } as React.CSSProperties}
    >
      {/* 50 / 50 Split Background Canvas */}
      <div className="pavun-split-showcase__bg" aria-hidden="true">
        <div className="pavun-split-showcase__bg-left" />
        <div className="pavun-split-showcase__bg-right" />
      </div>

      {/* Content Grid: Left Label | Center Cutout Saree | Right Color Label */}
      <div className="pavun-split-showcase__container">
        <div className="pavun-split-showcase__left-col">
          <span className="pavun-split-showcase__eyebrow">KANJIVARAM PURE SILK</span>
          <h2 className="pavun-split-showcase__word pavun-split-showcase__word--left">
            PAVUN
          </h2>
          <button
            type="button"
            className="pavun-split-showcase__cta"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenActiveSaree();
            }}
          >
            <span>SHOP THIS SAREE</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>

        {/* Center Stacked Cutout Stage for Seamless 2s Crossfade */}
        <div className="pavun-split-showcase__center-col">
          <div className="pavun-split-showcase__img-stage">
            {SAREE_SLIDES.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.alt}
                className={`pavun-split-showcase__img ${
                  idx === activeIndex ? 'pavun-split-showcase__img--active' : ''
                }`}
                loading="eager"
              />
            ))}
          </div>
        </div>

        <div className="pavun-split-showcase__right-col">
          <span className="pavun-split-showcase__eyebrow pavun-split-showcase__eyebrow--light">
            SIGNATURE PALETTE
          </span>
          <span
            key={activeSlide.id}
            className="pavun-split-showcase__word pavun-split-showcase__word--right"
          >
            {activeSlide.colorName}
          </span>

          {/* Interactive Color Swatch Dots */}
          <div
            className="pavun-split-showcase__swatches"
            onClick={(e) => e.stopPropagation()}
            role="tablist"
            aria-label="Saree color variants"
          >
            {SAREE_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Select ${slide.colorName} saree`}
                className={`pavun-split-showcase__swatch ${
                  idx === activeIndex ? 'pavun-split-showcase__swatch--active' : ''
                }`}
                style={{ backgroundColor: slide.swatchHex }}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Floating CTA */}
      <div className="pavun-split-showcase__mobile-cta-wrap">
        <button
          type="button"
          className="pavun-split-showcase__mobile-cta"
          onClick={(e) => {
            e.stopPropagation();
            handleOpenActiveSaree();
          }}
        >
          <span>EXPLORE {activeSlide.colorName} SAREE</span>
          <ArrowRightIcon size={13} />
        </button>
      </div>
    </section>
  );
};

export default SareeSplitShowcaseSection;
