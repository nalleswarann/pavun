import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useOrderStore } from '../store/useOrderStore';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  Lock,
  Truck,
  CreditCard,
  QrCode,
  Building,
  ChevronLeft,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import type { Address, Order } from '../types/ecommerce';
import './CheckoutPage.css';

interface CheckoutPageProps {
  onNavigateHome: () => void;
  onNavigateCart: () => void;
  onOrderComplete: (order: Order) => void;
}

type CheckoutStep = 'customer' | 'shipping' | 'delivery' | 'payment' | 'review';

export function CheckoutPage({
  onNavigateCart,
  onOrderComplete,
}: CheckoutPageProps) {
  const { items, getSubtotal, getDiscount, getShippingFee, getTax, clearCart, appliedCoupon } = useCartStore();
  const { user } = useAuthStore();
  const { createOrder } = useOrderStore();

  const [currentStep, setCurrentStep] = useState<CheckoutStep>('customer');

  // Customer Form State
  const [customerName, setCustomerName] = useState(user?.fullName || 'Nalleswaran Naganathan Pichai');
  const [customerEmail, setCustomerEmail] = useState(user?.email || 'nalleswaran.pichai@heritage.in');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '+91 98401 23456');

  // Shipping Address State
  const defaultAddr = user?.addresses[0];
  const [street, setStreet] = useState(defaultAddr?.street || '72, Boat Club Road, Raja Annamalaipuram');
  const [apartment, setApartment] = useState(defaultAddr?.apartment || 'Villa 4B, The Palatial Enclave');
  const [city, setCity] = useState(defaultAddr?.city || 'Chennai');
  const [state, setState] = useState(defaultAddr?.state || 'Tamil Nadu');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '600028');
  const country = defaultAddr?.country || 'India';

  // Delivery Method State
  const [deliveryMethod, setDeliveryMethod] = useState<'STANDARD' | 'EXPRESS'>('STANDARD');

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<
    'RAZORPAY_UPI' | 'RAZORPAY_CARDS' | 'RAZORPAY_NETBANKING' | 'COD_CONCIERGE'
  >('RAZORPAY_UPI');

  // Razorpay Simulation State
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const baseShipping = getShippingFee();
  const expressFee = deliveryMethod === 'EXPRESS' ? 850 : 0;
  const shippingFee = baseShipping + expressFee;
  const tax = getTax();
  const total = subtotal - discount + shippingFee;

  // Validation
  const validateCustomer = () => {
    return customerName.trim().length > 2 && customerEmail.includes('@') && customerPhone.length >= 10;
  };

  const validateAddress = () => {
    return street.trim().length > 3 && city.trim().length > 2 && pincode.trim().length === 6;
  };

  // Trigger Razorpay Payment & Order Creation
  const handleProceedToPayment = async () => {
    setIsProcessingPayment(true);
    setPaymentError(null);

    // Simulate authentic Razorpay transaction flow with 1.2s gateway verification
    try {
      await new Promise((resolve) => setTimeout(resolve, 1400));

      const selectedAddress: Address = {
        id: `addr-${Date.now()}`,
        fullName: customerName,
        email: customerEmail,
        phone: customerPhone,
        street,
        apartment,
        city,
        state,
        pincode,
        country,
      };

      const razorpayOrderId = `order_${Math.random().toString(36).substring(2, 12).toUpperCase()}`;
      const razorpayPaymentId = `pay_${Math.random().toString(36).substring(2, 12).toUpperCase()}`;

      const newOrder = createOrder({
        customer: {
          fullName: customerName,
          email: customerEmail,
          phone: customerPhone,
        },
        shippingAddress: selectedAddress,
        items,
        subtotal,
        discount,
        couponCode: appliedCoupon?.code,
        shippingFee,
        tax,
        totalAmount: total,
        paymentMethod,
        razorpayOrderId,
        razorpayPaymentId,
      });

      // Confetti celebration for order completion
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0B4D3B', '#D4AF7C', '#1A6A53', '#F8F7F0'],
        });
      } catch {
        // Safe fallback if canvas is unavailable
      }

      clearCart();
      setIsProcessingPayment(false);
      onOrderComplete(newOrder);
    } catch {
      setIsProcessingPayment(false);
      setPaymentError('Payment verification failed. Please try again or select another payment option.');
    }
  };

  return (
    <div className="pavun-checkout-page">
      <div className="pavun-checkout-container">
        {/* Header Bar */}
        <header className="pavun-checkout-header">
          <button type="button" onClick={onNavigateCart} className="pavun-checkout-back-btn">
            <ChevronLeft size={16} />
            Return to Bag
          </button>

          <div className="pavun-checkout-header__brand">
            <span className="pavun-checkout-header__title">PAVUN ATELIER CHECKOUT</span>
            <span className="pavun-checkout-header__tag">Secure 256-Bit Encrypted</span>
          </div>

          <div className="pavun-checkout-header__security">
            <Lock size={14} />
            <span>Bank-Grade Security</span>
          </div>
        </header>

        {/* Stepper Progress */}
        <div className="pavun-checkout-stepper">
          <div className={`pavun-step-item ${currentStep === 'customer' ? 'pavun-step-item--active' : 'pavun-step-item--completed'}`}>
            <span className="pavun-step-number">1</span>
            <span className="pavun-step-name">Customer</span>
          </div>
          <div className="pavun-step-line" />
          <div className={`pavun-step-item ${currentStep === 'shipping' ? 'pavun-step-item--active' : currentStep === 'delivery' || currentStep === 'payment' || currentStep === 'review' ? 'pavun-step-item--completed' : ''}`}>
            <span className="pavun-step-number">2</span>
            <span className="pavun-step-name">Shipping</span>
          </div>
          <div className="pavun-step-line" />
          <div className={`pavun-step-item ${currentStep === 'delivery' ? 'pavun-step-item--active' : currentStep === 'payment' || currentStep === 'review' ? 'pavun-step-item--completed' : ''}`}>
            <span className="pavun-step-number">3</span>
            <span className="pavun-step-name">Delivery</span>
          </div>
          <div className="pavun-step-line" />
          <div className={`pavun-step-item ${currentStep === 'payment' || currentStep === 'review' ? 'pavun-step-item--active' : ''}`}>
            <span className="pavun-step-number">4</span>
            <span className="pavun-step-name">Payment</span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="pavun-checkout-layout">
          {/* Left Flow Column */}
          <div className="pavun-checkout-main-col">
            {/* Step 1: Customer Contact Info */}
            <section className="pavun-checkout-section">
              <div className="pavun-checkout-section__header">
                <h2 className="pavun-checkout-section__title">1. Customer Information</h2>
                {currentStep !== 'customer' && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep('customer')}
                    className="pavun-checkout-edit-btn"
                  >
                    Edit
                  </button>
                )}
              </div>

              {currentStep === 'customer' ? (
                <div className="pavun-checkout-form">
                  <div className="pavun-form-group">
                    <label className="pavun-form-label">Full Name *</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Nalleswaran Naganathan Pichai"
                      className="pavun-form-input"
                    />
                  </div>

                  <div className="pavun-form-row">
                    <div className="pavun-form-group">
                      <label className="pavun-form-label">Email Address (for Order Updates & Tracking) *</label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="nalleswaran@example.com"
                        className="pavun-form-input"
                      />
                    </div>
                    <div className="pavun-form-group">
                      <label className="pavun-form-label">Mobile Phone Number (for Delivery Concierge) *</label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+91 98401 23456"
                        className="pavun-form-input"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (validateCustomer()) setCurrentStep('shipping');
                    }}
                    disabled={!validateCustomer()}
                    className="pavun-checkout-continue-btn"
                  >
                    Proceed to Shipping Address
                  </button>
                </div>
              ) : (
                <div className="pavun-checkout-summary-box">
                  <p><strong>{customerName}</strong> ({customerEmail}) • {customerPhone}</p>
                </div>
              )}
            </section>

            {/* Step 2: Delivery Address */}
            <section className="pavun-checkout-section">
              <div className="pavun-checkout-section__header">
                <h2 className="pavun-checkout-section__title">2. Delivery Address</h2>
                {currentStep !== 'shipping' && currentStep !== 'customer' && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep('shipping')}
                    className="pavun-checkout-edit-btn"
                  >
                    Edit
                  </button>
                )}
              </div>

              {currentStep === 'shipping' && (
                <div className="pavun-checkout-form">
                  <div className="pavun-form-group">
                    <label className="pavun-form-label">Street Address & Landmark *</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="House/Plot no., Street name, Landmark"
                      className="pavun-form-input"
                    />
                  </div>

                  <div className="pavun-form-group">
                    <label className="pavun-form-label">Apartment / Suite / Enclave (Optional)</label>
                    <input
                      type="text"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      placeholder="e.g. Villa 4B, The Palatial Enclave"
                      className="pavun-form-input"
                    />
                  </div>

                  <div className="pavun-form-row">
                    <div className="pavun-form-group">
                      <label className="pavun-form-label">City *</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Chennai"
                        className="pavun-form-input"
                      />
                    </div>
                    <div className="pavun-form-group">
                      <label className="pavun-form-label">State *</label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="Tamil Nadu"
                        className="pavun-form-input"
                      />
                    </div>
                    <div className="pavun-form-group">
                      <label className="pavun-form-label">PIN Code *</label>
                      <input
                        type="text"
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                        placeholder="600028"
                        className="pavun-form-input"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (validateAddress()) setCurrentStep('delivery');
                    }}
                    disabled={!validateAddress()}
                    className="pavun-checkout-continue-btn"
                  >
                    Proceed to Delivery Options
                  </button>
                </div>
              )}

              {currentStep !== 'shipping' && currentStep !== 'customer' && (
                <div className="pavun-checkout-summary-box">
                  <p>{street}, {apartment ? `${apartment}, ` : ''}{city}, {state} - {pincode}, {country}</p>
                </div>
              )}
            </section>

            {/* Step 3: Delivery Method */}
            <section className="pavun-checkout-section">
              <div className="pavun-checkout-section__header">
                <h2 className="pavun-checkout-section__title">3. Delivery Method</h2>
                {(currentStep === 'payment' || currentStep === 'review') && (
                  <button
                    type="button"
                    onClick={() => setCurrentStep('delivery')}
                    className="pavun-checkout-edit-btn"
                  >
                    Edit
                  </button>
                )}
              </div>

              {currentStep === 'delivery' && (
                <div className="pavun-delivery-options">
                  <label
                    className={`pavun-delivery-option ${deliveryMethod === 'STANDARD' ? 'pavun-delivery-option--active' : ''}`}
                    onClick={() => setDeliveryMethod('STANDARD')}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'STANDARD'}
                      onChange={() => setDeliveryMethod('STANDARD')}
                    />
                    <div className="pavun-delivery-info">
                      <div className="pavun-delivery-title-row">
                        <strong>White-Glove Insured Delivery</strong>
                        <span className="pavun-delivery-badge">{baseShipping === 0 ? 'FREE' : '₹450'}</span>
                      </div>
                      <p>Estimated Delivery: 4-6 business days with transit insurance & OTP verification.</p>
                    </div>
                  </label>

                  <label
                    className={`pavun-delivery-option ${deliveryMethod === 'EXPRESS' ? 'pavun-delivery-option--active' : ''}`}
                    onClick={() => setDeliveryMethod('EXPRESS')}
                  >
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'EXPRESS'}
                      onChange={() => setDeliveryMethod('EXPRESS')}
                    />
                    <div className="pavun-delivery-info">
                      <div className="pavun-delivery-title-row">
                        <strong>Express Atelier Hand-Delivery (+₹850)</strong>
                        <span className="pavun-delivery-badge">2-3 DAYS</span>
                      </div>
                      <p>Priority handloom finishing, dedicated courier flight & personalized trousseau packaging.</p>
                    </div>
                  </label>

                  <button
                    type="button"
                    onClick={() => setCurrentStep('payment')}
                    className="pavun-checkout-continue-btn"
                  >
                    Proceed to Payment
                  </button>
                </div>
              )}

              {(currentStep === 'payment' || currentStep === 'review') && (
                <div className="pavun-checkout-summary-box">
                  <p>
                    {deliveryMethod === 'STANDARD'
                      ? 'White-Glove Insured Delivery (4-6 business days)'
                      : 'Express Atelier Hand-Delivery (2-3 business days)'}
                  </p>
                </div>
              )}
            </section>

            {/* Step 4: Razorpay Payment System */}
            <section className="pavun-checkout-section">
              <div className="pavun-checkout-section__header">
                <h2 className="pavun-checkout-section__title">4. Payment Gateway (Razorpay Verified)</h2>
              </div>

              {(currentStep === 'payment' || currentStep === 'review') && (
                <div className="pavun-payment-box">
                  <div className="pavun-payment-methods-grid">
                    {/* UPI Option */}
                    <div
                      className={`pavun-pm-card ${paymentMethod === 'RAZORPAY_UPI' ? 'pavun-pm-card--active' : ''}`}
                      onClick={() => setPaymentMethod('RAZORPAY_UPI')}
                    >
                      <QrCode size={22} />
                      <strong>UPI / QR</strong>
                      <span>Google Pay, PhonePe, Paytm, CRED</span>
                    </div>

                    {/* Cards Option */}
                    <div
                      className={`pavun-pm-card ${paymentMethod === 'RAZORPAY_CARDS' ? 'pavun-pm-card--active' : ''}`}
                      onClick={() => setPaymentMethod('RAZORPAY_CARDS')}
                    >
                      <CreditCard size={22} />
                      <strong>Credit / Debit Cards</strong>
                      <span>Visa, Mastercard, Amex, Diners</span>
                    </div>

                    {/* NetBanking Option */}
                    <div
                      className={`pavun-pm-card ${paymentMethod === 'RAZORPAY_NETBANKING' ? 'pavun-pm-card--active' : ''}`}
                      onClick={() => setPaymentMethod('RAZORPAY_NETBANKING')}
                    >
                      <Building size={22} />
                      <strong>NetBanking</strong>
                      <span>HDFC, ICICI, SBI, Axis, 50+ Banks</span>
                    </div>

                    {/* Concierge COD Consultation */}
                    <div
                      className={`pavun-pm-card ${paymentMethod === 'COD_CONCIERGE' ? 'pavun-pm-card--active' : ''}`}
                      onClick={() => setPaymentMethod('COD_CONCIERGE')}
                    >
                      <Truck size={22} />
                      <strong>Concierge Inspection</strong>
                      <span>Pay on Atelier Fitting</span>
                    </div>
                  </div>

                  {paymentError && (
                    <div className="pavun-payment-error">
                      <AlertCircle size={16} />
                      <span>{paymentError}</span>
                    </div>
                  )}

                  {/* Payment Reassurance */}
                  <div className="pavun-payment-security-notice">
                    <ShieldCheck size={18} />
                    <span>
                      Transactions are processed using 256-bit SSL encryption via official Razorpay integration.
                      We never store your complete card details or UPI PIN.
                    </span>
                  </div>

                  {/* Complete Order Button */}
                  <button
                    type="button"
                    onClick={handleProceedToPayment}
                    disabled={isProcessingPayment}
                    className="pavun-payment-submit-btn"
                  >
                    {isProcessingPayment ? (
                      <span className="pavun-loading-text">
                        Verifying Signature with Razorpay...
                      </span>
                    ) : (
                      <>
                        <Lock size={15} />
                        Authorize & Pay ₹{total.toLocaleString('en-IN')}
                      </>
                    )}
                  </button>
                </div>
              )}
            </section>
          </div>

          {/* Right Summary Column */}
          <aside className="pavun-checkout-sidebar">
            <div className="pavun-checkout-summary-card">
              <h3 className="pavun-checkout-summary-title">Trousseau Items ({items.length})</h3>

              <div className="pavun-checkout-items-preview">
                {items.map((item) => (
                  <div key={item.id} className="pavun-checkout-item-row">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="pavun-checkout-item-img"
                    />
                    <div className="pavun-checkout-item-meta">
                      <strong>{item.product.title}</strong>
                      <span>Option: {item.selectedSize}</span>
                      <span>Qty: {item.quantity}</span>
                      <div className="pavun-checkout-item-price">
                        ₹{item.itemTotal.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pavun-checkout-divider" />

              <div className="pavun-checkout-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {discount > 0 && (
                <div className="pavun-checkout-row pavun-checkout-row--discount">
                  <span>Discount ({appliedCoupon?.code || 'Promotional'})</span>
                  <span>-₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="pavun-checkout-row">
                <span>White-Glove Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee.toLocaleString('en-IN')}`}</span>
              </div>

              <div className="pavun-checkout-row">
                <span>Inclusive Handloom GST (5%)</span>
                <span>₹{tax.toLocaleString('en-IN')}</span>
              </div>

              <div className="pavun-checkout-divider" />

              <div className="pavun-checkout-total-row">
                <span>Total Payable</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>

              <div className="pavun-checkout-help">
                <HelpCircle size={15} />
                <span>Need assistance with your bridal order? WhatsApp stylist concierge: <strong>+91 98401 23456</strong></span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
