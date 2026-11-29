import React from 'react';
import { WhatsAppIcon } from './Icons';
import mrunalNavyFront from '../assets/products/mrunal/mrunal_navy_full_front.jpg';
import aariyanaGoldFront from '../assets/products/aariyana/aariyana_gold_front_full.jpg';
import sareeTissueGold from '../assets/products/saree_tissue_gold.jpg';
import './EditorialStudioBanner.css';

export interface EditorialStudioBannerProps {
  wordmark?: string;
  tagline?: string;
  subtitle?: string;
  badge?: string;
  topBarLeftText?: string;
  onTopBarLeft?: () => void;
  topActionText?: string;
  onTopAction?: () => void;
  provenanceText?: string;
  models?: {
    left: string;
    center: string;
    right: string;
  };
  singleBackgroundImage?: string;
  marqueeItems?: string[];
  onOpenMenu?: () => void;
  onExplore?: () => void;
}

const DEFAULT_MARQUEE = [
  'SilkForge',
  'Atelier22',
  'PrismPattern',
  'EchoThread',
  'ModuFabric',
  'TerraStitch',
  'Kanchipuram Guild',
  'Varanasi Pit-Looms',
  'Pure Mulberry Silk',
  'Tested Gold Zari',
  'Kadwa Meenakari',
  'Liquid Tissue',
];

export const EditorialStudioBanner: React.FC<EditorialStudioBannerProps> = ({
  wordmark = 'pavun',
  tagline = 'Pavun turns centuries of handloom silk weaving into photoreal heirloom looks you can drape, celebrate and produce—in one place.',
  topBarLeftText = '• Menu',
  onTopBarLeft,
  topActionText = '→ Start Atelier Consultation',
  onTopAction,
  provenanceText = 'Trusted by 400+ master weavers and atelier craft houses worldwide',
  models = {
    left: mrunalNavyFront,
    center: aariyanaGoldFront,
    right: sareeTissueGold,
  },
  singleBackgroundImage,
  marqueeItems = DEFAULT_MARQUEE,
  onOpenMenu,
  onExplore,
}) => {
  return (
    <section className="pavun-studio-hero" aria-label={`${wordmark} Editorial Studio Banner`}>
      {/* Background Cyclorama Stage */}
      <div className="pavun-studio-stage">
        {/* Ambient Studio Lighting Glow */}
        <div className="pavun-studio-light-radial" />

        {/* Top Minimalist Utility Row */}
        <header className="pavun-studio-topbar">
          <button
            type="button"
            className="pavun-studio-menu-btn"
            onClick={onTopBarLeft || onOpenMenu}
            aria-label="Navigation Action"
          >
            {topBarLeftText.startsWith('•') ? (
              <>
                <span className="pavun-studio-dot" /> {topBarLeftText.replace('•', '').trim()}
              </>
            ) : (
              topBarLeftText
            )}
          </button>

          <button
            type="button"
            className="pavun-studio-cta-btn"
            onClick={onTopAction || onExplore}
          >
            {topActionText}
          </button>
        </header>

        {/* Center 3-Model Studio Lineup or Cinematic Wide Background */}
        <div className="pavun-studio-models-stage">
          {singleBackgroundImage ? (
            <div className="pavun-studio-single-bg">
              <img
                src={singleBackgroundImage}
                alt={`${wordmark} couture collection`}
                className="pavun-studio-single-img"
              />
              <div className="pavun-studio-single-overlay" />
            </div>
          ) : (
            <div className="pavun-studio-lineup">
              {/* Floor Shadow Plane */}
              <div className="pavun-studio-floor-shadow" />

              {/* Model 1: Left */}
              <div className="pavun-studio-model pavun-studio-model--left">
                <div className="pavun-studio-model__img-wrap">
                  <img
                    src={models.left}
                    alt="Pavun couture left silhouette"
                    className="pavun-studio-model__img"
                  />
                  <div className="pavun-studio-model__shadow" />
                </div>
              </div>

              {/* Model 2: Center (Flagship Hero) */}
              <div className="pavun-studio-model pavun-studio-model--center">
                <div className="pavun-studio-model__img-wrap">
                  <img
                    src={models.center}
                    alt="Pavun couture center silhouette"
                    className="pavun-studio-model__img"
                  />
                  <div className="pavun-studio-model__shadow" />
                </div>
              </div>

              {/* Model 3: Right */}
              <div className="pavun-studio-model pavun-studio-model--right">
                <div className="pavun-studio-model__img-wrap">
                  <img
                    src={models.right}
                    alt="Pavun couture right silhouette"
                    className="pavun-studio-model__img"
                  />
                  <div className="pavun-studio-model__shadow" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Overlay Content: Massive Lowercase Wordmark on Left + Editorial Narrative on Right */}
        <div className="pavun-studio-content-row">
          <div className="pavun-studio-wordmark-wrap">
            <h1 className="pavun-studio-wordmark">{wordmark}</h1>
          </div>

          <div className="pavun-studio-tagline-wrap">
            <p className="pavun-studio-tagline">{tagline}</p>
          </div>
        </div>

        {/* Bottom Bar: Provenance + Socials + Running Ticker */}
        <footer className="pavun-studio-bottombar">
          <div className="pavun-studio-bottom-meta">
            <span className="pavun-studio-provenance">{provenanceText}</span>

            <div className="pavun-studio-socials">
              <button
                type="button"
                className="pavun-studio-social-icon"
                onClick={onTopAction}
                aria-label="Atelier WhatsApp Concierge"
              >
                <WhatsAppIcon size={14} />
              </button>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="pavun-studio-social-link"
                aria-label="Instagram"
              >
                ig
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="pavun-studio-social-link"
                aria-label="Twitter / X"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Running Brand / Atelier Marquee Ribbon */}
          <div className="pavun-studio-marquee-wrap">
            <div className="pavun-studio-marquee">
              <div className="pavun-studio-marquee-track">
                {marqueeItems.concat(marqueeItems).map((item, idx) => (
                  <span key={`${item}-${idx}`} className="pavun-studio-marquee-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default EditorialStudioBanner;
