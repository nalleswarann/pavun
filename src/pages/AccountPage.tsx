import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useOrderStore } from '../store/useOrderStore';
import {
  User,
  Package,
  MapPin,
  Shield,
  Plus,
  Trash2,
  Truck,
  ChevronRight,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import './AccountPage.css';

interface AccountPageProps {
  onNavigateHome: () => void;
  onNavigateProduct: (productId: string) => void;
  onNavigateAdmin: () => void;
}

type TabType = 'orders' | 'addresses' | 'profile';

export function AccountPage({
  onNavigateHome,
  onNavigateProduct,
  onNavigateAdmin,
}: AccountPageProps) {
  const { user, logout, addAddress, deleteAddress, setDefaultAddress, toggleAdminRole, isAdmin } = useAuthStore();
  const { orders } = useOrderStore();

  const [activeTab, setActiveTab] = useState<TabType>('orders');
  const [isAddingAddress, setIsAddingAddress] = useState(false);

  // New Address State
  const [newStreet, setNewStreet] = useState('');
  const [newApartment, setNewApartment] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet || !newCity || !newPincode) return;

    addAddress({
      fullName: user?.fullName || 'Customer',
      email: user?.email || '',
      phone: user?.phone || '',
      street: newStreet,
      apartment: newApartment,
      city: newCity,
      state: newState,
      pincode: newPincode,
      country: 'India',
    });

    setIsAddingAddress(false);
    setNewStreet('');
    setNewApartment('');
    setNewCity('');
    setNewState('');
    setNewPincode('');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DELIVERED':
        return <span className="pavun-status-badge pavun-status-badge--delivered">Delivered</span>;
      case 'DISPATCHED':
        return <span className="pavun-status-badge pavun-status-badge--dispatched">Dispatched</span>;
      case 'IN_ATELIER':
        return <span className="pavun-status-badge pavun-status-badge--atelier">In Atelier Handcrafting</span>;
      default:
        return <span className="pavun-status-badge pavun-status-badge--confirmed">Order Confirmed</span>;
    }
  };

  return (
    <div className="pavun-account-page">
      <div className="pavun-account-container">
        {/* Breadcrumb */}
        <div className="pavun-account-breadcrumb">
          <button type="button" onClick={onNavigateHome} className="pavun-account-breadcrumb__link">
            Home
          </button>
          <span>/</span>
          <span className="pavun-account-breadcrumb__curr">Customer Atelier Portal</span>
        </div>

        {/* Top Profile Banner */}
        <div className="pavun-account-hero">
          <div className="pavun-account-hero__info">
            <div className="pavun-account-avatar">
              {user?.fullName?.charAt(0) || 'P'}
            </div>
            <div>
              <span className="pavun-account-tag">HAUTE COUTURE PATRON</span>
              <h1 className="pavun-account-name">{user?.fullName || 'Esteemed Guest'}</h1>
              <p className="pavun-account-email">{user?.email || 'guest@heritage.in'} • {user?.phone || '+91 98401 23456'}</p>
            </div>
          </div>

          <div className="pavun-account-hero__actions">
            <button
              type="button"
              onClick={toggleAdminRole}
              className="pavun-account-admin-switch-btn"
            >
              <Shield size={14} />
              {isAdmin ? 'Active Role: Admin (Switch to Customer)' : 'Switch to Admin Operations Dashboard'}
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="pavun-account-open-admin-btn"
              >
                Open Admin Dashboard
                <ChevronRight size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="pavun-account-tabs">
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`pavun-account-tab ${activeTab === 'orders' ? 'pavun-account-tab--active' : ''}`}
          >
            <Package size={16} />
            Order History ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('addresses')}
            className={`pavun-account-tab ${activeTab === 'addresses' ? 'pavun-account-tab--active' : ''}`}
          >
            <MapPin size={16} />
            Saved Addresses ({user?.addresses.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`pavun-account-tab ${activeTab === 'profile' ? 'pavun-account-tab--active' : ''}`}
          >
            <User size={16} />
            Profile & Couture Preferences
          </button>
          <button
            type="button"
            onClick={logout}
            className="pavun-account-tab pavun-account-tab--logout"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

        {/* Tab 1: Orders History */}
        {activeTab === 'orders' && (
          <div className="pavun-orders-view">
            {orders.length === 0 ? (
              <div className="pavun-account-empty">
                <Package size={36} />
                <h3>No Orders Placed Yet</h3>
                <p>When you curate a bridal or heirloom ensemble, your order details and live tracking will appear here.</p>
                <button type="button" onClick={onNavigateHome} className="pavun-account-btn">
                  Explore Collections
                </button>
              </div>
            ) : (
              <div className="pavun-orders-list">
                {orders.map((order) => (
                  <div key={order.id} className="pavun-order-card">
                    <div className="pavun-order-card__header">
                      <div>
                        <span className="pavun-order-date">
                          Ordered on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                        <h3 className="pavun-order-num">{order.orderNumber}</h3>
                      </div>
                      <div className="pavun-order-status-wrap">
                        {getStatusBadge(order.status)}
                        <span className="pavun-order-total-pill">₹{order.totalAmount.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* Milestone Progress */}
                    {order.shipping && (
                      <div className="pavun-order-shipping-bar">
                        <Truck size={15} />
                        <span>
                          <strong>{order.shipping.carrier}</strong>: {order.shipping.currentMilestone} (AWB: {order.shipping.awb})
                        </span>
                      </div>
                    )}

                    {/* Items List */}
                    <div className="pavun-order-items">
                      {order.items.map((item) => (
                        <div key={item.variantSku} className="pavun-order-item-row">
                          <img src={item.image} alt={item.title} className="pavun-order-item-img" />
                          <div className="pavun-order-item-meta">
                            {item.designer && <span className="pavun-item-designer">{item.designer}</span>}
                            <h4
                              className="pavun-item-title-link"
                              onClick={() => onNavigateProduct(item.productId)}
                            >
                              {item.title}
                            </h4>
                            <span>Selected Option: {item.selectedSize}</span>
                            <span>Qty: {item.quantity} • ₹{item.totalPrice.toLocaleString('en-IN')}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pavun-order-card__footer">
                      <div className="pavun-order-dest">
                        <MapPin size={13} />
                        <span>Ship to: {order.shippingAddress.fullName}, {order.shippingAddress.city}</span>
                      </div>
                      <div className="pavun-order-footer-actions">
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="pavun-order-receipt-btn"
                        >
                          Download Invoice
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Addresses */}
        {activeTab === 'addresses' && (
          <div className="pavun-addresses-view">
            <div className="pavun-addresses-header">
              <h2>Your Couture Delivery Addresses</h2>
              <button
                type="button"
                onClick={() => setIsAddingAddress(!isAddingAddress)}
                className="pavun-add-address-btn"
              >
                <Plus size={14} />
                {isAddingAddress ? 'Cancel' : 'Add New Address'}
              </button>
            </div>

            {isAddingAddress && (
              <form onSubmit={handleCreateAddress} className="pavun-address-form-card">
                <h3>Add New Delivery Address</h3>
                <div className="pavun-form-group">
                  <label>Street Address *</label>
                  <input
                    type="text"
                    value={newStreet}
                    onChange={(e) => setNewStreet(e.target.value)}
                    placeholder="House/Plot no., Street name, Landmark"
                    required
                  />
                </div>
                <div className="pavun-form-group">
                  <label>Apartment / Villa / Enclave (Optional)</label>
                  <input
                    type="text"
                    value={newApartment}
                    onChange={(e) => setNewApartment(e.target.value)}
                    placeholder="e.g. Penthouse 8, Royal Crest"
                  />
                </div>
                <div className="pavun-form-row">
                  <div className="pavun-form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      placeholder="e.g. Bangalore"
                      required
                    />
                  </div>
                  <div className="pavun-form-group">
                    <label>State *</label>
                    <input
                      type="text"
                      value={newState}
                      onChange={(e) => setNewState(e.target.value)}
                      placeholder="e.g. Karnataka"
                      required
                    />
                  </div>
                  <div className="pavun-form-group">
                    <label>PIN Code *</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={newPincode}
                      onChange={(e) => setNewPincode(e.target.value)}
                      placeholder="560001"
                      required
                    />
                  </div>
                </div>
                <button type="submit" className="pavun-save-address-btn">
                  Save Address
                </button>
              </form>
            )}

            <div className="pavun-addresses-grid">
              {user?.addresses.map((addr) => (
                <div key={addr.id} className="pavun-address-card">
                  <div className="pavun-address-card__top">
                    <strong>{addr.fullName}</strong>
                    {addr.isDefault && <span className="pavun-default-badge">DEFAULT</span>}
                  </div>
                  <p className="pavun-address-text">
                    {addr.street}<br />
                    {addr.apartment && `${addr.apartment}, `}
                    {addr.city}, {addr.state} - {addr.pincode}<br />
                    {addr.country}<br />
                    Phone: {addr.phone}
                  </p>
                  <div className="pavun-address-actions">
                    {!addr.isDefault && (
                      <button
                        type="button"
                        onClick={() => setDefaultAddress(addr.id)}
                        className="pavun-addr-set-default"
                      >
                        Set as Default
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteAddress(addr.id)}
                      className="pavun-addr-delete"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Profile & Preferences */}
        {activeTab === 'profile' && (
          <div className="pavun-profile-view">
            <div className="pavun-profile-card">
              <h2>Atelier Client Profile</h2>
              <div className="pavun-profile-grid">
                <div>
                  <label>Full Name</label>
                  <input type="text" defaultValue={user?.fullName} className="pavun-form-input" readOnly />
                </div>
                <div>
                  <label>Email Address</label>
                  <input type="email" defaultValue={user?.email} className="pavun-form-input" readOnly />
                </div>
                <div>
                  <label>Phone Number</label>
                  <input type="tel" defaultValue={user?.phone} className="pavun-form-input" readOnly />
                </div>
                <div>
                  <label>Preferred Saree Draping Style</label>
                  <input type="text" defaultValue="Traditional South Indian / Madisar / Pre-draped" className="pavun-form-input" readOnly />
                </div>
              </div>

              <div className="pavun-profile-assurance">
                <CheckCircle2 size={16} />
                <span>Client membership authenticated. You receive complimentary made-to-measure tailoring and heirloom zari insurance on all orders.</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AccountPage;
