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
  image: string;
  alt: string;
  productId: string;
}

const SAREE_SLIDES: SareeColorSlide[] = [
  {
    id: 'magenta',
    colorName: 'MAGENTA',
    colorHex: '#9B0A4E',
    image: sareeMagentaCutout,
    alt: 'Rani Magenta Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-rani-magenta',
  },
  {
    id: 'gold',
    colorName: 'GOLD',
    colorHex: '#B87300',
    image: sareeGoldCutout,
    alt: 'Imperial Haldi Gold Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-06',
  },
  {
    id: 'crimson',
    colorName: 'CRIMSON',
    colorHex: '#8F0A14',
    image: sareeCrimsonCutout,
    alt: 'Shahi Crimson Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-02',
  },
  {
    id: 'emerald',
    colorName: 'EMERALD',
    colorHex: '#0B4D3B',
    image: sareeEmeraldCutout,
    alt: 'Royal Emerald Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-03',
  },
  {
    id: 'royal-blue',
    colorName: 'SAPPHIRE',
    colorHex: '#0A2472',
    image: sareeRoyalBlueCutout,
    alt: 'Royal Sapphire Blue Kanjivaram Pure Zari Silk Saree',
    productId: 'sar-mrunal-navy',
  },
];

export const SareeSplitShowcaseSection: React.FC<SareeSplitShowcaseSectionProps> = ({
  onQuickView,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  // Slow, smooth cycle with a generous 3.8s delay between transitions
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        setPrevIndex(prev);
        return (prev + 1) % SAREE_SLIDES.length;
      });
    }, 3800);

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

      {/* Content Grid: Left Label | Center Zoomed Saree | Right Color Label */}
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

        {/* Center Stacked Cutout Stage: Every Saree Locked to Same Alignment */}
        <div className="pavun-split-showcase__center-col">
          <div className="pavun-split-showcase__img-stage">
            {SAREE_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const isExiting = idx === prevIndex && !isActive;

              return (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.alt}
                  className={`pavun-split-showcase__img ${
                    isActive
                      ? 'pavun-split-showcase__img--active'
                      : isExiting
                      ? 'pavun-split-showcase__img--exiting'
                      : 'pavun-split-showcase__img--idle'
                  }`}
                  loading="eager"
                />
              );
            })}
          </div>
        </div>

        <div className="pavun-split-showcase__right-col">
          <span
            key={activeSlide.id}
            className="pavun-split-showcase__word pavun-split-showcase__word--right"
          >
            {activeSlide.colorName}
          </span>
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
