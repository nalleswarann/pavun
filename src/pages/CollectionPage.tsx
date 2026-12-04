import React, { useState, useMemo } from 'react';
import type { Product, SareeCategory } from '../types/ecommerce';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { WhatsAppIcon } from '../components/Icons';
import sareeBridalDesktop from '../assets/new_banner_sarees/saree_bridal_ornate_desktop.jpg';
import sareeBridalMobile from '../assets/new_banner_sarees/saree_bridal_ornate_mobile.jpg';
import sareeCrimsonDesktop from '../assets/new_banner_sarees/saree_crimson_banarasi_desktop.jpg';
import sareeCrimsonMobile from '../assets/new_banner_sarees/saree_crimson_banarasi_mobile.jpg';
import sareeKanjivaramDesktop from '../assets/new_banner_sarees/saree_kanjivaram_gold_desktop.jpg';
import sareeKanjivaramMobile from '../assets/new_banner_sarees/saree_kanjivaram_gold_mobile.jpg';
import sareeTempleDesktop from '../assets/new_banner_sarees/saree_temple_tissue_desktop.jpg';
import sareeTempleMobile from '../assets/new_banner_sarees/saree_temple_tissue_mobile.jpg';
import sareeOrganzaDesktop from '../assets/new_images/banner_saree_slide3_desktop.jpg';
import sareeOrganzaMobile from '../assets/new_images/banner_saree_slide3_mobile.jpg';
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
  bannerDesktop: string;
  bannerMobile: string;
}

const META_MAP: Record<SareeCategory, PageMeta> = {
  sarees: {
    title: 'HERITAGE HANDLOOM SAREES',
    tagline: 'Varanasi Pit-Looms, Kanjivaram & Metallic Tissue Drapes',
    subcategories: ['All', 'Banarasi Katan Silk', 'Kanjivaram Temple Silk', 'Tissue & Gold Weaves', 'Organza & Chanderi', 'Concept Drapes'],
    bannerDesc:
      'Centuries of Indian weaving heritage captured in pure katan silk, intricate silver zari jaal, and featherlight gold tissue drapes created by generational weavers.',
    bannerDesktop: sareeBridalDesktop,
    bannerMobile: sareeBridalMobile,
  },
  banarasi: {
    title: 'IMPERIAL BANARASI KATAN SILK',
    tagline: 'Sacred Pit-Looms of Varanasi',
    subcategories: ['All', 'Banarasi Katan Silk'],
    bannerDesc:
      'Woven with real tested gold and silver zari on centuries-old Varanasi pit looms by master artisans.',
    bannerDesktop: sareeCrimsonDesktop,
    bannerMobile: sareeCrimsonMobile,
  },
  kanjivaram: {
    title: 'SACRED KANJIVARAM TEMPLE SILKS',
    tagline: 'Korvai Weaves & Heavy Mulberry Silk',
    subcategories: ['All', 'Kanjivaram Temple Silk', 'Heritage Handloom'],
    bannerDesc:
      'Interlocking Korvai borders and rich contrast zari pallus woven with 3-ply pure mulberry silk.',
    bannerDesktop: sareeKanjivaramDesktop,
    bannerMobile: sareeKanjivaramMobile,
  },
  tissue: {
    title: 'PURE GOLD TISSUE & ZARI DRAPES',
    tagline: 'Liquid-Gold Red Carpet Silhouettes',
    subcategories: ['All', 'Tissue & Gold Weaves', 'Concept Drapes'],
    bannerDesc:
      'Ethereal metallic weaves offering a fluid liquid-gold drape that glimmers under evening chandeliers.',
    bannerDesktop: sareeTempleDesktop,
    bannerMobile: sareeTempleMobile,
  },
  organza: {
    title: 'GOSSAMER ORGANZA & CHANDERI',
    tagline: 'Hand-Painted Florals & Scalloped Zardozi',
    subcategories: ['All', 'Organza & Chanderi'],
    bannerDesc:
      'Airy, featherlight sheer silks hand-painted with botanical blooms and framed by exquisite pearl and zardozi borders.',
    bannerDesktop: sareeOrganzaDesktop,
    bannerMobile: sareeOrganzaMobile,
  },
};

export const CollectionPage: React.FC<CollectionPageProps> = ({
  pageId,
  onQuickView,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
  onNavigateHome: _onNavigateHome,
  onOpenCustomerCare,
}) => {
  const meta = META_MAP[pageId] || META_MAP.sarees;
  const [selectedSubcat, setSelectedSubcat] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [selectedPrice, setSelectedPrice] = useState<'all' | 'under-40k' | '40k-75k' | 'above-75k'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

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

    if (selectedPrice === 'under-40k') {
      result = result.filter((p) => p.price < 40000);
    } else if (selectedPrice === '40k-75k') {
      result = result.filter((p) => p.price >= 40000 && p.price <= 75000);
    } else if (selectedPrice === 'above-75k') {
      result = result.filter((p) => p.price > 75000);
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [baseProducts, selectedSubcat, selectedColor, selectedPrice, sortBy]);

  const hasActiveFilters =
    selectedSubcat !== 'All' ||
    selectedColor !== 'All' ||
    selectedPrice !== 'all' ||
    sortBy !== 'featured';

  const handleClearFilters = () => {
    setSelectedSubcat('All');
    setSelectedColor('All');
    setSelectedPrice('all');
    setSortBy('featured');
  };

  return (
    <div className="pavun-collection-page">
      {/* Clean Centered Page Title */}
      <div className="pavun-collection-title-bar">
        <div className="pavun-collection-container">
          <h1 className="pavun-collection-title">{meta.title}</h1>
        </div>
      </div>

      {/* Main Listing Section: Left Filters + Right Product Grid */}
      <section className="pavun-collection-body">
        <div className="pavun-collection-container">
          <div className="pavun-collection-layout">
            {/* Mobile/Tablet Filter Toggle */}
            <div className="pavun-collection-mobile-bar">
              <button
                type="button"
                className="pavun-filter-toggle-btn"
                onClick={() => setIsMobileFilterOpen((prev) => !prev)}
                aria-expanded={isMobileFilterOpen}
              >
                <span>{isMobileFilterOpen ? 'HIDE FILTERS' : 'SHOW FILTERS'}</span>
                <span>{isMobileFilterOpen ? '−' : '+'}</span>
              </button>
              <span className="pavun-collection-mobile-count">
                {filteredProducts.length} ITEMS
              </span>
            </div>

            {/* Left Filter Sidebar */}
            <aside
              className={`pavun-collection-sidebar ${isMobileFilterOpen ? 'pavun-collection-sidebar--open' : ''}`}
              aria-label="Product Filters"
            >
              <div className="pavun-sidebar-header">
                <h2 className="pavun-sidebar-heading">FILTERS</h2>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="pavun-sidebar-clear"
                    onClick={handleClearFilters}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Category / Weave Filter */}
              <div className="pavun-filter-group">
                <h3 className="pavun-filter-group__title">CATEGORY</h3>
                <ul className="pavun-filter-list">
                  {meta.subcategories.map((subcat) => (
                    <li key={subcat}>
                      <button
                        type="button"
                        className={`pavun-filter-option ${selectedSubcat === subcat ? 'pavun-filter-option--active' : ''}`}
                        onClick={() => setSelectedSubcat(subcat)}
                      >
                        <span className="pavun-filter-radio" aria-hidden="true" />
                        <span>{subcat}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Color Filter */}
              {availableColors.length > 2 && (
                <div className="pavun-filter-group">
                  <h3 className="pavun-filter-group__title">COLOR</h3>
                  <ul className="pavun-filter-list">
                    {availableColors.map((color) => (
                      <li key={color}>
                        <button
                          type="button"
                          className={`pavun-filter-option ${selectedColor === color ? 'pavun-filter-option--active' : ''}`}
                          onClick={() => setSelectedColor(color)}
                        >
                          <span className="pavun-filter-radio" aria-hidden="true" />
                          <span>{color}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Price Range Filter */}
              <div className="pavun-filter-group">
                <h3 className="pavun-filter-group__title">PRICE</h3>
                <ul className="pavun-filter-list">
                  {[
                    { id: 'all', label: 'All Prices' },
                    { id: 'under-40k', label: 'Under ₹40,000' },
                    { id: '40k-75k', label: '₹40,000 – ₹75,000' },
                    { id: 'above-75k', label: 'Above ₹75,000' },
                  ].map((range) => (
                    <li key={range.id}>
                      <button
                        type="button"
                        className={`pavun-filter-option ${selectedPrice === range.id ? 'pavun-filter-option--active' : ''}`}
                        onClick={() => setSelectedPrice(range.id as typeof selectedPrice)}
                      >
                        <span className="pavun-filter-radio" aria-hidden="true" />
                        <span>{range.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sort By */}
              <div className="pavun-filter-group">
                <h3 className="pavun-filter-group__title">SORT BY</h3>
                <select
                  id="sort-filter"
                  className="pavun-filter-select pavun-filter-select--full"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
                >
                  <option value="featured">Featured Curations</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </aside>

            {/* Right Main Product Area */}
            <div className="pavun-collection-main">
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
                onClick={handleClearFilters}
              >
                RESET FILTERS
              </button>
            </div>
          )}
            </div>
          </div>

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
