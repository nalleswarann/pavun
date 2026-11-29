import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck, Truck, RefreshCw, Tag, ChevronLeft } from 'lucide-react';
import type { CartItem } from '../types/ecommerce';
import './CartPage.css';

interface CartPageProps {
  onNavigateHome: () => void;
  onNavigateCheckout: () => void;
  onNavigateProduct: (item: CartItem) => void;
  onExploreProducts: () => void;
}

export function CartPage({
  onNavigateHome,
  onNavigateCheckout,
  onNavigateProduct,
  onExploreProducts,
}: CartPageProps) {
  const {
    items,
    appliedCoupon,
    couponError,
    removeItem,
    updateQuantity,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscount,
    getShippingFee,
    getTax,
    getTotal,
    getItemCount,
  } = useCartStore();

  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const [couponInput, setCouponInput] = useState('');

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const shippingFee = getShippingFee();
  const tax = getTax();
  const total = getTotal();
  const itemCount = getItemCount();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponInput('');
    }
  };

  return (
    <div className="pavun-cart-page">
      {/* Breadcrumb Bar */}
      <div className="pavun-cart-breadcrumb">
        <div className="pavun-cart-container">
          <button type="button" onClick={onNavigateHome} className="pavun-cart-breadcrumb__link">
            Home
          </button>
          <span className="pavun-cart-breadcrumb__sep">/</span>
          <span className="pavun-cart-breadcrumb__current">Shopping Bag</span>
        </div>
      </div>

      <div className="pavun-cart-container">
        <header className="pavun-cart-header">
          <h1 className="pavun-cart-title">Your Shopping Bag</h1>
          <p className="pavun-cart-subtitle">
            {itemCount === 0
              ? 'Your bespoke couture bag is currently empty'
              : `You have selected ${itemCount} heirloom ${itemCount === 1 ? 'creation' : 'creations'} for your bridal trousseau`}
          </p>
        </header>

        {items.length === 0 ? (
          <div className="pavun-cart-empty">
            <div className="pavun-cart-empty__icon-wrap">
              <ShoppingBag size={48} strokeWidth={1.2} />
            </div>
            <h2 className="pavun-cart-empty__title">Your Bag Awaits Artisanal Elegance</h2>
            <p className="pavun-cart-empty__desc">
              Explore our generational pure Banarasi silk, Kanjivaram heirlooms, antique gold metallic tissues, and bespoke bridal silhouettes.
            </p>
            <button
              type="button"
              onClick={onExploreProducts}
              className="pavun-cart-empty__btn"
            >
              Explore Bridal Collections
            </button>
          </div>
        ) : (
          <div className="pavun-cart-layout">
            {/* Left Column: Items List */}
            <div className="pavun-cart-items-col">
              <div className="pavun-cart-table-header">
                <span>Product Ensemble</span>
                <span>Quantity</span>
                <span>Subtotal</span>
              </div>

              <div className="pavun-cart-items-list">
                {items.map((item) => (
                  <div key={item.id} className="pavun-cart-row">
                    {/* Media & Details */}
                    <div className="pavun-cart-row__main">
                      <div
                        className="pavun-cart-row__thumb-wrap"
                        onClick={() => onNavigateProduct(item)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && onNavigateProduct(item)}
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          className="pavun-cart-row__thumb"
                        />
                      </div>

                      <div className="pavun-cart-row__details">
                        {item.product.designer && (
                          <span className="pavun-cart-row__designer">{item.product.designer}</span>
                        )}
                        <h3
                          className="pavun-cart-row__title"
                          onClick={() => onNavigateProduct(item)}
                        >
                          {item.product.title}
                        </h3>

                        <div className="pavun-cart-row__meta">
                          <span className="pavun-cart-row__size-pill">
                            Option: <strong>{item.selectedSize}</strong>
                          </span>
                          <span className="pavun-cart-row__sku">
                            SKU: {item.selectedVariant?.variantSku || item.product.sku}
                          </span>
                        </div>

                        <div className="pavun-cart-row__price-unit">
                          ₹{item.unitPrice.toLocaleString('en-IN')}
                          {item.product.originalPrice && item.product.originalPrice > item.unitPrice && (
                            <span className="pavun-cart-row__orig-price">
                              ₹{item.product.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="pavun-cart-row__actions">
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item.product)}
                            className={`pavun-cart-action-btn ${isInWishlist(item.product.id) ? 'pavun-cart-action-btn--active' : ''}`}
                          >
                            {isInWishlist(item.product.id) ? 'Saved to Wishlist' : 'Move to Wishlist'}
                          </button>
                          <span className="pavun-cart-action-sep">•</span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="pavun-cart-action-btn pavun-cart-action-btn--remove"
                          >
                            <Trash2 size={13} />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="pavun-cart-row__qty">
                      <div className="pavun-cart-qty-ctrl">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="pavun-cart-qty-btn"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="pavun-cart-qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="pavun-cart-qty-btn"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Line Total */}
                    <div className="pavun-cart-row__total">
                      ₹{item.itemTotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Return CTA */}
              <div className="pavun-cart-continue">
                <button
                  type="button"
                  onClick={onExploreProducts}
                  className="pavun-cart-continue-btn"
                >
                  <ChevronLeft size={16} />
                  Continue Curating Ensemble
                </button>
              </div>
            </div>

            {/* Right Column: Order Summary & Coupon Card */}
            <aside className="pavun-cart-summary-col">
              <div className="pavun-cart-summary-card">
                <h2 className="pavun-cart-summary-title">Order Summary</h2>

                {/* Subtotal */}
                <div className="pavun-cart-summary-row">
                  <span>Bag Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                  <span className="pavun-cart-val">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {/* Coupon Input Form */}
                <div className="pavun-cart-coupon-box">
                  <div className="pavun-cart-coupon-label">
                    <Tag size={14} />
                    <span>Have a Promotional Code?</span>
                  </div>

                  {appliedCoupon ? (
                    <div className="pavun-cart-coupon-applied">
                      <div className="pavun-cart-coupon-applied-info">
                        <strong>{appliedCoupon.code}</strong> Applied
                        <span>{appliedCoupon.description}</span>
                      </div>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="pavun-cart-coupon-remove"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="pavun-cart-coupon-form">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="e.g. APP15, ROYAL10"
                        className="pavun-cart-coupon-input"
                      />
                      <button type="submit" className="pavun-cart-coupon-submit">
                        Apply
                      </button>
                    </form>
                  )}

                  {couponError && <p className="pavun-cart-coupon-error">{couponError}</p>}
                </div>

                {/* Discount */}
                {discount > 0 && (
                  <div className="pavun-cart-summary-row pavun-cart-summary-row--discount">
                    <span>Atelier Privilege Discount</span>
                    <span className="pavun-cart-val">-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                {/* Shipping */}
                <div className="pavun-cart-summary-row">
                  <div className="pavun-cart-row-label">
                    <span>White-Glove Insured Delivery</span>
                    <span className="pavun-cart-sublabel">Complimentary on orders &gt; ₹25,000</span>
                  </div>
                  <span className="pavun-cart-val">
                    {shippingFee === 0 ? (
                      <strong className="pavun-cart-free-tag">FREE</strong>
                    ) : (
                      `₹${shippingFee.toLocaleString('en-IN')}`
                    )}
                  </span>
                </div>

                {/* Tax Breakdown */}
                <div className="pavun-cart-summary-row">
                  <div className="pavun-cart-row-label">
                    <span>Applicable Handloom GST (5%)</span>
                    <span className="pavun-cart-sublabel">Inclusive of all luxury taxes & duties</span>
                  </div>
                  <span className="pavun-cart-val">₹{tax.toLocaleString('en-IN')}</span>
                </div>

                <div className="pavun-cart-summary-divider" />

                {/* Grand Total */}
                <div className="pavun-cart-summary-total">
                  <div>
                    <span className="pavun-cart-total-label">Final Payable Amount</span>
                    <span className="pavun-cart-total-sub">Includes white-glove transit insurance</span>
                  </div>
                  <span className="pavun-cart-total-amount">₹{total.toLocaleString('en-IN')}</span>
                </div>

                {/* Checkout CTA */}
                <button
                  type="button"
                  onClick={onNavigateCheckout}
                  className="pavun-cart-checkout-btn"
                >
                  Proceed to Secure Checkout
                  <ArrowRight size={16} />
                </button>

                {/* Reassurance Badges */}
                <div className="pavun-cart-reassurance">
                  <div className="pavun-cart-reassurance__item">
                    <ShieldCheck size={18} />
                    <div>
                      <strong>100% Authentic Handloom Certified</strong>
                      <p>Certified Silk Mark & Artisanal GI tagging</p>
                    </div>
                  </div>
                  <div className="pavun-cart-reassurance__item">
                    <Truck size={18} />
                    <div>
                      <strong>Insured White-Glove Shipping</strong>
                      <p>Worldwide insured delivery across 60+ countries</p>
                    </div>
                  </div>
                  <div className="pavun-cart-reassurance__item">
                    <RefreshCw size={18} />
                    <div>
                      <strong>Hassle-Free 7-Day Exchange</strong>
                      <p>Complimentary reverse pickup & made-to-measure refitting</p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;
