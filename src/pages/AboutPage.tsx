import { ShieldCheck, Sparkles, Truck, Award, ArrowRight } from 'lucide-react';
import heroImage from '../assets/new_images/banner_royal_heritage.jpg';
import craftImage from '../assets/new_images/banner_banarasi_court.jpg';
import './AboutPage.css';

interface AboutPageProps {
  onNavigateCollections: () => void;
  onNavigateStores: () => void;
}

const STATS = [
  { value: '100%', label: 'Pure Handloom Zari' },
  { value: '45+', label: 'Master Weaver Families' },
  { value: '14 Days', label: 'Bespoke Craftsmanship' },
  { value: '3 Cities', label: 'Flagship Boutiques' },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Certified Authenticity',
    desc: 'Every Kanjivaram and Banarasi weave carries a Silk Mark & pure zari authenticity guarantee.',
  },
  {
    icon: Sparkles,
    title: 'Made-to-Measure Atelier',
    desc: 'Complimentary blouse tailoring and custom drape finishing crafted to your exact measurements.',
  },
  {
    icon: Truck,
    title: 'Insured Global Delivery',
    desc: 'White-glove, climate-protected packaging with complimentary insured shipping across India and worldwide.',
  },
  {
    icon: Award,
    title: 'Heirloom Preservation',
    desc: 'Each ensemble arrives with acid-free muslin storage wraps and lifetime atelier care guidance.',
  },
];

export function AboutPage({
  onNavigateCollections,
  onNavigateStores,
}: AboutPageProps) {
  return (
    <div className="pavun-about-page">
      {/* Hero Banner */}
      <section className="pavun-about-hero">
        <img
          src={heroImage}
          alt="Pavun Haute Couture Heritage"
          className="pavun-about-hero__img"
        />
        <div className="pavun-about-hero__overlay" />
        <div className="pavun-about-hero__content">
          <span className="pavun-about-eyebrow">THE PAVUN ATELIER</span>
          <h1 className="pavun-about-hero__title">
            Woven in Heritage, Tailored for Today
          </h1>
          <p className="pavun-about-hero__subtitle">
            Pavun celebrates the timeless artistry of Indian handloom—uniting generational Kanjivaram and Banarasi master weavers with modern silhouettes.
          </p>
          <div className="pavun-about-hero__actions">
            <button
              type="button"
              onClick={onNavigateCollections}
              className="pavun-about-btn pavun-about-btn--primary"
            >
              <span>Explore Collections</span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={onNavigateStores}
              className="pavun-about-btn pavun-about-btn--ghost"
            >
              Visit Our Boutiques
            </button>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="pavun-about-stats">
        <div className="pavun-about-container pavun-about-stats__grid">
          {STATS.map((stat) => (
            <div key={stat.label} className="pavun-about-stat-card">
              <span className="pavun-about-stat-card__value">{stat.value}</span>
              <span className="pavun-about-stat-card__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Craftsmanship Story */}
      <section className="pavun-about-story">
        <div className="pavun-about-container pavun-about-story__grid">
          <div className="pavun-about-story__media">
            <img
              src={craftImage}
              alt="Master handloom weaving at Pavun"
              className="pavun-about-story__img"
            />
          </div>

          <div className="pavun-about-story__body">
            <span className="pavun-about-section-tag">OUR PHILOSOPHY</span>
            <h2 className="pavun-about-section-title">
              Every Thread Carries a Legacy
            </h2>
            <p className="pavun-about-section-text">
              Founded with a reverence for India’s textile heritage, Pavun partners directly with master weaving clusters in Kanchipuram, Varanasi, and Chanderi. Each saree takes weeks of dedicated handloom work—from dyeing raw mulberry silk to interlocking pure gold-dipped zari motifs.
            </p>
            <p className="pavun-about-section-text">
              Beyond preservation, we design for the contemporary wardrobe: lightweight drapes, refined color palettes, and bespoke tailoring that make heirloom couture effortless to wear.
            </p>

            <div className="pavun-about-highlights">
              <div className="pavun-about-highlight-item">
                <strong>Direct Weaver Partnerships</strong>
                <span>Fair-trade commissions supporting 45+ artisan families.</span>
              </div>
              <div className="pavun-about-highlight-item">
                <strong>Small-Batch Exclusivity</strong>
                <span>Limited-edition weaves crafted in numbered atelier runs.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Value Pillars */}
      <section className="pavun-about-pillars">
        <div className="pavun-about-container">
          <div className="pavun-about-pillars__header">
            <span className="pavun-about-section-tag">THE PAVUN PROMISE</span>
            <h2 className="pavun-about-section-title">
              Crafted for Confidence & Longevity
            </h2>
          </div>

          <div className="pavun-about-pillars__grid">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="pavun-about-pillar-card">
                  <div className="pavun-about-pillar-card__icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="pavun-about-pillar-card__title">{item.title}</h3>
                  <p className="pavun-about-pillar-card__desc">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pavun-about-cta">
        <div className="pavun-about-container pavun-about-cta__box">
          <div>
            <h2 className="pavun-about-cta__title">
              Experience Pavun in Person
            </h2>
            <p className="pavun-about-cta__desc">
              Book a private bridal or styling consultation at our Mumbai, New Delhi, or Hyderabad flagship boutiques.
            </p>
          </div>
          <button
            type="button"
            onClick={onNavigateStores}
            className="pavun-about-btn pavun-about-btn--primary"
          >
            <span>Find a Boutique</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
