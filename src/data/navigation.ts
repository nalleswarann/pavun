import kanjivaramImg from '../assets/products/saree_kanjivaram_temple.jpg';
import banarasiImg from '../assets/products/saree_banarasi_katan.jpg';
import tissueImg from '../assets/products/saree_tissue_gold.jpg';
import organzaImg from '../assets/products/saree_organza_pastel.jpg';

export interface NavSubItem {
  label: string;
  href: string;
  badge?: string;
}

export interface NavCategoryGroup {
  title: string;
  items: NavSubItem[];
}

export interface NavFeaturedCard {
  title: string;
  cta: string;
  href: string;
  imageSrc: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  subcategories?: NavCategoryGroup[];
  featuredCards?: NavFeaturedCard[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
  },
  {
    id: 'shop',
    label: 'Shop',
    href: '#shop',
    subcategories: [
      {
        title: 'Weaves & Silks',
        items: [
          { label: 'Pure Banarasi Katan', href: '#banarasi' },
          { label: 'Kanjivaram Temple Silk', href: '#kanjivaram' },
          { label: 'Tissue & Zari Drapes', href: '#tissue' },
          { label: 'Organza & Floral Silks', href: '#organza' },
          { label: 'Patan Patola Double Ikat', href: '#kanjivaram' },
        ],
      },
      {
        title: 'Occasions',
        items: [
          { label: 'Bridal Muhurtham', href: '#bridal' },
          { label: 'Reception & Sangeet', href: '#tissue' },
          { label: 'Haldi & Mehendi', href: '#organza' },
          { label: 'Festive Pujas', href: '#kanjivaram' },
        ],
      },
      {
        title: 'Featured Edits',
        items: [
          { label: 'New Arrivals', href: '#shop' },
          { label: 'Bestselling Heirlooms', href: '#banarasi' },
          { label: '24K Gold Zari Edit', href: '#tissue' },
          { label: 'Pastel Organza Capsule', href: '#organza' },
          { label: 'Bridal Trousseau', href: '#bridal' },
        ],
      },
    ],
    featuredCards: [
      {
        title: 'KANJIVARAM SILKS',
        cta: 'SHOP NOW',
        href: '#kanjivaram',
        imageSrc: kanjivaramImg,
      },
      {
        title: 'BANARASI KATAN',
        cta: 'SHOP NOW',
        href: '#banarasi',
        imageSrc: banarasiImg,
      },
    ],
  },
  {
    id: 'collections',
    label: 'Collections',
    href: '#collections',
    subcategories: [
      {
        title: 'Heritage Silks',
        items: [
          { label: 'Sacred Kanjivaram', href: '#kanjivaram' },
          { label: 'Varanasi Pit-Loom', href: '#banarasi' },
          { label: 'Korvai Temple Borders', href: '#kanjivaram' },
          { label: 'Shikargah Royal Jaal', href: '#banarasi' },
        ],
      },
      {
        title: 'Bridal & Festive',
        items: [
          { label: 'Bridal Trousseau', href: '#bridal' },
          { label: 'Sindoori Crimson', href: '#banarasi' },
          { label: 'Liquid Gold Tissue', href: '#tissue' },
          { label: 'Handpainted Organza', href: '#organza' },
        ],
      },
      {
        title: 'Curated Capsules',
        items: [
          { label: 'Emerald Royale', href: '#kanjivaram' },
          { label: 'Antique Zari', href: '#tissue' },
          { label: 'Summer Organza', href: '#organza' },
          { label: 'Collector Editions', href: '#bridal' },
        ],
      },
    ],
    featuredCards: [
      {
        title: 'TISSUE & ZARI',
        cta: 'SHOP NOW',
        href: '#tissue',
        imageSrc: tissueImg,
      },
      {
        title: 'PASTEL ORGANZA',
        cta: 'SHOP NOW',
        href: '#organza',
        imageSrc: organzaImg,
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    href: '#about',
  },
];
