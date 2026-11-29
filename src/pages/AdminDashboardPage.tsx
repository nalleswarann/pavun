import { useState } from 'react';
import { useProductStore } from '../store/useProductStore';
import { useOrderStore } from '../store/useOrderStore';
import { AVAILABLE_COUPONS } from '../store/useCartStore';
import {
  TrendingUp,
  Package,
  ShoppingCart,
  Plus,
  Trash2,
  ArrowUpRight,
  ChevronLeft,
  Search,
  DollarSign,
  Layers,
} from 'lucide-react';
import type { OrderStatus, SareeCategory } from '../types/ecommerce';
import sareeBanarasiKatan from '../assets/products/saree_banarasi_katan.jpg';
import './AdminDashboardPage.css';

interface AdminDashboardPageProps {
  onNavigateHome: () => void;
  onNavigateProduct: (productId: string) => void;
}

type AdminTab = 'analytics' | 'products' | 'inventory' | 'orders' | 'coupons';

export function AdminDashboardPage({
  onNavigateHome,
  onNavigateProduct,
}: AdminDashboardPageProps) {
  const { products, addProduct, deleteProduct, updateStock } = useProductStore();
  const { orders, updateOrderStatus } = useOrderStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  // New Product Form State
  const [newTitle, setNewTitle] = useState('');
  const [newDesigner, setNewDesigner] = useState('PAVUN Atelier');
  const [newCategory, setNewCategory] = useState<SareeCategory>('sarees');
  const [newSubcategory] = useState('Handloom Heritage Silk');
  const [newPrice, setNewPrice] = useState(65000);
  const [newOrigPrice, setNewOrigPrice] = useState(78000);
  const [newFabric, setNewFabric] = useState('Pure Katan Silk with Gold Zari');
  const [newColor, setNewColor] = useState('Royal Crimson');
  const [newStock, setNewStock] = useState(8);
  const [newSku, setNewSku] = useState(() => `PVN-${Math.floor(1000 + Math.random() * 9000)}`);
  const [newDescription, setNewDescription] = useState('An exquisite handcrafted South Indian heirloom creation with authentic pure zari pallu.');

  // Analytics Computations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.paymentStatus === 'PAID' ? o.totalAmount : 0), 0);
  const totalOrdersCount = orders.length;
  const aov = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const pendingOrdersCount = orders.filter((o) => o.status === 'CONFIRMED' || o.status === 'IN_ATELIER').length;
  const lowStockProducts = products.filter((p) => (p.stock ?? 12) <= 5);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addProduct({
      title: newTitle,
      subtitle: `${newFabric} • Handcrafted in Kanchipuram`,
      designer: newDesigner,
      category: newCategory,
      subcategory: newSubcategory,
      price: newPrice,
      originalPrice: newOrigPrice,
      fabric: newFabric,
      color: newColor,
      sizes: ['Standard 5.5m + 1m Blouse Piece', 'Ready-to-Wear Pre-Pleated'],
      sku: newSku,
      stock: newStock,
      image: products[0]?.image || sareeBanarasiKatan,
      description: newDescription,
      details: [
        `Craftsmanship: Genuine Handloom Silk Mark Certified`,
        `Fabric: ${newFabric}`,
        `Care: Dry clean in cold solvent; store in provided muslin case`,
      ],
      tag: 'New Atelier Addition',
    });

    setIsAddProductOpen(false);
    setNewTitle('');
  };

  const filteredProducts = products.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="pavun-admin-page">
      {/* Top Admin Bar */}
      <header className="pavun-admin-header">
        <div className="pavun-admin-container">
          <div className="pavun-admin-header__brand">
            <button type="button" onClick={onNavigateHome} className="pavun-admin-back-btn">
              <ChevronLeft size={16} />
              Return to Storefront
            </button>
            <span className="pavun-admin-badge">ATELIER OPERATIONS CONSOLE</span>
            <h1 className="pavun-admin-title">PAVUN Executive Dashboard</h1>
          </div>

          <div className="pavun-admin-header__meta">
            <span className="pavun-admin-env">Production Mode • Kanchipuram Central Warehouse</span>
            <span className="pavun-admin-user">Signed in: <strong>Administrator</strong></span>
          </div>
        </div>
      </header>

      <div className="pavun-admin-container">
        {/* Navigation Tabs */}
        <nav className="pavun-admin-nav">
          <button
            type="button"
            onClick={() => setActiveTab('analytics')}
            className={`pavun-admin-nav-item ${activeTab === 'analytics' ? 'pavun-admin-nav-item--active' : ''}`}
          >
            <TrendingUp size={16} />
            Analytics & Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`pavun-admin-nav-item ${activeTab === 'products' ? 'pavun-admin-nav-item--active' : ''}`}
          >
            <Package size={16} />
            Product Catalog ({products.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('inventory')}
            className={`pavun-admin-nav-item ${activeTab === 'inventory' ? 'pavun-admin-nav-item--active' : ''}`}
          >
            <Layers size={16} />
            SKU Inventory Engine
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`pavun-admin-nav-item ${activeTab === 'orders' ? 'pavun-admin-nav-item--active' : ''}`}
          >
            <ShoppingCart size={16} />
            Fulfillment & Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('coupons')}
            className={`pavun-admin-nav-item ${activeTab === 'coupons' ? 'pavun-admin-nav-item--active' : ''}`}
          >
            <DollarSign size={16} />
            Coupons & Discounts
          </button>
        </nav>

        {/* Tab 1: Analytics KPI Cards */}
        {activeTab === 'analytics' && (
          <div className="pavun-admin-analytics">
            <div className="pavun-kpi-grid">
              <div className="pavun-kpi-card">
                <span className="pavun-kpi-label">Gross Revenue</span>
                <strong className="pavun-kpi-val">₹{totalRevenue.toLocaleString('en-IN')}</strong>
                <span className="pavun-kpi-trend pavun-kpi-trend--up">
                  <ArrowUpRight size={13} /> +18.4% this month
                </span>
              </div>
              <div className="pavun-kpi-card">
                <span className="pavun-kpi-label">Total Customer Orders</span>
                <strong className="pavun-kpi-val">{totalOrdersCount}</strong>
                <span className="pavun-kpi-sub">{pendingOrdersCount} orders currently in atelier</span>
              </div>
              <div className="pavun-kpi-card">
                <span className="pavun-kpi-label">Average Order Value (AOV)</span>
                <strong className="pavun-kpi-val">₹{aov.toLocaleString('en-IN')}</strong>
                <span className="pavun-kpi-sub">High-tier luxury trousseau average</span>
              </div>
              <div className="pavun-kpi-card">
                <span className="pavun-kpi-label">Low-Stock SKU Alerts</span>
                <strong className="pavun-kpi-val pavun-kpi-val--alert">{lowStockProducts.length}</strong>
                <span className="pavun-kpi-sub">Products below reorder threshold (≤ 5 units)</span>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="pavun-admin-sec-card">
              <div className="pavun-sec-header">
                <h2>Recent Atelier Customer Transactions</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="pavun-admin-link-btn"
                >
                  View All Orders →
                </button>
              </div>

              <div className="pavun-admin-table-wrap">
                <table className="pavun-admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Total Amount</th>
                      <th>Payment Status</th>
                      <th>Atelier Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id}>
                        <td><strong>{o.orderNumber}</strong></td>
                        <td>{o.customer.fullName}</td>
                        <td>{new Date(o.createdAt).toLocaleDateString('en-IN')}</td>
                        <td>₹{o.totalAmount.toLocaleString('en-IN')}</td>
                        <td><span className="pavun-pill-paid">PAID ({o.paymentMethod.replace('RAZORPAY_', '')})</span></td>
                        <td><span className="pavun-pill-status">{o.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Products Catalog */}
        {activeTab === 'products' && (
          <div className="pavun-admin-products">
            <div className="pavun-table-actions-bar">
              <div className="pavun-search-bar">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search products by title, SKU, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <button
                type="button"
                onClick={() => setIsAddProductOpen(true)}
                className="pavun-admin-add-btn"
              >
                <Plus size={16} />
                Add New Creation
              </button>
            </div>

            {/* Add Product Modal */}
            {isAddProductOpen && (
              <div className="pavun-modal-overlay">
                <div className="pavun-modal-card">
                  <div className="pavun-modal-header">
                    <h3>Add New Luxury Handloom Creation</h3>
                    <button type="button" onClick={() => setIsAddProductOpen(false)}>✕</button>
                  </div>
                  <form onSubmit={handleCreateProduct} className="pavun-modal-form">
                    <div className="pavun-modal-row">
                      <div className="pavun-form-group">
                        <label>Creation Title *</label>
                        <input
                          type="text"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="e.g. Royal Gold Tissue Zari Saree"
                          required
                        />
                      </div>
                      <div className="pavun-form-group">
                        <label>Designer / Atelier</label>
                        <input
                          type="text"
                          value={newDesigner}
                          onChange={(e) => setNewDesigner(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="pavun-modal-row">
                      <div className="pavun-form-group">
                        <label>Category *</label>
                        <select
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value as SareeCategory)}
                        >
                          <option value="sarees">All Sarees</option>
                          <option value="banarasi">Pure Banarasi Katan</option>
                          <option value="kanjivaram">Kanjivaram Silk</option>
                          <option value="tissue">Metallic Gold Tissue</option>
                          <option value="organza">Pure Silk Organza</option>
                        </select>
                      </div>
                      <div className="pavun-form-group">
                        <label>SKU Code *</label>
                        <input
                          type="text"
                          value={newSku}
                          onChange={(e) => setNewSku(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="pavun-modal-row">
                      <div className="pavun-form-group">
                        <label>Selling Price (₹) *</label>
                        <input
                          type="number"
                          value={newPrice}
                          onChange={(e) => setNewPrice(Number(e.target.value))}
                          required
                        />
                      </div>
                      <div className="pavun-form-group">
                        <label>Original MRP (₹)</label>
                        <input
                          type="number"
                          value={newOrigPrice}
                          onChange={(e) => setNewOrigPrice(Number(e.target.value))}
                        />
                      </div>
                      <div className="pavun-form-group">
                        <label>Initial Stock Units *</label>
                        <input
                          type="number"
                          value={newStock}
                          onChange={(e) => setNewStock(Number(e.target.value))}
                          required
                        />
                      </div>
                    </div>

                    <div className="pavun-modal-row">
                      <div className="pavun-form-group">
                        <label>Fabric Composition *</label>
                        <input
                          type="text"
                          value={newFabric}
                          onChange={(e) => setNewFabric(e.target.value)}
                          required
                        />
                      </div>
                      <div className="pavun-form-group">
                        <label>Primary Color *</label>
                        <input
                          type="text"
                          value={newColor}
                          onChange={(e) => setNewColor(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="pavun-form-group">
                      <label>Editorial Description</label>
                      <textarea
                        rows={3}
                        value={newDescription}
                        onChange={(e) => setNewDescription(e.target.value)}
                      />
                    </div>

                    <div className="pavun-modal-actions">
                      <button type="button" onClick={() => setIsAddProductOpen(false)} className="pavun-btn-cancel">
                        Cancel
                      </button>
                      <button type="submit" className="pavun-btn-submit">
                        Publish to Storefront
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Products Table */}
            <div className="pavun-admin-table-wrap">
              <table className="pavun-admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock Units</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="pavun-admin-prod-cell">
                          <img src={p.image} alt={p.title} className="pavun-admin-thumb" />
                          <div>
                            <strong>{p.title}</strong>
                            <span>{p.fabric}</span>
                          </div>
                        </div>
                      </td>
                      <td><code>{p.sku}</code></td>
                      <td><span className="pavun-cat-tag">{p.category}</span></td>
                      <td>₹{p.price.toLocaleString('en-IN')}</td>
                      <td>
                        <span className={`pavun-stock-badge ${(p.stock ?? 12) <= 5 ? 'pavun-stock-badge--low' : ''}`}>
                          {p.stock ?? 12} in stock
                        </span>
                      </td>
                      <td>
                        <span className="pavun-pill-active">PUBLISHED</span>
                      </td>
                      <td>
                        <div className="pavun-actions-btns">
                          <button
                            type="button"
                            onClick={() => onNavigateProduct(p.id)}
                            title="View on Storefront"
                            className="pavun-icon-btn"
                          >
                            <ArrowUpRight size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(p.id)}
                            title="Delete Product"
                            className="pavun-icon-btn pavun-icon-btn--del"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: SKU Inventory Management */}
        {activeTab === 'inventory' && (
          <div className="pavun-admin-inventory">
            <div className="pavun-inventory-header">
              <div>
                <h2>Central Warehouse Stock Allocation</h2>
                <p>Location: Kanchipuram Master Weaving Atelier • Total SKUs Managed: {products.length}</p>
              </div>
            </div>

            <div className="pavun-admin-table-wrap">
              <table className="pavun-admin-table">
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Item Title</th>
                    <th>On-Hand Qty</th>
                    <th>Reserved (Pending Orders)</th>
                    <th>Available Stock</th>
                    <th>Adjust Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => {
                    const onHand = p.stock ?? 12;
                    const reserved = onHand > 3 ? 2 : 0;
                    const available = onHand - reserved;

                    return (
                      <tr key={p.id}>
                        <td><code>{p.sku}</code></td>
                        <td><strong>{p.title}</strong></td>
                        <td>{onHand} units</td>
                        <td>{reserved} units</td>
                        <td>
                          <strong className={available <= 3 ? 'pavun-low-stock-alert' : ''}>
                            {available} units
                          </strong>
                        </td>
                        <td>
                          <div className="pavun-stock-ctrl-group">
                            <button
                              type="button"
                              onClick={() => updateStock(p.id, Math.max(0, onHand - 1))}
                              className="pavun-btn-stock-adj"
                            >
                              -1
                            </button>
                            <span className="pavun-stock-num">{onHand}</span>
                            <button
                              type="button"
                              onClick={() => updateStock(p.id, onHand + 5)}
                              className="pavun-btn-stock-adj pavun-btn-stock-adj--plus"
                            >
                              +5
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Orders & Fulfillment */}
        {activeTab === 'orders' && (
          <div className="pavun-admin-orders">
            <h2>Order Processing & Shiprocket Tracking Updates</h2>
            <div className="pavun-admin-table-wrap">
              <table className="pavun-admin-table">
                <thead>
                  <tr>
                    <th>Order No.</th>
                    <th>Customer & Address</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Order Status</th>
                    <th>Shiprocket AWB</th>
                    <th>Change Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id}>
                      <td>
                        <strong>{o.orderNumber}</strong>
                        <span className="pavun-date-sub">{new Date(o.createdAt).toLocaleDateString('en-IN')}</span>
                      </td>
                      <td>
                        <div>
                          <strong>{o.customer.fullName}</strong>
                          <span className="pavun-addr-sub">{o.shippingAddress.city}, {o.shippingAddress.state}</span>
                        </div>
                      </td>
                      <td>{o.items.length} {o.items.length === 1 ? 'item' : 'items'}</td>
                      <td><strong>₹{o.totalAmount.toLocaleString('en-IN')}</strong></td>
                      <td><span className="pavun-pill-status">{o.status}</span></td>
                      <td>
                        <code>{o.shipping?.awb || 'Pending AWB'}</code>
                      </td>
                      <td>
                        <select
                          value={o.status}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                          className="pavun-status-select"
                        >
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="IN_ATELIER">IN_ATELIER</option>
                          <option value="DISPATCHED">DISPATCHED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 5: Coupons */}
        {activeTab === 'coupons' && (
          <div className="pavun-admin-coupons">
            <h2>Active Atelier Promotional Campaigns</h2>
            <div className="pavun-coupons-grid">
              {AVAILABLE_COUPONS.map((c) => (
                <div key={c.code} className="pavun-coupon-card">
                  <div className="pavun-coupon-header">
                    <strong>{c.code}</strong>
                    <span className="pavun-coupon-badge">
                      {c.discountType === 'PERCENTAGE' ? `${c.discountValue}% OFF` : `₹${c.discountValue} OFF`}
                    </span>
                  </div>
                  <p>{c.description}</p>
                  <div className="pavun-coupon-meta">
                    <span>Min. Order: ₹{c.minOrderValue.toLocaleString('en-IN')}</span>
                    {c.maxDiscount && <span>Max Cap: ₹{c.maxDiscount.toLocaleString('en-IN')}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboardPage;
