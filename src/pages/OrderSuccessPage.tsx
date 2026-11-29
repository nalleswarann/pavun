import { useEffect } from 'react';
import type { Order } from '../types/ecommerce';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Package,
  Truck,
  MapPin,
  Calendar,
  CreditCard,
  Printer,
  ChevronRight,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import './OrderSuccessPage.css';

interface OrderSuccessPageProps {
  order: Order | null;
  onNavigateHome: () => void;
  onNavigateAccount: () => void;
}

export function OrderSuccessPage({
  order,
  onNavigateHome,
  onNavigateAccount,
}: OrderSuccessPageProps) {
  useEffect(() => {
    // Launch celebratory gold and emerald confetti on mount
    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#0B4D3B', '#D4AF7C', '#1A6A53', '#F8F7F0'],
      });
    } catch {
      // Safe fallback
    }
  }, []);

  if (!order) {
    return (
      <div className="pavun-order-success-page">
        <div className="pavun-order-success-container pavun-order-success-empty">
          <h2>No Recent Order Found</h2>
          <p>Please explore our bridal couture collections or check your account history.</p>
          <button type="button" onClick={onNavigateHome} className="pavun-order-btn">
            Return to Atelier Homepage
          </button>
        </div>
      </div>
    );
  }

  const milestones = [
    { title: 'Order Confirmed', time: 'Immediate', completed: true },
    { title: 'Atelier Hand-Weaving & Inspection', time: 'Day 1-2', completed: true },
    { title: 'White-Glove Dispatched (Shiprocket)', time: 'Day 3', completed: false },
    { title: 'Out for Hand-Delivery & Signature', time: 'Estimated 4-5 Days', completed: false },
  ];

  return (
    <div className="pavun-order-success-page">
      <div className="pavun-order-success-container">
        {/* Celebration Header */}
        <div className="pavun-success-hero">
          <div className="pavun-success-icon-wrap">
            <CheckCircle2 size={52} strokeWidth={1.5} />
          </div>
          <span className="pavun-success-badge">ORDER CONFIRMED & IN ATELIER</span>
          <h1 className="pavun-success-title">Thank You, {order.customer.fullName}</h1>
          <p className="pavun-success-subtitle">
            Your generational handloom creation has been successfully reserved under order{' '}
            <strong>{order.orderNumber}</strong>. A confirmation and digital invoice have been dispatched to{' '}
            <strong>{order.customer.email}</strong>.
          </p>

          <div className="pavun-success-actions-row">
            <button
              type="button"
              onClick={onNavigateAccount}
              className="pavun-success-primary-btn"
            >
              <Package size={15} />
              Track in Customer Portal
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="pavun-success-secondary-btn"
            >
              <Printer size={15} />
              Print Receipt
            </button>
          </div>
        </div>

        {/* Live Fulfillment Timeline */}
        <section className="pavun-success-card pavun-timeline-card">
          <div className="pavun-card-header">
            <Truck size={18} />
            <div>
              <h3>Live Atelier Logistics & Tracking</h3>
              <p>Carrier: {order.shipping?.carrier} • AWB: <strong>{order.shipping?.awb}</strong></p>
            </div>
          </div>

          <div className="pavun-timeline">
            {milestones.map((m, idx) => (
              <div
                key={m.title}
                className={`pavun-timeline-step ${m.completed ? 'pavun-timeline-step--completed' : ''}`}
              >
                <div className="pavun-timeline-dot">
                  {m.completed ? <CheckCircle2 size={12} /> : <span>{idx + 1}</span>}
                </div>
                <div className="pavun-timeline-info">
                  <strong>{m.title}</strong>
                  <span>{m.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pavun-delivery-estimate-bar">
            <Calendar size={15} />
            <span>
              Estimated White-Glove Hand Delivery by: <strong>{order.shipping?.estimatedDeliveryDate}</strong>
            </span>
          </div>
        </section>

        {/* Order Details & Summary Grid */}
        <div className="pavun-success-grid">
          {/* Items Purchased */}
          <div className="pavun-success-card">
            <h3 className="pavun-section-subtitle">Curated Trousseau Items</h3>
            <div className="pavun-success-items-list">
              {order.items.map((item) => (
                <div key={item.variantSku} className="pavun-success-item">
                  <img src={item.image} alt={item.title} className="pavun-success-item__img" />
                  <div className="pavun-success-item__details">
                    {item.designer && <span className="pavun-item-designer">{item.designer}</span>}
                    <h4 className="pavun-item-title">{item.title}</h4>
                    <span className="pavun-item-meta">Option: {item.selectedSize} • Qty: {item.quantity}</span>
                    <span className="pavun-item-price">₹{item.totalPrice.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pavun-card-divider" />

            {/* Calculations Breakdown */}
            <div className="pavun-summary-breakdown">
              <div className="pavun-breakdown-row">
                <span>Subtotal</span>
                <span>₹{order.subtotal.toLocaleString('en-IN')}</span>
              </div>
              {order.discount > 0 && (
                <div className="pavun-breakdown-row pavun-breakdown-row--discount">
                  <span>Privilege Discount ({order.couponCode || 'Promotional'})</span>
                  <span>-₹{order.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="pavun-breakdown-row">
                <span>White-Glove Insured Delivery</span>
                <span>{order.shippingFee === 0 ? 'COMPLIMENTARY' : `₹${order.shippingFee.toLocaleString('en-IN')}`}</span>
              </div>
              <div className="pavun-breakdown-row">
                <span>Inclusive Handloom GST (5%)</span>
                <span>₹{order.tax.toLocaleString('en-IN')}</span>
              </div>
              <div className="pavun-card-divider" />
              <div className="pavun-breakdown-total">
                <span>Amount Paid</span>
                <span>₹{order.totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Delivery & Payment Info */}
          <div className="pavun-success-card pavun-success-info-card">
            <h3 className="pavun-section-subtitle">Fulfillment & Payment Snapshot</h3>

            <div className="pavun-info-group">
              <div className="pavun-info-group__title">
                <MapPin size={15} />
                <strong>Delivery Address</strong>
              </div>
              <p className="pavun-info-text">
                {order.shippingAddress.fullName}<br />
                {order.shippingAddress.street}<br />
                {order.shippingAddress.apartment && `${order.shippingAddress.apartment}, `}
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}<br />
                {order.shippingAddress.country}<br />
                Phone: {order.shippingAddress.phone}
              </p>
            </div>

            <div className="pavun-card-divider" />

            <div className="pavun-info-group">
              <div className="pavun-info-group__title">
                <CreditCard size={15} />
                <strong>Payment Method & Verification</strong>
              </div>
              <p className="pavun-info-text">
                Method: <strong>{order.paymentMethod.replace('RAZORPAY_', 'Razorpay ')}</strong><br />
                Payment Status: <span className="pavun-paid-pill">PAID & AUTHORIZED</span><br />
                Razorpay Payment ID: <code>{order.razorpayPaymentId}</code><br />
                Razorpay Order ID: <code>{order.razorpayOrderId}</code>
              </p>
            </div>

            <div className="pavun-card-divider" />

            <div className="pavun-concierge-callout">
              <ShieldCheck size={20} />
              <div>
                <strong>Artisanal Assurance</strong>
                <p>
                  Every PAVUN creation includes certified Silk Mark authentication, archival muslin storage bags,
                  and complimentary lifelong zari maintenance.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onNavigateHome}
              className="pavun-return-home-btn"
            >
              <ShoppingBag size={15} />
              Continue Curating Wardrobe
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
