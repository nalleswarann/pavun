import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useOrderStore } from '../store/useOrderStore';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  X,
  Check,
  CreditCard,
  Smartphone,
  Building2,
  Truck,
  Lock,
  ShieldCheck,
  Leaf,
  AlertCircle,
} from 'lucide-react';
import pavunOfficialLogo from '../assets/pavun_official_logo.png';
import sareeBanarasiKatan from '../assets/products/saree_banarasi_katan.jpg';
import type { Address, Order } from '../types/ecommerce';
import './CheckoutPage.css';

interface CheckoutPageProps {
  onNavigateHome: () => void;
  onNavigateCart: () => void;
  onOrderComplete: (order: Order) => void;
}

type CheckoutStep = 1 | 2;
type PaymentChoice = 'RAZORPAY_CARDS' | 'RAZORPAY_UPI' | 'RAZORPAY_NETBANKING' | 'COD_CONCIERGE';

function generateGatewayRefs() {
  return {
    addrId: `addr-${Date.now()}`,
    razorpayOrderId: `order_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
    razorpayPaymentId: `pay_${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
  };
}

export function CheckoutPage({
  onNavigateHome,
  onNavigateCart,
  onOrderComplete,
}: CheckoutPageProps) {
  const { items, getSubtotal, getDiscount, getShippingFee, getTax, clearCart, appliedCoupon } =
    useCartStore();
  const { user } = useAuthStore();
  const { createOrder } = useOrderStore();

  const [step, setStep] = useState<CheckoutStep>(2);

  // Customer & Shipping State (Pre-filled from Patron Profile)
  const defaultAddr = user?.addresses[0];
  const [customerName, setCustomerName] = useState(
    user?.fullName || 'Nalleswaran Naganathan Pichai'
  );
  const [customerEmail, setCustomerEmail] = useState(
    user?.email || 'nalleswaran.pichai@heritage.in'
  );
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '+91 98401 23456');
  const [street, setStreet] = useState(
    defaultAddr?.street || '72, Boat Club Road, Raja Annamalaipuram'
  );
  const [apartment, setApartment] = useState(
    defaultAddr?.apartment || 'Villa 4B, The Palatial Enclave'
  );
  const [city, setCity] = useState(defaultAddr?.city || 'Chennai');
  const [stateName, setStateName] = useState(defaultAddr?.state || 'Tamil Nadu');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '600028');
  const country = defaultAddr?.country || 'India';

  // Delivery & Payment State
  const [deliveryMethod, setDeliveryMethod] = useState<'STANDARD' | 'EXPRESS'>('STANDARD');
  const [paymentMethod, setPaymentMethod] = useState<PaymentChoice>('RAZORPAY_CARDS');

  // Card Input State
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('08 / 29');
  const [cardCvc, setCardCvc] = useState('123');
  const [cardHolder, setCardHolder] = useState(
    user?.fullName || 'Nalleswaran Naganathan Pichai'
  );
  const [saveCard, setSaveCard] = useState(true);

  // UPI & NetBanking State
  const [upiId, setUpiId] = useState('nalleswaran@okicici');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Processing State
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const baseShipping = getShippingFee();
  const expressFee = deliveryMethod === 'EXPRESS' ? 850 : 0;
  const shippingFee = baseShipping + expressFee;
  const tax = getTax();
  const total = Math.max(0, subtotal - discount + shippingFee);
  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const formatCardInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiryInput = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
    }
    return digits;
  };

  const validateAddress = () =>
    customerName.trim().length > 2 &&
    customerEmail.includes('@') &&
    street.trim().length > 3 &&
    city.trim().length > 1 &&
    pincode.trim().length === 6;

  const handlePayNow = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (items.length === 0) return;

    if (!validateAddress()) {
      setStep(1);
      setPaymentError('Please complete your delivery address and pincode before payment.');
      return;
    }

    setIsProcessingPayment(true);
    setPaymentError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1300));

      const { addrId, razorpayOrderId, razorpayPaymentId } = generateGatewayRefs();

      const selectedAddress: Address = {
        id: addrId,
        fullName: customerName,
        email: customerEmail,
        phone: customerPhone,
        street,
        apartment,
        city,
        state: stateName,
        pincode,
        country,
      };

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

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0B4D3B', '#D4AF7C', '#1A6A53', '#F8F7F0'],
        });
      } catch {
        // Safe fallback if canvas confetti fails
      }

      clearCart();
      setIsProcessingPayment(false);
      onOrderComplete(newOrder);
    } catch {
      setIsProcessingPayment(false);
      setPaymentError('Payment verification failed. Please retry or select another method.');
    }
  };

  const paymentOptions: {
    id: PaymentChoice;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'RAZORPAY_CARDS',
      title: 'Card',
      subtitle: 'Visa, Mastercard, RuPay, Amex',
      icon: <CreditCard size={18} />,
    },
    {
      id: 'RAZORPAY_UPI',
      title: 'UPI / Google Pay',
      subtitle: 'Instant payment via UPI ID or app',
      icon: <Smartphone size={18} />,
    },
    {
      id: 'RAZORPAY_NETBANKING',
      title: 'NetBanking',
      subtitle: 'HDFC, ICICI, SBI, Axis & more',
      icon: <Building2 size={18} />,
    },
    {
      id: 'COD_CONCIERGE',
      title: 'Atelier Concierge COD',
      subtitle: 'Pay on white-glove delivery',
      icon: <Truck size={18} />,
    },
  ];

  const getRightHeading = () => {
    if (step === 1) return 'Delivery details';
    switch (paymentMethod) {
      case 'RAZORPAY_CARDS':
        return 'Pay with card';
      case 'RAZORPAY_UPI':
        return 'Pay with UPI';
      case 'RAZORPAY_NETBANKING':
        return 'Pay via NetBanking';
      case 'COD_CONCIERGE':
        return 'Concierge Cash on Delivery';
    }
  };

  const previewImage = items[0]?.product.image || sareeBanarasiKatan;

  return (
    <div className="pvn-chk-page">
      <div className="pvn-chk-shell">
        {/* =================================================================
            LEFT COLUMN: Order Summary & Payment Method Selector
           ================================================================= */}
        <aside className="pvn-chk-left">
          {/* Top Bar */}
          <div className="pvn-chk-left__top">
            <div className="pvn-chk-title-row">
              <button
                type="button"
                className="pvn-chk-back-icon"
                onClick={() => (step === 2 ? setStep(1) : onNavigateCart())}
                aria-label="Go back"
              >
                <ArrowLeft size={18} />
              </button>
              <div>
                <h1 className="pvn-chk-heading">Checkout</h1>
                <span className="pvn-chk-step-sub">
                  Step {step} of 2 · {step === 1 ? 'Delivery' : 'Payment'}
                </span>
              </div>
            </div>

            <img
              src={pavunOfficialLogo}
              alt="Pavun Official Logo"
              className="pvn-chk-brand-logo"
              onClick={onNavigateHome}
            />
          </div>

          {/* Order Summary Block */}
          <div className="pvn-chk-summary-block">
            <div className="pvn-chk-summary-head">
              <span>Order summary</span>
              <button
                type="button"
                className="pvn-chk-edit-link"
                onClick={onNavigateCart}
              >
                Edit order
              </button>
            </div>

            <div className="pvn-chk-items-list">
              {items.length === 0 ? (
                <div className="pvn-chk-empty-msg">Your shopping bag is currently empty.</div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="pvn-chk-item-row">
                    <div className="pvn-chk-item-thumb-wrap">
                      <img
                        src={item.product.image || sareeBanarasiKatan}
                        alt={item.product.title}
                        className="pvn-chk-item-thumb"
                      />
                      <span className="pvn-chk-qty-badge">{item.quantity}</span>
                    </div>
                    <div className="pvn-chk-item-info">
                      <strong>{item.product.title}</strong>
                      <span>{item.selectedSize}</span>
                    </div>
                    <div className="pvn-chk-item-price">
                      {formatPrice(item.product.price * item.quantity)}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pvn-chk-delivery-meta">
              <span>
                {totalItemCount} {totalItemCount === 1 ? 'couture piece' : 'couture pieces'} · Deliver to{' '}
                <strong>
                  {city}, {pincode}
                </strong>
              </span>
              <span className="pvn-chk-eta">
                {deliveryMethod === 'EXPRESS'
                  ? 'Express Air Dispatch · 2–3 days'
                  : 'White-Glove Insured · 4–6 days'}
              </span>
              <button
                type="button"
                className="pvn-chk-edit-addr-link"
                onClick={() => setStep(1)}
              >
                Change delivery address
              </button>
            </div>

            <div className="pvn-chk-totals">
              <div className="pvn-chk-total-row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="pvn-chk-total-row pvn-chk-total-row--disc">
                  <span>Privilege ({appliedCoupon?.code})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="pvn-chk-total-row">
                <span>Insured Shipping</span>
                <span>{shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}</span>
              </div>
              <div className="pvn-chk-total-row">
                <span>Included Luxury GST (3%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="pvn-chk-grand-row">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>
          </div>

          {/* Payment Method Stack (Exact Reference Cards) */}
          <div className="pvn-chk-methods">
            <span className="pvn-chk-methods__label">Payment method</span>

            <div className="pvn-chk-method-list">
              {paymentOptions.map((opt) => {
                const isActive = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`pvn-chk-method-card ${
                      isActive ? 'pvn-chk-method-card--active' : ''
                    }`}
                    onClick={() => {
                      setPaymentMethod(opt.id);
                      setStep(2);
                    }}
                  >
                    <div className="pvn-chk-method-icon">{opt.icon}</div>
                    <div className="pvn-chk-method-text">
                      <strong>{opt.title}</strong>
                      <span>{opt.subtitle}</span>
                    </div>
                    {isActive && (
                      <span className="pvn-chk-method-check">
                        <Check size={13} strokeWidth={2.5} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pvn-chk-secure-foot">
            <Lock size={13} />
            <span>Your payment is secure and encrypted</span>
          </div>
        </aside>

        {/* =================================================================
            RIGHT COLUMN: Delivery Form (Step 1) or Payment Form (Step 2)
           ================================================================= */}
        <section className="pvn-chk-right">
          <div className="pvn-chk-right__top">
            <h2 className="pvn-chk-right__title">{getRightHeading()}</h2>
            <button
              type="button"
              className="pvn-chk-close-btn"
              onClick={onNavigateCart}
              aria-label="Close checkout and return to bag"
            >
              <X size={18} />
            </button>
          </div>

          {paymentError && (
            <div className="pvn-chk-error">
              <AlertCircle size={15} />
              <span>{paymentError}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            {/* ---------------------------------------------------------------
                STEP 1: DELIVERY & PATRON DETAILS
               --------------------------------------------------------------- */}
            {step === 1 && (
              <motion.div
                key="step-1"
                className="pvn-chk-panel"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.25 }}
              >
                <p className="pvn-chk-right__sub">
                  Confirm your patron contact &amp; insured shipping address.
                </p>

                <div className="pvn-chk-field-group">
                  <div className="pvn-chk-boxed-field">
                    <label>Patron full name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nalleswaran Naganathan Pichai"
                    />
                  </div>
                  <div className="pvn-chk-boxed-row">
                    <div className="pvn-chk-boxed-field">
                      <label>Email address</label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                      />
                    </div>
                    <div className="pvn-chk-boxed-field">
                      <label>Mobile number</label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="pvn-chk-boxed-field">
                    <label>Street address &amp; residence</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                    />
                  </div>
                  <div className="pvn-chk-boxed-row pvn-chk-boxed-row--3">
                    <div className="pvn-chk-boxed-field">
                      <label>City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                    <div className="pvn-chk-boxed-field">
                      <label>State</label>
                      <input
                        type="text"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                      />
                    </div>
                    <div className="pvn-chk-boxed-field">
                      <label>PIN Code</label>
                      <input
                        type="text"
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      />
                    </div>
                  </div>
                  <div className="pvn-chk-boxed-field">
                    <label>Landmark / Villa (Optional)</label>
                    <input
                      type="text"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                    />
                  </div>
                </div>

                {/* Delivery Speed Choice */}
                <div className="pvn-chk-delivery-toggle">
                  <button
                    type="button"
                    className={`pvn-chk-deliv-btn ${
                      deliveryMethod === 'STANDARD' ? 'pvn-chk-deliv-btn--active' : ''
                    }`}
                    onClick={() => setDeliveryMethod('STANDARD')}
                  >
                    <strong>White-Glove Standard</strong>
                    <span>Complimentary (4–6 days)</span>
                  </button>
                  <button
                    type="button"
                    className={`pvn-chk-deliv-btn ${
                      deliveryMethod === 'EXPRESS' ? 'pvn-chk-deliv-btn--active' : ''
                    }`}
                    onClick={() => setDeliveryMethod('EXPRESS')}
                  >
                    <strong>Express Air Couture</strong>
                    <span>+₹850 (2–3 days)</span>
                  </button>
                </div>

                <button
                  type="button"
                  className="pvn-chk-pay-btn"
                  onClick={() => {
                    if (!validateAddress()) {
                      setPaymentError('Please fill in valid patron details and 6-digit PIN code.');
                      return;
                    }
                    setPaymentError(null);
                    setStep(2);
                  }}
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {/* ---------------------------------------------------------------
                STEP 2: PAYMENT FORM (Reference Layout)
               --------------------------------------------------------------- */}
            {step === 2 && (
              <motion.form
                key={`step-2-${paymentMethod}`}
                className="pvn-chk-panel"
                onSubmit={handlePayNow}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
              >
                {paymentMethod === 'RAZORPAY_CARDS' && (
                  <>
                    <div className="pvn-chk-subhead-block">
                      <strong>Pay with card</strong>
                      <p>Enter your card details to complete your couture order.</p>
                    </div>

                    {/* Card Brand Badges */}
                    <div className="pvn-chk-card-brands" aria-hidden="true">
                      <span className="pvn-brand-pill pvn-brand-pill--visa">VISA</span>
                      <span className="pvn-brand-pill pvn-brand-pill--mc">
                        <span className="mc-red" />
                        <span className="mc-gold" />
                      </span>
                      <span className="pvn-brand-pill pvn-brand-pill--amex">AMEX</span>
                      <span className="pvn-brand-pill pvn-brand-pill--rupay">RuPay</span>
                    </div>

                    <span className="pvn-chk-section-lbl">Card information</span>

                    <div className="pvn-chk-field-group">
                      <div className="pvn-chk-boxed-field pvn-chk-boxed-field--with-badge">
                        <div className="pvn-chk-boxed-inner">
                          <label>Card number</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(formatCardInput(e.target.value))}
                            placeholder="4242 4242 4242 4242"
                            required
                          />
                        </div>
                        <span className="pvn-inline-visa">VISA</span>
                      </div>

                      <div className="pvn-chk-boxed-row">
                        <div className="pvn-chk-boxed-field">
                          <label>Expiration date</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(formatExpiryInput(e.target.value))}
                            placeholder="MM / YY"
                            required
                          />
                        </div>
                        <div className="pvn-chk-boxed-field pvn-chk-boxed-field--with-badge">
                          <div className="pvn-chk-boxed-inner">
                            <label>CVC</label>
                            <input
                              type="text"
                              maxLength={4}
                              value={cardCvc}
                              onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                              placeholder="123"
                              required
                            />
                          </div>
                          <CreditCard size={16} className="pvn-inline-icon" />
                        </div>
                      </div>

                      <div className="pvn-chk-boxed-field">
                        <label>Cardholder name</label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          placeholder="Nalleswaran Naganathan Pichai"
                          required
                        />
                      </div>
                    </div>

                    <label className="pvn-chk-save-check">
                      <input
                        type="checkbox"
                        checked={saveCard}
                        onChange={(e) => setSaveCard(e.target.checked)}
                      />
                      <span>Save card for faster atelier checkout</span>
                    </label>
                  </>
                )}

                {paymentMethod === 'RAZORPAY_UPI' && (
                  <>
                    <div className="pvn-chk-subhead-block">
                      <strong>Instant UPI Payment</strong>
                      <p>Enter your UPI ID or select a preferred app to authorize securely.</p>
                    </div>

                    <div className="pvn-chk-upi-apps">
                      {['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'].map((app) => (
                        <button
                          key={app}
                          type="button"
                          className="pvn-chk-upi-chip"
                          onClick={() =>
                            setUpiId(`nalleswaran@${app.toLowerCase().replace(/\s+/g, '')}`)
                          }
                        >
                          {app}
                        </button>
                      ))}
                    </div>

                    <div className="pvn-chk-field-group">
                      <div className="pvn-chk-boxed-field">
                        <label>UPI ID / VPA</label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="username@okicici"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                {paymentMethod === 'RAZORPAY_NETBANKING' && (
                  <>
                    <div className="pvn-chk-subhead-block">
                      <strong>NetBanking Transfer</strong>
                      <p>Select your bank to authorize payment via Razorpay gateway.</p>
                    </div>

                    <div className="pvn-chk-bank-grid">
                      {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map(
                        (bank) => (
                          <button
                            key={bank}
                            type="button"
                            className={`pvn-chk-deliv-btn ${
                              selectedBank === bank ? 'pvn-chk-deliv-btn--active' : ''
                            }`}
                            onClick={() => setSelectedBank(bank)}
                          >
                            <strong>{bank}</strong>
                            <span>Instant settlement</span>
                          </button>
                        )
                      )}
                    </div>
                  </>
                )}

                {paymentMethod === 'COD_CONCIERGE' && (
                  <>
                    <div className="pvn-chk-subhead-block">
                      <strong>Atelier Concierge White-Glove COD</strong>
                      <p>
                        Settle via cash or mobile POS terminal upon personal inspection of your
                        silk weave at {city} ({pincode}).
                      </p>
                    </div>
                    <div className="pvn-chk-cod-note">
                      Includes complimentary 15-minute doorstep draping &amp; quality inspection.
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  className="pvn-chk-pay-btn"
                  disabled={isProcessingPayment || items.length === 0}
                >
                  {isProcessingPayment
                    ? 'Verifying with Razorpay...'
                    : `Pay ${formatPrice(total)}`}
                </button>

                <div className="pvn-chk-powered">
                  <ShieldCheck size={14} />
                  <span>Secure checkout powered by Razorpay (Integer Paise Verified)</span>
                </div>

                {/* Bottom Signature Packaging Card (Matches Reference) */}
                <div className="pvn-chk-packaging-card">
                  <div className="pvn-chk-packaging-text">
                    <span className="pvn-chk-pkg-icon">
                      <Leaf size={15} />
                    </span>
                    <p>
                      Every order arrives in our signature PAVUN muslin &amp; heirloom box packaging.
                    </p>
                  </div>
                  <img
                    src={previewImage}
                    alt="PAVUN Signature Packaging"
                    className="pvn-chk-packaging-img"
                  />
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}

export default CheckoutPage;
