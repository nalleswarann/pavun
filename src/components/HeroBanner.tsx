import React, { useState } from 'react';
import EditorialStudioBanner from './EditorialStudioBanner';
import mrunalNavyFront from '../assets/products/mrunal/mrunal_navy_full_front.jpg';
import aariyanaGoldFront from '../assets/products/aariyana/aariyana_gold_front_full.jpg';
import sareeTissueGold from '../assets/products/saree_tissue_gold.jpg';

import sareeCrimsonBridal from '../assets/products/saree_crimson_bridal.jpg';
import edit2IvoryBrides from '../assets/new_images/edit_2_ivory_brides.jpg';
import edit3BurgundyVelvet from '../assets/new_images/edit_3_burgundy_velvet.jpg';
import edit4TurquoiseDrape from '../assets/new_images/edit_4_turquoise_drape.jpg';
import edit5CrimsonVeil from '../assets/new_images/edit_5_crimson_veil.jpg';

import { WhatsAppIcon, CloseIcon } from './Icons';
import './HeroBanner.css';

interface HeroBannerProps {
  onOpenCustomerCare?: () => void;
  onExploreCategory?: (category: string) => void;
}

interface GalleryItem {
  id: string;
  image: string;
  title: string;
  tag: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'crimson-bridal-saree',
    image: sareeCrimsonBridal,
    title: 'Shahi Lal Bridal Banarasi Saree',
    tag: 'Pure Handloom Silk',
    alt: 'Royal bride wearing pure crimson Banarasi silk saree with antique gold zari',
  },
  {
    id: 'ivory-brides',
    image: edit2IvoryBrides,
    title: 'The Sisterhood of Banarasi Silk',
    tag: 'Hand-Woven Heirlooms',
    alt: 'Two royal women draped in ivory and gold handwoven silk sarees',
  },
  {
    id: 'burgundy-velvet',
    image: edit3BurgundyVelvet,
    title: 'Heritage Zardozi Bridal Saree',
    tag: 'Hand-Embroidered Zari',
    alt: 'Regal Indian bride in gold and crimson embroidered handloom saree with jewelry',
  },
  {
    id: 'turquoise-saree-drape',
    image: edit4TurquoiseDrape,
    title: 'Feroza Blue Silk Saree Drape',
    tag: 'Concept Saree Drape',
    alt: 'Woman wearing turquoise blue embroidered saree with polki bangles and ring',
  },
  {
    id: 'crimson-veil-pillars',
    image: edit5CrimsonVeil,
    title: 'The Mughal Pavilion Crimson Saree Veil',
    tag: 'Heirloom Saree Drape',
    alt: 'Royal woman wearing crimson silk saree with sheer pallu veil between stone pillars',
  },
];

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onOpenCustomerCare,
  onExploreCategory,
}) => {
  const [activeLightboxImage, setActiveLightboxImage] = useState<GalleryItem | null>(null);

  const handleCtaClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    if (onExploreCategory) {
      onExploreCategory(target.replace('#', ''));
    }
  };

  return (
    <div className="pavun-experience" id="home">
      
      {/* =========================================================================
          SECTION 1: Modern Editorial Studio Banner (Reference Design)
          ========================================================================= */}
      <EditorialStudioBanner
        wordmark="pavun"
        tagline="Pavun turns centuries of handloom silk weaving into photoreal heirloom looks you can drape, celebrate and produce—in one place."
        topActionText="→ Explore New Season"
        onTopAction={() => {
          if (onExploreCategory) onExploreCategory('sarees');
          const el = document.getElementById('wedding-chapter-gallery');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        provenanceText="Trusted by 400+ master weavers and atelier craft houses worldwide"
        models={{
          left: mrunalNavyFront,
          center: aariyanaGoldFront,
          right: sareeTissueGold,
        }}
        onOpenMenu={onOpenCustomerCare}
        onExplore={() => {
          if (onExploreCategory) onExploreCategory('sarees');
        }}
      />

      {/* =========================================================================
          SECTION 2: The Wedding Chapter Curated Editorial Grid (From Reference)
          ========================================================================= */}
      <section className="pavun-wedding-chapter" id="wedding-chapter-gallery">
        <div className="pavun-wedding-chapter__container">
          
          <div className="pavun-wedding-chapter__grid">
            
            {/* COLUMN 1: Story Text Block + Bottom Crimson Bridal Saree Image */}
            <div className="pavun-wedding-chapter__col pavun-wedding-chapter__col--1">
              
              {/* Top Editorial Story Block */}
              <div className="pavun-wedding-chapter__story-card">
                <span className="pavun-wedding-chapter__story-tag pavun-reveal-eyebrow">HAUTE COUTURE BRIDAL</span>
                <h2 className="pavun-wedding-chapter__story-title pavun-reveal-title">THE WEDDING CHAPTER</h2>
                <div className="pavun-wedding-chapter__story-divider pavun-reveal-divider" />
                <p className="pavun-wedding-chapter__story-desc pavun-reveal-text">
                  Inspired by nature and handcrafted with intention, The Wedding Chapter celebrates love through meaningful motifs, heirloom silk weaves and timeless saree draping artistry.
                </p>
                <p className="pavun-wedding-chapter__story-tagline pavun-reveal-text">
                  A bridal saree collection designed to be remembered.
                </p>
                <a
                  href="#sarees"
                  className="pavun-wedding-chapter__story-btn pavun-reveal-text"
                  onClick={(e) => handleCtaClick(e, '#sarees')}
                >
                  <span>EXPLORE SAREES</span>
                  <span className="pavun-wedding-chapter__btn-line" />
                </a>
              </div>

              {/* Bottom Image: Crimson Bridal Banarasi Saree */}
              <div
                className="pavun-wedding-chapter__photo-card pavun-reveal-img"
                onClick={() => setActiveLightboxImage(GALLERY_ITEMS[0])}
              >
                <div className="pavun-wedding-chapter__photo-wrap">
                  <img
                    src={GALLERY_ITEMS[0].image}
                    alt={GALLERY_ITEMS[0].alt}
                    className="pavun-wedding-chapter__img"
                    loading="lazy"
                  />
                  <div className="pavun-wedding-chapter__photo-overlay">
                    <span className="pavun-wedding-chapter__photo-tag">{GALLERY_ITEMS[0].tag}</span>
                    <h4 className="pavun-wedding-chapter__photo-title">{GALLERY_ITEMS[0].title}</h4>
                    <span className="pavun-wedding-chapter__photo-view">VIEW DETAILS +</span>
                  </div>
                </div>
              </div>

            </div>

            {/* COLUMN 2: Ivory Saree Brides Top + Burgundy Velvet Saree Blouse Bottom */}
            <div className="pavun-wedding-chapter__col pavun-wedding-chapter__col--2">
              
              {/* Top Image: Ivory Brides in Sarees */}
              <div
                className="pavun-wedding-chapter__photo-card pavun-wedding-chapter__photo-card--tall pavun-reveal-img"
                onClick={() => setActiveLightboxImage(GALLERY_ITEMS[1])}
              >
                <div className="pavun-wedding-chapter__photo-wrap">
                  <img
                    src={GALLERY_ITEMS[1].image}
                    alt={GALLERY_ITEMS[1].alt}
                    className="pavun-wedding-chapter__img"
                    loading="lazy"
                  />
                  <div className="pavun-wedding-chapter__photo-overlay">
                    <span className="pavun-wedding-chapter__photo-tag">{GALLERY_ITEMS[1].tag}</span>
                    <h4 className="pavun-wedding-chapter__photo-title">{GALLERY_ITEMS[1].title}</h4>
                    <span className="pavun-wedding-chapter__photo-view">VIEW DETAILS +</span>
                  </div>
                </div>
              </div>

              {/* Bottom Image: Velvet Blouse with Saree Drape */}
              <div
                className="pavun-wedding-chapter__photo-card pavun-reveal-img"
                onClick={() => setActiveLightboxImage(GALLERY_ITEMS[2])}
              >
                <div className="pavun-wedding-chapter__photo-wrap">
                  <img
                    src={GALLERY_ITEMS[2].image}
                    alt={GALLERY_ITEMS[2].alt}
                    className="pavun-wedding-chapter__img"
                    loading="lazy"
                  />
                  <div className="pavun-wedding-chapter__photo-overlay">
                    <span className="pavun-wedding-chapter__photo-tag">{GALLERY_ITEMS[2].tag}</span>
                    <h4 className="pavun-wedding-chapter__photo-title">{GALLERY_ITEMS[2].title}</h4>
                    <span className="pavun-wedding-chapter__photo-view">VIEW DETAILS +</span>
                  </div>
                </div>
              </div>

            </div>

            {/* COLUMN 3: Turquoise Saree Drape Top + Crimson Saree Veil Bottom */}
            <div className="pavun-wedding-chapter__col pavun-wedding-chapter__col--3">
              
              {/* Top Image: Turquoise Blue Saree Drape */}
              <div
                className="pavun-wedding-chapter__photo-card pavun-wedding-chapter__photo-card--tall pavun-reveal-img"
                onClick={() => setActiveLightboxImage(GALLERY_ITEMS[3])}
              >
                <div className="pavun-wedding-chapter__photo-wrap">
                  <img
                    src={GALLERY_ITEMS[3].image}
                    alt={GALLERY_ITEMS[3].alt}
                    className="pavun-wedding-chapter__img"
                    loading="lazy"
                  />
                  <div className="pavun-wedding-chapter__photo-overlay">
                    <span className="pavun-wedding-chapter__photo-tag">{GALLERY_ITEMS[3].tag}</span>
                    <h4 className="pavun-wedding-chapter__photo-title">{GALLERY_ITEMS[3].title}</h4>
                    <span className="pavun-wedding-chapter__photo-view">VIEW DETAILS +</span>
                  </div>
                </div>
              </div>

              {/* Bottom Image: Crimson Veil with Stone Pillars */}
              <div
                className="pavun-wedding-chapter__photo-card pavun-reveal-img"
                onClick={() => setActiveLightboxImage(GALLERY_ITEMS[4])}
              >
                <div className="pavun-wedding-chapter__photo-wrap">
                  <img
                    src={GALLERY_ITEMS[4].image}
                    alt={GALLERY_ITEMS[4].alt}
                    className="pavun-wedding-chapter__img"
                    loading="lazy"
                  />
                  <div className="pavun-wedding-chapter__photo-overlay">
                    <span className="pavun-wedding-chapter__photo-tag">{GALLERY_ITEMS[4].tag}</span>
                    <h4 className="pavun-wedding-chapter__photo-title">{GALLERY_ITEMS[4].title}</h4>
                    <span className="pavun-wedding-chapter__photo-view">VIEW DETAILS +</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Lightbox Modal for Full View */}
      {activeLightboxImage && (
        <div
          className="pavun-lightbox"
          onClick={() => setActiveLightboxImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="pavun-lightbox__content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="pavun-lightbox__close"
              onClick={() => setActiveLightboxImage(null)}
              aria-label="Close Preview"
            >
              <CloseIcon size={24} />
            </button>
            <img
              src={activeLightboxImage.image}
              alt={activeLightboxImage.alt}
              className="pavun-lightbox__img"
            />
            <div className="pavun-lightbox__caption">
              <span className="pavun-lightbox__tag">{activeLightboxImage.tag}</span>
              <h3 className="pavun-lightbox__title">{activeLightboxImage.title}</h3>
              <p className="pavun-lightbox__desc">{activeLightboxImage.alt}</p>
              <div className="pavun-lightbox__actions">
                <a
                  href="#customer-care"
                  className="pavun-lightbox__inquire-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveLightboxImage(null);
                    if (onOpenCustomerCare) onOpenCustomerCare();
                  }}
                >
                  <WhatsAppIcon size={16} />
                  <span>INQUIRE ABOUT THIS HEIRLOOM SAREE</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroBanner;
