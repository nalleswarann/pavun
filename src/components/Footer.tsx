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

      {/* PANORAMIC SOUTH INDIAN TEMPLES, TRADITION & CULTURE SKYLINE */}
      <div className="pavun-footer__panorama" aria-hidden="true">
        <svg
          viewBox="0 0 1440 230"
          preserveAspectRatio="xMidYMax slice"
          className="pavun-footer__svg"
        >
          {/* Base Horizon Ribbon (Reference-Style Two-Tone Strip) */}
          <rect x="0" y="212" width="1440" height="8" fill="#D4AF7C" />
          <rect x="0" y="220" width="1440" height="10" fill="#0B4D3B" />

          {/* 1. MYSORE PALACE (Left Wing - Cream & Sandstone with Dark Ink Outlines) */}
          <g stroke="#2C241B" strokeWidth="1.4" strokeLinejoin="round">
            {/* Left & Right Corner Chhatri Towers */}
            <rect x="18" y="106" width="28" height="106" fill="#F2ECE0" />
            <path d="M14,106 Q32,82 50,106 Z" fill="#D4AF7C" />
            <line x1="32" y1="82" x2="32" y2="72" strokeWidth="1.6" />

            <rect x="246" y="106" width="28" height="106" fill="#F2ECE0" />
            <path d="M242,106 Q260,82 278,106 Z" fill="#D4AF7C" />
            <line x1="260" y1="82" x2="260" y2="72" strokeWidth="1.6" />

            {/* Main Palace Body */}
            <rect x="46" y="128" width="200" height="84" fill="#F7F3EA" />
            {/* Central Grand Dome */}
            <rect x="116" y="96" width="60" height="32" fill="#EFE7D6" />
            <path d="M112,96 Q146,56 180,96 Z" fill="#D97A54" />
            <line x1="146" y1="56" x2="146" y2="44" strokeWidth="1.6" />
            <circle cx="146" cy="44" r="2.5" fill="#D4AF7C" />

            {/* Side Domes */}
            <path d="M74,128 Q90,108 106,128 Z" fill="#C9A875" />
            <path d="M186,128 Q202,108 218,128 Z" fill="#C9A875" />

            {/* Arched Colonnade Windows */}
            <path d="M62,212 L62,168 Q74,154 86,168 L86,212 Z" fill="#5D4B3B" />
            <path d="M98,212 L98,168 Q110,154 122,168 L122,212 Z" fill="#5D4B3B" />
            <path d="M134,212 L134,158 Q146,142 158,158 L158,212 Z" fill="#0B4D3B" />
            <path d="M170,212 L170,168 Q182,154 194,168 L194,212 Z" fill="#5D4B3B" />
            <path d="M206,212 L206,168 Q218,154 230,168 L230,212 Z" fill="#5D4B3B" />
          </g>

          {/* 2. CHETTINAD HERITAGE MANSION (Ornate Terracotta & Cream Facade) */}
          <g stroke="#2C241B" strokeWidth="1.3" strokeLinejoin="round">
            <rect x="292" y="98" width="210" height="114" fill="#F09A7E" />
            <path d="M292,98 Q397,68 502,98 Z" fill="#E37C5D" />
            {/* Upper Ornate Balconies & Windows */}
            <rect x="308" y="108" width="26" height="32" rx="13" fill="#FFF7EB" />
            <rect x="348" y="108" width="26" height="32" rx="13" fill="#FFF7EB" />
            <rect x="384" y="104" width="26" height="36" rx="13" fill="#FFF7EB" />
            <rect x="420" y="108" width="26" height="32" rx="13" fill="#FFF7EB" />
            <rect x="460" y="108" width="26" height="32" rx="13" fill="#FFF7EB" />
            {/* Lower Athangudi Verandah Arches */}
            <rect x="304" y="152" width="186" height="60" fill="#F5DFC4" />
            <path d="M318,212 L318,172 Q332,158 346,172 L346,212 Z" fill="#6E4E3A" />
            <path d="M362,212 L362,172 Q376,158 390,172 L390,212 Z" fill="#6E4E3A" />
            <path d="M406,212 L406,172 Q420,158 434,172 L434,212 Z" fill="#6E4E3A" />
            <path d="M450,212 L450,172 Q464,158 478,172 L478,212 Z" fill="#6E4E3A" />
          </g>

          {/* 3. MADURAI MEENAKSHI AMMAN TEMPLE GOPURAM (Center-Left Landmark) */}
          <g stroke="#2C241B" strokeWidth="1.4" strokeLinejoin="round">
            {/* Golden Kalasams */}
            <circle cx="595" cy="24" r="3.5" fill="#F3C463" />
            <circle cx="615" cy="22" r="4" fill="#F3C463" />
            <circle cx="635" cy="24" r="3.5" fill="#F3C463" />
            {/* Barrel Vault Roof (Sala) */}
            <path d="M578,42 Q615,20 652,42 L652,52 L578,52 Z" fill="#D4AF7C" />
            {/* 5 Stepped Dravidian Gopuram Tiers */}
            <rect x="570" y="52" width="90" height="20" fill="#E8A96B" />
            <rect x="560" y="72" width="110" height="24" fill="#1A6A53" />
            <rect x="550" y="96" width="130" height="26" fill="#D97A54" />
            <rect x="538" y="122" width="154" height="28" fill="#E6C38E" />
            <rect x="524" y="150" width="182" height="62" fill="#C9B393" />
            {/* Central Tier Windows */}
            <rect x="603" y="56" width="24" height="12" rx="6" fill="#FFF7EB" />
            <rect x="600" y="77" width="30" height="14" rx="7" fill="#FFF7EB" />
            <rect x="598" y="101" width="34" height="16" rx="8" fill="#FFF7EB" />
            <rect x="595" y="127" width="40" height="18" rx="9" fill="#FFF7EB" />
            {/* Grand Temple Gateway Arch */}
            <path d="M590,212 L590,164 Q615,148 640,164 L640,212 Z" fill="#0B4D3B" />
          </g>

          {/* 4. SACRED KUTHUVILAKKU LAMP & TEMPLE ELEPHANT (Culture & Tradition) */}
          <g stroke="#2C241B" strokeWidth="1.3" strokeLinejoin="round">
            {/* Brass Kuthuvilakku */}
            <path d="M748,126 C754,136 752,144 748,146 C744,144 742,136 748,126 Z" fill="#F8C856" />
            <ellipse cx="748" cy="152" rx="14" ry="4" fill="#D4AF7C" />
            <rect x="745" y="154" width="6" height="46" fill="#D4AF7C" />
            <path d="M732,212 L740,200 L756,200 L764,212 Z" fill="#B88E56" />

            {/* Ceremonial Temple Elephant with Golden Nettipattam */}
            <path
              d="M786,212 L786,168 Q784,138 814,134 Q846,132 856,152 Q864,168 852,190 Q846,202 860,204 Q866,204 866,198 Q870,204 862,210 Q848,212 842,196 L840,212 L826,212 L826,188 L804,188 L804,212 Z"
              fill="#626D67"
            />
            <path d="M794,144 Q818,138 836,148 L832,178 L794,176 Z" fill="#D97A54" />
            <path d="M846,144 Q854,150 852,172 L840,166 Z" fill="#F3C463" />
          </g>

          {/* 5. THANJAVUR BRIHADEESWARAR VIMANA (Center-Right Tallest Spire) */}
          <g stroke="#2C241B" strokeWidth="1.4" strokeLinejoin="round">
            {/* Golden Sikhara & Kalasam */}
            <polygon points="975,16 980,28 970,28" fill="#F3C463" />
            <circle cx="975" cy="34" r="9" fill="#D4AF7C" />
            {/* 6 Stepped Pyramid Tiers */}
            <rect x="955" y="44" width="40" height="18" fill="#F2D49B" />
            <rect x="945" y="62" width="60" height="22" fill="#E8C284" />
            <rect x="935" y="84" width="80" height="24" fill="#F2D49B" />
            <rect x="925" y="108" width="100" height="26" fill="#E8C284" />
            <rect x="912" y="134" width="126" height="28" fill="#D9B476" />
            <rect x="898" y="162" width="154" height="50" fill="#C9A263" />
            <path d="M956,212 L956,174 Q975,160 994,174 L994,212 Z" fill="#0B4D3B" />
          </g>

          {/* 6. HAMPI STONE CHARIOT & MAHABALIPURAM SHORE TEMPLE (Right Wing) */}
          <g stroke="#2C241B" strokeWidth="1.3" strokeLinejoin="round">
            {/* Hampi Stone Chariot */}
            <rect x="1082" y="134" width="88" height="62" fill="#E6DCC8" />
            <path d="M1094,134 L1126,104 L1158,134 Z" fill="#D4AF7C" />
            <rect x="1114" y="148" width="24" height="34" fill="#5D4B3B" />
            {/* Chariot Stone Wheels */}
            <circle cx="1102" cy="198" r="14" fill="#B88E56" />
            <circle cx="1102" cy="198" r="5" fill="#F8F7F0" />
            <circle cx="1150" cy="198" r="14" fill="#B88E56" />
            <circle cx="1150" cy="198" r="5" fill="#F8F7F0" />

            {/* Mahabalipuram Shore Temple Twin Towers */}
            <polygon points="1272,56 1276,66 1268,66" fill="#F3C463" />
            <rect x="1256" y="68" width="32" height="18" fill="#E6DCC8" />
            <rect x="1246" y="86" width="52" height="22" fill="#D6C6AA" />
            <rect x="1234" y="108" width="76" height="26" fill="#E6DCC8" />
            <rect x="1220" y="134" width="104" height="78" fill="#C9B799" />
            <path d="M1258,212 L1258,166 Q1272,152 1286,166 L1286,212 Z" fill="#0B4D3B" />

            {/* Companion Shore Tower */}
            <polygon points="1366,94 1370,102 1362,102" fill="#F3C463" />
            <rect x="1350" y="104" width="32" height="18" fill="#E6DCC8" />
            <rect x="1340" y="122" width="52" height="24" fill="#D6C6AA" />
            <rect x="1328" y="146" width="76" height="66" fill="#C9B799" />
            <path d="M1354,212 L1354,174 Q1366,162 1378,174 L1378,212 Z" fill="#1A6A53" />
          </g>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
