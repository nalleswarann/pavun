import React, { useState } from 'react';
import pavunOfficialLogo from '../assets/pavun_official_logo.png';
import { WhatsAppIcon, StorePinIcon } from './Icons';
import { Phone, Mail, Check } from 'lucide-react';
import './Footer.css';

interface FooterProps {
  onOpenCustomerCare?: () => void;
  onNavigatePage?: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenCustomerCare,
  onNavigatePage,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, pageId: string) => {
    e.preventDefault();
    if (onNavigatePage) {
      onNavigatePage(pageId);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="pavun-footer" id="atelier-footer">
      <div className="pavun-footer__container">
        {/* TOP ROW: Official Brand Logo + Story (Left) | Newsletter (Right) */}
        <div className="pavun-footer__top">
          <div className="pavun-footer__brand-col">
            <button
              type="button"
              className="pavun-footer__logo-btn"
              onClick={() => onNavigatePage && onNavigatePage('home')}
              aria-label="Return to Pavun Home"
            >
              <img
                src={pavunOfficialLogo}
                alt="Pavun — un style'ku no rules"
                className="pavun-footer__official-logo"
              />
            </button>
            <p className="pavun-footer__story">
              PAVUN is where South Indian heritage meets modern haute couture. We weave pure Kanjivaram mulberry silks, Banarasi katans, and heirloom zari drapes that honor generational master weavers.
            </p>
          </div>

          <div className="pavun-footer__newsletter-col">
            <h3 className="pavun-footer__newsletter-title">Newsletter</h3>
            <form className="pavun-footer__form" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                required
                className="pavun-footer__input"
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="pavun-footer__submit-btn">
                {subscribed ? (
                  <span className="pavun-footer__submitted">
                    <Check size={14} /> Joined
                  </span>
                ) : (
                  'Submit'
                )}
              </button>
            </form>
            <p className="pavun-footer__newsletter-note">
              Stay connected with heritage handlooms. Receive private previews on Kanjivaram bridal edits, exclusive offers, and stories from our weavers.
            </p>
          </div>
        </div>

        {/* MIDDLE ROW: 4-Column Link Directory */}
        <div className="pavun-footer__grid">
          <div className="pavun-footer__col">
            <h4 className="pavun-footer__col-title">Quick Links</h4>
            <ul className="pavun-footer__list">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>
                  Home
                </a>
              </li>
              <li>
                <a href="#sarees" onClick={(e) => handleLinkClick(e, 'sarees')}>
                  Shop Sarees
                </a>
              </li>
              <li>
                <a href="#kanjivaram" onClick={(e) => handleLinkClick(e, 'kanjivaram')}>
                  Kanjivaram Silks
                </a>
              </li>
              <li>
                <a href="#banarasi" onClick={(e) => handleLinkClick(e, 'banarasi')}>
                  Banarasi Weaves
                </a>
              </li>
              <li>
                <a href="#collections" onClick={(e) => handleLinkClick(e, 'collections')}>
                  Editorial Lookbook
                </a>
              </li>
            </ul>
          </div>

          <div className="pavun-footer__col">
            <h4 className="pavun-footer__col-title">Customer Care</h4>
            <ul className="pavun-footer__list">
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
                  Shipping &amp; Delivery
                </a>
              </li>
              <li>
                <a href="#product" onClick={(e) => handleLinkClick(e, 'product')}>
                  Size &amp; Care Guide
                </a>
              </li>
              <li>
                <a href="#account" onClick={(e) => handleLinkClick(e, 'account')}>
                  Track Your Order
                </a>
              </li>
            </ul>
          </div>

          <div className="pavun-footer__col">
            <h4 className="pavun-footer__col-title">Company Links</h4>
            <ul className="pavun-footer__list">
              <li>
                <a href="#stores" onClick={(e) => handleLinkClick(e, 'stores')}>
                  Flagship Ateliers
                </a>
              </li>
              <li>
                <a href="#collections" onClick={(e) => handleLinkClick(e, 'collections')}>
                  Artisan Provenance
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')}>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="pavun-footer__col">
            <h4 className="pavun-footer__col-title">Connect With Us</h4>
            <ul className="pavun-footer__list">
              <li>
                <a href="mailto:concierge@pavun.com">
                  <Mail size={13} /> concierge@pavun.com
                </a>
              </li>
              <li>
                <a href="tel:+919840123456">
                  <Phone size={13} /> +91 98401 23456
                </a>
              </li>
            </ul>

            <div className="pavun-footer__socials">
              <button
                type="button"
                className="pavun-footer__social-btn"
                onClick={() => onOpenCustomerCare && onOpenCustomerCare()}
                aria-label="WhatsApp Stylist Concierge"
                title="WhatsApp Stylist"
              >
                <WhatsAppIcon size={16} />
              </button>
              <a
                href="#collections"
                onClick={(e) => handleLinkClick(e, 'collections')}
                className="pavun-footer__social-btn"
                aria-label="Instagram Editorial"
                title="Editorial Gallery"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <button
                type="button"
                className="pavun-footer__social-btn"
                onClick={() => onNavigatePage && onNavigatePage('stores')}
                aria-label="Flagship Ateliers"
                title="Visit Our Ateliers"
              >
                <StorePinIcon size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* COPYRIGHT LINE */}
        <div className="pavun-footer__copyright">
          &copy; 2026 PAVUN HAUTE COUTURE. All Rights Reserved.
        </div>
      </div>

      {/* PANORAMIC SOUTH INDIAN CULTURE & TRADITIONS ILLUSTRATION */}
      <div className="pavun-footer__panorama" aria-hidden="true">
        <svg
          viewBox="0 0 1440 210"
          preserveAspectRatio="xMidYMax slice"
          className="pavun-footer__svg"
        >
          <defs>
            <linearGradient id="pvnGopuramGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF7C" />
              <stop offset="100%" stopColor="#B88E56" />
            </linearGradient>
            <linearGradient id="pvnEmeraldStone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A6A53" />
              <stop offset="100%" stopColor="#0B4D3B" />
            </linearGradient>
            <linearGradient id="pvnSandstone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6DCC8" />
              <stop offset="100%" stopColor="#CBBBA0" />
            </linearGradient>
            <linearGradient id="pvnTerracotta" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B55B45" />
              <stop offset="100%" stopColor="#8E3E2C" />
            </linearGradient>
          </defs>

          {/* Soft Ground Horizon */}
          <rect x="0" y="198" width="1440" height="12" fill="#0B4D3B" />
          <rect x="0" y="195" width="1440" height="3" fill="#D4AF7C" />

          {/* 1. LEFT: Coconut Palms & Thanjavur Brihadeeswarar Vimana */}
          <g transform="translate(24, 0)">
            {/* Palm Tree 1 */}
            <path d="M22,195 Q28,135 20,88" stroke="#8C6D46" strokeWidth="5" fill="none" />
            <path d="M20,88 Q0,75 -10,92 Q8,86 20,88 Z" fill="#1A6A53" />
            <path d="M20,88 Q6,62 24,54 Q20,74 20,88 Z" fill="#0B4D3B" />
            <path d="M20,88 Q42,66 52,84 Q34,82 20,88 Z" fill="#1A6A53" />
            <path d="M20,88 Q44,90 48,108 Q32,96 20,88 Z" fill="#0B4D3B" />

            {/* Brihadeeswarar Temple Stepped Vimana */}
            <polygon points="116,18 122,30 110,30" fill="#D4AF7C" />
            <circle cx="116" cy="34" r="7" fill="url(#pvnGopuramGold)" />
            <rect x="96" y="42" width="40" height="14" rx="2" fill="url(#pvnSandstone)" />
            <rect x="86" y="56" width="60" height="18" rx="2" fill="#DFC9A6" />
            <rect x="76" y="74" width="80" height="22" rx="2" fill="url(#pvnSandstone)" />
            <rect x="66" y="96" width="100" height="24" rx="2" fill="#D6BE98" />
            <rect x="56" y="120" width="120" height="26" rx="2" fill="url(#pvnSandstone)" />
            <rect x="44" y="146" width="144" height="49" fill="#C9B28C" />
            {/* Temple Sanctum Arch */}
            <path d="M98,195 L98,158 Q116,144 134,158 L134,195 Z" fill="#0B4D3B" />
            <rect x="62" y="156" width="16" height="24" rx="8" fill="#9E8664" />
            <rect x="154" y="156" width="16" height="24" rx="8" fill="#9E8664" />
          </g>

          {/* 2. LEFT-CENTER: Chettinad Heritage Pillared Mandapam & Banana Leaves */}
          <g transform="translate(235, 0)">
            <rect x="10" y="114" width="190" height="81" fill="#F2ECE1" stroke="#D4AF7C" strokeWidth="1.5" />
            <rect x="0" y="106" width="210" height="10" rx="2" fill="url(#pvnEmeraldStone)" />
            {/* Chettinad Carved Pillars */}
            <rect x="26" y="116" width="10" height="79" fill="#B88E56" />
            <rect x="68" y="116" width="10" height="79" fill="#B88E56" />
            <rect x="132" y="116" width="10" height="79" fill="#B88E56" />
            <rect x="174" y="116" width="10" height="79" fill="#B88E56" />
            {/* Central Arch */}
            <path d="M84,195 L84,142 Q105,124 126,142 L126,195 Z" fill="url(#pvnTerracotta)" />
            {/* Traditional Toran (Mango Leaf Garland) */}
            <path d="M36,120 Q52,134 68,120 Q88,136 105,120 Q122,136 142,120 Q158,134 174,120" fill="none" stroke="#1A6A53" strokeWidth="3" />
          </g>

          {/* 3. CENTER-LEFT: Sacred Brass Kuthuvilakku (Nilavilakku) Lamp & Kolam */}
          <g transform="translate(480, 0)">
            {/* Golden Flame */}
            <path d="M40,86 C48,98 46,108 40,110 C34,108 32,98 40,86 Z" fill="#F4C465" />
            <path d="M40,94 C44,100 43,106 40,108 C37,106 36,100 40,94 Z" fill="#FFF7D6" />
            {/* Brass Lamp Crown & Stem */}
            <polygon points="40,110 44,118 36,118" fill="#D4AF7C" />
            <ellipse cx="40" cy="122" rx="18" ry="5" fill="#B88E56" />
            <rect x="37" y="124" width="6" height="58" fill="url(#pvnGopuramGold)" />
            <ellipse cx="40" cy="152" rx="9" ry="3" fill="#B88E56" />
            <path d="M20,195 L28,182 L52,182 L60,195 Z" fill="#B88E56" />
            {/* Lotus Kolam on Floor */}
            <ellipse cx="40" cy="195" rx="34" ry="3" fill="#FFFFFF" opacity="0.85" />
          </g>

          {/* 4. CENTER: Grand Madurai Meenakshi / Kanchipuram Gopuram */}
          <g transform="translate(590, 0)">
            {/* Kalasams on Top */}
            <circle cx="110" cy="18" r="4" fill="#D4AF7C" />
            <circle cx="130" cy="16" r="4.5" fill="#D4AF7C" />
            <circle cx="150" cy="18" r="4" fill="#D4AF7C" />
            {/* Barrel Vault Roof (Sala) */}
            <path d="M90,38 Q130,14 170,38 L170,48 L90,48 Z" fill="url(#pvnGopuramGold)" />
            {/* Tiered Dravidian Stories */}
            <rect x="82" y="48" width="96" height="18" rx="2" fill="url(#pvnEmeraldStone)" />
            <rect x="72" y="66" width="116" height="22" rx="2" fill="url(#pvnTerracotta)" />
            <rect x="62" y="88" width="136" height="24" rx="2" fill="url(#pvnEmeraldStone)" />
            <rect x="52" y="112" width="156" height="26" rx="2" fill="url(#pvnGopuramGold)" />
            <rect x="40" y="138" width="180" height="57" fill="url(#pvnSandstone)" />
            {/* Intricate Gopuram Windows */}
            <rect x="116" y="52" width="28" height="12" rx="6" fill="#F8F7F0" opacity="0.6" />
            <rect x="114" y="71" width="32" height="14" rx="7" fill="#F8F7F0" opacity="0.6" />
            <rect x="110" y="93" width="40" height="16" rx="8" fill="#F8F7F0" opacity="0.6" />
            <rect x="108" y="117" width="44" height="18" rx="9" fill="#F8F7F0" opacity="0.65" />
            {/* Grand Temple Gateway Arch */}
            <path d="M104,195 L104,150 Q130,136 156,150 L156,195 Z" fill="#07261D" />
            {/* Side Sculptural Niches */}
            <rect x="58" y="150" width="22" height="32" rx="11" fill="#1A6A53" opacity="0.85" />
            <rect x="180" y="150" width="22" height="32" rx="11" fill="#1A6A53" opacity="0.85" />
          </g>

          {/* 5. CENTER-RIGHT: Temple Elephant with Golden Nettipattam & Classical Veena */}
          <g transform="translate(880, 0)">
            {/* Ceremonial Temple Elephant */}
            <path
              d="M36,195 L36,152 Q34,122 66,118 Q98,116 108,136 Q116,152 104,174 Q98,186 112,188 Q118,188 118,182 Q122,188 114,194 Q100,196 94,180 L92,195 L78,195 L78,172 L56,172 L56,195 Z"
              fill="#46544D"
            />
            {/* Golden Caparison (Nettipattam) & Silk Blanket */}
            <path d="M44,128 Q68,122 86,132 L82,162 L44,160 Z" fill="url(#pvnTerracotta)" />
            <path d="M48,132 L78,136 L76,156 L48,154 Z" fill="none" stroke="#D4AF7C" strokeWidth="2.5" />
            <path d="M98,128 Q106,134 104,156 L92,150 Z" fill="#D4AF7C" />
            {/* Silk Umbrella (Muthukuda) */}
            <line x1="64" y1="74" x2="64" y2="126" stroke="#8C6D46" strokeWidth="2.5" />
            <path d="M32,84 Q64,60 96,84 Z" fill="url(#pvnTerracotta)" />
            <path d="M32,84 L96,84" stroke="#D4AF7C" strokeWidth="3" strokeDasharray="4 3" />

            {/* Saraswati Veena Silhouette */}
            <g transform="translate(152, 108)">
              <circle cx="22" cy="68" r="18" fill="#8C4A27" stroke="#D4AF7C" strokeWidth="2" />
              <line x1="28" y1="54" x2="62" y2="12" stroke="#6E3619" strokeWidth="6" strokeLinecap="round" />
              <circle cx="62" cy="12" r="8" fill="#D4AF7C" />
              <circle cx="50" cy="36" r="10" fill="#B88E56" />
            </g>
          </g>

          {/* 6. RIGHT: Mahabalipuram Shore Temple & Swaying Coastal Palms */}
          <g transform="translate(1135, 0)">
            {/* Shore Temple Twin Towers */}
            <polygon points="74,42 78,52 70,52" fill="#D4AF7C" />
            <rect x="60" y="54" width="28" height="16" fill="url(#pvnSandstone)" />
            <rect x="52" y="70" width="44" height="20" fill="#D6BE98" />
            <rect x="44" y="90" width="60" height="24" fill="url(#pvnSandstone)" />
            <rect x="34" y="114" width="80" height="81" fill="#C9B28C" />
            <path d="M62,195 L62,154 Q74,142 86,154 L86,195 Z" fill="#0B4D3B" />

            {/* Smaller Companion Vimana */}
            <polygon points="154,76 158,84 150,84" fill="#D4AF7C" />
            <rect x="138" y="86" width="32" height="18" fill="url(#pvnSandstone)" />
            <rect x="128" y="104" width="52" height="22" fill="#D6BE98" />
            <rect x="118" y="126" width="72" height="69" fill="#C9B28C" />
            <path d="M144,195 L144,162 Q154,152 164,162 L164,195 Z" fill="#1A6A53" />

            {/* Coastal Palm Tree */}
            <path d="M245,195 Q236,138 248,86" stroke="#8C6D46" strokeWidth="5" fill="none" />
            <path d="M248,86 Q224,72 214,88 Q232,84 248,86 Z" fill="#1A6A53" />
            <path d="M248,86 Q236,56 254,50 Q250,70 248,86 Z" fill="#0B4D3B" />
            <path d="M248,86 Q272,68 282,86 Q264,82 248,86 Z" fill="#1A6A53" />
            <path d="M248,86 Q270,96 272,114 Q258,98 248,86 Z" fill="#0B4D3B" />
          </g>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
