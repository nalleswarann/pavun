import React from 'react';
import type { Product } from '../types/ecommerce';
import { PRODUCTS } from '../data/products';
import sareeRaniMagentaCutout from '../assets/products/saree_rani_magenta_cutout.png';
import { ArrowRightIcon } from './Icons';
import './SareeSplitShowcaseSection.css';

interface SareeSplitShowcaseSectionProps {
  onQuickView: (product: Product) => void;
}

export const SareeSplitShowcaseSection: React.FC<SareeSplitShowcaseSectionProps> = ({
  onQuickView,
}) => {
  const featuredProduct =
    PRODUCTS.find((p) => p.id === 'sar-rani-magenta') || PRODUCTS[0];

  const sareeColorHex = '#9B0A4E';

  return (
    <section
      className="pavun-split-showcase"
      aria-label="Rani Magenta Kanjivaram Silk Saree Spotlight"
      onClick={() => onQuickView(featuredProduct)}
      style={{ '--split-saree-color': sareeColorHex } as React.CSSProperties}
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
              onQuickView(featuredProduct);
            }}
          >
            <span>SHOP THIS SAREE</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>

        <div className="pavun-split-showcase__center-col">
          <img
            src={sareeRaniMagentaCutout}
            alt="Rani Magenta Kanjivaram Pure Zari Silk Saree"
            className="pavun-split-showcase__img"
            loading="lazy"
          />
        </div>

        <div className="pavun-split-showcase__right-col">
          <span className="pavun-split-showcase__eyebrow pavun-split-showcase__eyebrow--light">
            SIGNATURE PALETTE
          </span>
          <span className="pavun-split-showcase__word pavun-split-showcase__word--right">
            MAGENTA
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
            onQuickView(featuredProduct);
          }}
        >
          <span>EXPLORE RANI MAGENTA SAREE</span>
          <ArrowRightIcon size={13} />
        </button>
      </div>
    </section>
  );
};

export default SareeSplitShowcaseSection;
