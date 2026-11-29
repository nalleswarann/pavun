import React, { useState, useMemo } from 'react';
import type { Product, SareeCategory } from '../types/ecommerce';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { WhatsAppIcon } from '../components/Icons';
import EditorialStudioBanner from '../components/EditorialStudioBanner';

import mrunalNavyFront from '../assets/products/mrunal/mrunal_navy_full_front.jpg';
import aariyanaGoldFront from '../assets/products/aariyana/aariyana_gold_front_full.jpg';
import sareeTissueGold from '../assets/products/saree_tissue_gold.jpg';
import sareeBanarasiKatan from '../assets/products/saree_banarasi_katan.jpg';
import sareeCrimsonBridal from '../assets/products/saree_crimson_bridal.jpg';
import sareeRoyalEmerald from '../assets/products/saree_royal_emerald.jpg';
import sareeKanjivaramTemple from '../assets/products/saree_kanjivaram_temple.jpg';
import sareeHeritagePatan from '../assets/products/saree_heritage_patan.jpg';
import sareeChampagneTissue from '../assets/products/saree_champagne_tissue.jpg';
import sareeFloralOrganza from '../assets/products/saree_floral_organza.jpg';
import sareeOrganzaPastel from '../assets/products/saree_organza_pastel.jpg';
import sareeChanderiHeritage from '../assets/products/saree_chanderi_heritage.jpg';
import './CollectionPage.css';

interface CollectionPageProps {
  pageId: SareeCategory;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onNavigateHome: () => void;
  onOpenCustomerCare: () => void;
}

interface PageMeta {
  title: string;
  tagline: string;
  subcategories: string[];
  bannerDesc: string;
}

const META_MAP: Record<SareeCategory, PageMeta> = {
  sarees: {
    title: 'HERITAGE HANDLOOM SAREES',
    tagline: 'Varanasi Pit-Looms, Kanjivaram & Metallic Tissue Drapes',
    subcategories: ['All', 'Banarasi Katan Silk', 'Kanjivaram Temple Silk', 'Tissue & Gold Weaves', 'Organza & Chanderi', 'Concept Drapes'],
    bannerDesc:
      'Centuries of Indian weaving heritage captured in pure katan silk, intricate silver zari jaal, and featherlight gold tissue drapes created by generational weavers.',
  },
  banarasi: {
    title: 'IMPERIAL BANARASI KATAN SILK',
    tagline: 'Sacred Pit-Looms of Varanasi',
    subcategories: ['All', 'Banarasi Katan Silk'],
    bannerDesc:
      'Woven with real tested gold and silver zari on centuries-old Varanasi pit looms by master artisans.',
  },
  kanjivaram: {
    title: 'SACRED KANJIVARAM TEMPLE SILKS',
    tagline: 'Korvai Weaves & Heavy Mulberry Silk',
    subcategories: ['All', 'Kanjivaram Temple Silk', 'Heritage Handloom'],
    bannerDesc:
      'Interlocking Korvai borders and rich contrast zari pallus woven with 3-ply pure mulberry silk.',
  },
  tissue: {
    title: 'PURE GOLD TISSUE & ZARI DRAPES',
    tagline: 'Liquid-Gold Red Carpet Silhouettes',
    subcategories: ['All', 'Tissue & Gold Weaves', 'Concept Drapes'],
    bannerDesc:
      'Ethereal metallic weaves offering a fluid liquid-gold drape that glimmers under evening chandeliers.',
  },
  organza: {
    title: 'GOSSAMER ORGANZA & CHANDERI',
    tagline: 'Hand-Painted Florals & Scalloped Zardozi',
    subcategories: ['All', 'Organza & Chanderi'],
    bannerDesc:
      'Airy, featherlight sheer silks hand-painted with botanical blooms and framed by exquisite pearl and zardozi borders.',
  },
};

const CATEGORY_BANNER_CONFIG: Record<
  SareeCategory,
  {
    wordmark: string;
    tagline: string;
    provenanceText: string;
    marqueeItems: string[];
    models: { left: string; center: string; right: string };
  }
> = {
  sarees: {
    wordmark: 'pavun',
    tagline:
      'Centuries of Indian handloom heritage captured in pure katan silk, intricate zari jaal, and liquid-gold tissue drapes woven for royalty.',
    provenanceText: 'Curated Selection of 400+ Handloom Silks & Heirloom Drapes',
    marqueeItems: ['Varanasi Pit-Looms', 'Kanchipuram Silk', 'Tissue & Zari', 'Kadwa Jaal', 'Organza Sheers', 'Chanderi Weaves'],
    models: {
      left: mrunalNavyFront,
      center: aariyanaGoldFront,
      right: sareeTissueGold,
    },
  },
  banarasi: {
    wordmark: 'banarasi',
    tagline:
      'Woven with real tested gold and silver zari on centuries-old Varanasi pit looms by generational artisans along the sacred Ganga ghats.',
    provenanceText: 'Imperial Varanasi Pit-Looms • Pure Katan Mulberry Silk',
    marqueeItems: ['Shahi Katan Silk', 'Kadwa Meenakari', 'Tested Silver Zari', 'Roopa Sona Jaal', 'Ganga Ghat Weavers'],
    models: {
      left: sareeBanarasiKatan,
      center: sareeCrimsonBridal,
      right: sareeRoyalEmerald,
    },
  },
  kanjivaram: {
    wordmark: 'kanjivaram',
    tagline:
      'Interlocking Korvai borders and rich contrast zari pallus woven with 3-ply pure mulberry silk honoring sacred South Indian temple architecture.',
    provenanceText: 'Sacred Korvai Weaves • 24K Gold Dipped Zari Guild',
    marqueeItems: ['Korvai Interlock', 'Temple Gopuram Borders', '3-Ply Mulberry Silk', 'Pure Gold Zari', 'Kanchipuram Guild'],
    models: {
      left: sareeKanjivaramTemple,
      center: sareeHeritagePatan,
      right: sareeCrimsonBridal,
    },
  },
  tissue: {
    wordmark: 'tissue',
    tagline:
      'Ethereal metallic weaves offering a fluid liquid-gold drape that glimmers under evening chandeliers and red-carpet galas worldwide.',
    provenanceText: 'Liquid-Gold Red Carpet Silhouettes • Tested Metallic Zari',
    marqueeItems: ['Liquid Gold Drape', 'Champagne Metallic Zari', 'Ultra-Lightweight', 'Modern Regal Drapes', 'Soiree Silhouettes'],
    models: {
      left: sareeChampagneTissue,
      center: aariyanaGoldFront,
      right: sareeTissueGold,
    },
  },
  organza: {
    wordmark: 'organza',
    tagline:
      'Airy, featherlight sheer silks hand-painted with botanical blooms and framed by exquisite pearl and zardozi scalloped borders.',
    provenanceText: 'Gossamer Hand-Painted Florals • Scalloped Pearl Zardozi',
    marqueeItems: ['Gossamer Silk Sheer', 'Hand-Painted Florals', 'Scalloped Zardozi', 'Pastel Heritage', 'Chanderi Weaves'],
    models: {
      left: sareeFloralOrganza,
      center: sareeOrganzaPastel,
      right: sareeChanderiHeritage,
    },
  },
};

export const CollectionPage: React.FC<CollectionPageProps> = ({
  pageId,
  onQuickView,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
  onNavigateHome,
  onOpenCustomerCare,
}) => {
  const meta = META_MAP[pageId] || META_MAP.sarees;
  const [selectedSubcat, setSelectedSubcat] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  // Filter products by saree category
  const baseProducts = useMemo(() => {
    if (pageId === 'sarees') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === pageId);
  }, [pageId]);

  // Unique colors available in this category
  const availableColors = useMemo(() => {
    const set = new Set<string>();
    baseProducts.forEach((p) => set.add(p.color));
    return ['All', ...Array.from(set)];
  }, [baseProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...baseProducts];

    if (selectedSubcat !== 'All') {
      result = result.filter(
        (p) => p.subcategory.toLowerCase().includes(selectedSubcat.toLowerCase())
      );
    }

    if (selectedColor !== 'All') {
      result = result.filter((p) => p.color === selectedColor);
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [baseProducts, selectedSubcat, selectedColor, sortBy]);

  const bannerConfig = CATEGORY_BANNER_CONFIG[pageId] || CATEGORY_BANNER_CONFIG.sarees;

  return (
    <div className="pavun-collection-page">
      {/* High-Fashion Editorial Studio Banner (Reference Design) */}
      <EditorialStudioBanner
        wordmark={bannerConfig.wordmark}
        tagline={bannerConfig.tagline}
        topBarLeftText="• Home"
        onTopBarLeft={onNavigateHome}
        topActionText="→ Atelier Stylist Desk"
        onTopAction={onOpenCustomerCare}
        provenanceText={bannerConfig.provenanceText}
        marqueeItems={bannerConfig.marqueeItems}
        models={bannerConfig.models}
        onExplore={() => {
          const el = document.querySelector('.pavun-collection-body');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Listing Section */}
      <section className="pavun-collection-body">
        <div className="pavun-collection-container">
          {/* Breadcrumb Navigation */}
          <nav className="pavun-collection-breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              className="pavun-collection-breadcrumb__link"
              onClick={onNavigateHome}
            >
              HOME
            </button>
            <span className="pavun-collection-breadcrumb__sep">/</span>
            <span className="pavun-collection-breadcrumb__current">
              {meta.title}
            </span>
          </nav>
          
          {/* Filters & Sorting Toolbar */}
          <div className="pavun-collection-toolbar">
            
            {/* Subcategory Pills */}
            <div className="pavun-collection-subcats">
              {meta.subcategories.map((subcat) => (
                <button
                  key={subcat}
                  type="button"
                  className={`pavun-subcat-pill ${selectedSubcat === subcat ? 'pavun-subcat-pill--active' : ''}`}
                  onClick={() => setSelectedSubcat(subcat)}
                >
                  {subcat.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Right Side: Color Filter & Sort */}
            <div className="pavun-collection-actions">
              
              {/* Color Filter Dropdown */}
              {availableColors.length > 2 && (
                <div className="pavun-filter-select-wrap">
                  <label htmlFor="color-filter" className="pavun-filter-label">COLOR:</label>
                  <select
                    id="color-filter"
                    className="pavun-filter-select"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                  >
                    {availableColors.map((color) => (
                      <option key={color} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Sort By Dropdown */}
              <div className="pavun-filter-select-wrap">
                <label htmlFor="sort-filter" className="pavun-filter-label">SORT:</label>
                <select
                  id="sort-filter"
                  className="pavun-filter-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
                >
                  <option value="featured">Featured Curations</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

            </div>

          </div>

          {/* Product Count Indicator */}
          <div className="pavun-collection-count-bar">
            <span>SHOWING {filteredProducts.length} ATELIER SAREE HEIRLOOMS</span>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="pavun-collection-grid pavun-reveal-stagger">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onQuickView={onQuickView}
                  onAddToCart={(p, size) => onAddToCart(p, size)}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          ) : (
            <div className="pavun-collection-empty">
              <p>No heirloom sarees found matching your current filter criteria.</p>
              <button
                type="button"
                className="pavun-collection-reset-btn"
                onClick={() => {
                  setSelectedSubcat('All');
                  setSelectedColor('All');
                }}
              >
                RESET FILTERS
              </button>
            </div>
          )}

          {/* Concierge Custom Order Help */}
          <div className="pavun-collection-concierge-card pavun-reveal-card">
            <div className="pavun-concierge-info">
              <h3>SEEKING A BESPOKE SAREE WEAVE?</h3>
              <p>
                Our master weavers in Varanasi and Kanchipuram create custom zari monograms, personalized wedding date weaves, and private trousseau color palettes.
              </p>
            </div>
            <button
              type="button"
              className="pavun-concierge-btn"
              onClick={onOpenCustomerCare}
            >
              <WhatsAppIcon size={18} />
              <span>CONSULT SAREE CONCIERGE</span>
            </button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default CollectionPage;
