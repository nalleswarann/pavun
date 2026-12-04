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
                <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
                  FAQs
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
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
                <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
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
    </footer>
  );
};

export default Footer;
