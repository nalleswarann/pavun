import React, { useState, useEffect } from 'react';
import { CloseIcon } from './Icons';
import { NAV_ITEMS, type NavItem } from '../data/navigation';
import './MobileDrawer.css';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeNav?: string;
  onSelectNav?: (navId: string) => void;
  onOpenSearch?: () => void;
  onOpenCustomerCare?: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  activeNav = 'home',
  onSelectNav,
  onOpenCustomerCare,
}) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleNavClick = (item: NavItem) => {
    if (item.subcategories && item.subcategories.length > 0) {
      setExpandedSection((prev) => (prev === item.id ? null : item.id));
    } else {
      onSelectNav?.(item.id);
      onClose();
    }
  };

  const handleSubItemClick = (href: string) => {
    onSelectNav?.(href.replace('#', ''));
    onClose();
  };

  return (
    <>
      <div
        className={`pavun-drawer-backdrop ${isOpen ? 'pavun-drawer-backdrop--visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`pavun-drawer ${isOpen ? 'pavun-drawer--open' : ''}`}
        aria-label="Navigation Menu"
        aria-hidden={!isOpen}
      >
        <div className="pavun-drawer__top">
          <button
            type="button"
            className="pavun-drawer__close-btn"
            onClick={onClose}
            aria-label="Close Navigation Menu"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <nav className="pavun-drawer__nav" aria-label="Menu Categories">
          <ul className="pavun-drawer__list">
            {NAV_ITEMS.map((item) => {
              const isExpanded = expandedSection === item.id;
              const isActive = activeNav === item.id;

              return (
                <li key={item.id} className="pavun-drawer__item">
                  <button
                    type="button"
                    className={`pavun-drawer__link ${isActive || isExpanded ? 'pavun-drawer__link--active' : ''}`}
                    onClick={() => handleNavClick(item)}
                    aria-expanded={item.subcategories ? isExpanded : undefined}
                  >
                    <span>{item.label}</span>
                  </button>

                  {item.subcategories && isExpanded && (
                    <div className="pavun-drawer__subpanel">
                      {item.subcategories.map((group, idx) => (
                        <div key={idx} className="pavun-drawer__subgroup">
                          <span className="pavun-drawer__subgroup-title">{group.title}</span>
                          <ul className="pavun-drawer__sublist">
                            {group.items.map((sub, sIdx) => (
                              <li key={sIdx}>
                                <a
                                  href={sub.href}
                                  className="pavun-drawer__sublink"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleSubItemClick(sub.href);
                                  }}
                                >
                                  {sub.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="pavun-drawer__footer">
          <button
            type="button"
            className="pavun-drawer__footer-link"
            onClick={() => {
              onClose();
              onOpenCustomerCare?.();
            }}
          >
            Contact us ↗
          </button>
        </div>
      </aside>
    </>
  );
};

export default MobileDrawer;
