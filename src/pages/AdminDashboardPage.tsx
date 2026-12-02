import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useProductStore } from '../store/useProductStore';
import { useOrderStore } from '../store/useOrderStore';
import { useAuthStore } from '../store/useAuthStore';
import { AVAILABLE_COUPONS } from '../store/useCartStore';
import {
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  Layers,
  BarChart3,
  Users,
  Tag,
  Settings,
  HelpCircle,
  LogOut,
  Search,
  Mail,
  Bell,
  Plus,
  Download,
  ArrowUpRight,
  Calendar,
  Play,
  Pause,
  Square,
  Trash2,
  ExternalLink,
  Menu,
  X,
  Check,
  Copy,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import pavunOfficialLogo from '../assets/pavun_official_logo.png';
import sareeBanarasiKatan from '../assets/products/saree_banarasi_katan.jpg';
import type { OrderStatus, SareeCategory } from '../types/ecommerce';
import './AdminDashboardPage.css';

interface AdminDashboardPageProps {
  onNavigateHome: () => void;
  onNavigateProduct: (productId: string) => void;
}

type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'inventory'
  | 'analytics'
  | 'customers'
  | 'coupons'
  | 'settings'
  | 'help';

const WEEKLY_SALES = [
  { day: 'S', label: 'Sun', revenue: 64000, orders: 1, pct: 46, active: false },
  { day: 'M', label: 'Mon', revenue: 118000, orders: 2, pct: 72, active: true },
  { day: 'T', label: 'Tue', revenue: 132000, orders: 2, pct: 74, active: true, badge: '74%' },
  { day: 'W', label: 'Wed', revenue: 168000, orders: 3, pct: 92, active: true },
  { day: 'T', label: 'Thu', revenue: 94000, orders: 1, pct: 60, active: false },
  { day: 'F', label: 'Fri', revenue: 78000, orders: 1, pct: 52, active: false },
  { day: 'S', label: 'Sat', revenue: 105000, orders: 2, pct: 64, active: false },
];

const ATELIER_INQUIRIES = [
  {
    id: 'inq-1',
    client: 'Meera & Dev',
    topic: 'Bridal Banarasi Trousseau Trial',
    time: '12 mins ago',
    unread: true,
  },
  {
    id: 'inq-2',
    client: 'Suhani Kapoor',
    topic: 'Custom Blouse Sizing (Lake Como)',
    time: '1 hr ago',
    unread: true,
  },
  {
    id: 'inq-3',
    client: 'Kavya Iyer',
    topic: 'Kanjivaram Gold Zari Provenance Check',
    time: '3 hrs ago',
    unread: false,
  },
];

export function AdminDashboardPage({
  onNavigateHome,
  onNavigateProduct,
}: AdminDashboardPageProps) {
  const { products, addProduct, deleteProduct, updateStock } = useProductStore();
  const { orders, updateOrderStatus } = useOrderStore();
  const { user } = useAuthStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(2);
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('ALL');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showInquiries, setShowInquiries] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState(ATELIER_INQUIRIES);

  // Live Atelier Dispatch Timer State (starts at 01:24:08)
  const [timerSeconds, setTimerSeconds] = useState(5048);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  // Settings Toggles State
  const [settings, setSettings] = useState({
    razorpayLive: true,
    shiprocketAutoAwb: true,
    whatsappConcierge: true,
    silkMarkCert: true,
    gstInclusive: true,
  });

  // New Product Form State
  const [newTitle, setNewTitle] = useState('');
  const [newDesigner, setNewDesigner] = useState('PAVUN Atelier');
  const [newCategory, setNewCategory] = useState<SareeCategory>('kanjivaram');
  const [newSubcategory] = useState('Handloom Heritage Silk');
  const [newPrice, setNewPrice] = useState(78000);
  const [newOrigPrice, setNewOrigPrice] = useState(92000);
  const [newFabric, setNewFabric] = useState('Pure 3-Ply Mulberry Silk with Gold Zari');
  const [newColor, setNewColor] = useState('Emerald & Antique Gold');
  const [newStock, setNewStock] = useState(8);
  const [newSku, setNewSku] = useState(() => `PVN-${Math.floor(1000 + Math.random() * 9000)}`);
  const [newDescription, setNewDescription] = useState(
    'An exquisite handcrafted South Indian heirloom saree woven on traditional looms with authentic tested zari.'
  );

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Live Timer Tick
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = window.setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimerRunning]);

  // Cmd/Ctrl + F Keyboard Shortcut to focus Admin Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const formatCurrency = (amount: number) =>
    `₹${amount.toLocaleString('en-IN')}`;

  const formatTimer = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return [hrs, mins, secs].map((v) => String(v).padStart(2, '0')).join(':');
  };

  // Core E-Commerce Analytics
  const totalRevenue = orders.reduce(
    (sum, o) => sum + (o.paymentStatus === 'PAID' ? o.totalAmount : 0),
    0
  );
  const totalOrdersCount = orders.length;
  const deliveredOrdersCount = orders.filter((o) => o.status === 'DELIVERED').length;
  const activeOrdersCount = orders.filter(
    (o) => o.status === 'CONFIRMED' || o.status === 'IN_ATELIER' || o.status === 'DISPATCHED'
  ).length;
  const lowStockProducts = products.filter((p) => (p.stock ?? 12) <= 5);
  const aov = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const fulfillmentPct =
    totalOrdersCount > 0
      ? Math.round((deliveredOrdersCount / totalOrdersCount) * 100)
      : 41;

  // Derived Customer Directory from Orders + Default Patron
  const customerMap = new Map<
    string,
    { name: string; email: string; phone: string; ordersCount: number; totalSpent: number; city: string }
  >();
  orders.forEach((o) => {
    const existing = customerMap.get(o.customer.email);
    if (existing) {
      existing.ordersCount += 1;
      existing.totalSpent += o.totalAmount;
    } else {
      customerMap.set(o.customer.email, {
        name: o.customer.fullName,
        email: o.customer.email,
        phone: o.customer.phone,
        ordersCount: 1,
        totalSpent: o.totalAmount,
        city: o.shippingAddress.city,
      });
    }
  });
  const customersList = Array.from(customerMap.values());

  // Filtered Lists
  const query = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(query) ||
      p.sku.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.color.toLowerCase().includes(query)
  );

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(query) ||
      o.customer.fullName.toLowerCase().includes(query) ||
      o.items.some((i) => i.title.toLowerCase().includes(query));
    const matchesStatus =
      orderStatusFilter === 'ALL' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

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
        'Craftsmanship: Genuine Handloom Silk Mark Certified',
        `Fabric: ${newFabric}`,
        'Care: Dry clean in cold solvent; store in provided muslin case',
      ],
      tag: 'New Atelier Addition',
    });

    setIsAddProductOpen(false);
    setNewTitle('');
    setNewSku(`PVN-${Math.floor(1000 + Math.random() * 9000)}`);
    showToast(`Added "${newTitle}" to Couture Catalog`);
  };

  const handleExportCsv = () => {
    const headers = ['Order Number', 'Patron', 'Status', 'Payment', 'Total (INR)', 'Courier'];
    const rows = orders.map((o) => [
      o.orderNumber,
      `"${o.customer.fullName}"`,
      o.status,
      o.paymentStatus,
      o.totalAmount,
      `"${o.shipping?.carrier || 'Shiprocket White-Glove'}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `pavun-atelier-orders-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported Orders & Revenue CSV Report');
  };

  const handleTabSwitch = (tab: AdminTab) => {
    setActiveTab(tab);
    setIsMobileSidebarOpen(false);
  };

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCoupon(code);
    showToast(`Copied promo code ${code}`);
    window.setTimeout(() => setCopiedCoupon(null), 1800);
  };

  const getStatusBadgeClass = (status: OrderStatus) => {
    switch (status) {
      case 'DELIVERED':
        return 'pvn-status--completed';
      case 'IN_ATELIER':
        return 'pvn-status--progress';
      case 'DISPATCHED':
        return 'pvn-status--dispatched';
      case 'CANCELLED':
        return 'pvn-status--pending';
      default:
        return 'pvn-status--confirmed';
    }
  };

  const getStatusLabel = (status: OrderStatus) => {
    switch (status) {
      case 'IN_ATELIER':
        return 'In Atelier';
      case 'DELIVERED':
        return 'Delivered';
      case 'DISPATCHED':
        return 'Dispatched';
      case 'CONFIRMED':
        return 'Confirmed';
      default:
        return status;
    }
  };

  const unreadInquiriesCount = inquiries.filter((i) => i.unread).length;
  const adminName = user?.fullName || 'Nalleswaran Naganathan Pichai';
  const adminEmail = user?.email || 'nalleswaran.pichai@heritage.in';

  return (
    <div className="pvn-admin-shell">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="pvn-admin-toast"
            initial={{ opacity: 0, y: -16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -12, x: '-50%' }}
          >
            <Check size={15} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="pvn-sidebar-backdrop"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* =====================================================================
          LEFT SIDEBAR NAVIGATION (Donezo Aesthetic)
         ===================================================================== */}
      <aside className={`pvn-sidebar ${isMobileSidebarOpen ? 'pvn-sidebar--open' : ''}`}>
        <div className="pvn-sidebar__top">
          <div className="pvn-sidebar__brand" onClick={() => handleTabSwitch('dashboard')}>
            <img
              src={pavunOfficialLogo}
              alt="Pavun - un style'ku no rules"
              className="pvn-sidebar__official-logo"
            />
          </div>

          <button
            type="button"
            className="pvn-sidebar__close-mobile"
            onClick={() => setIsMobileSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="pvn-sidebar__scroll">
          <div className="pvn-sidebar__group">
            <span className="pvn-sidebar__label">MENU</span>
            <nav className="pvn-sidebar__nav">
              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'dashboard' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('dashboard')}
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </button>

              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'orders' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('orders')}
              >
                <ShoppingBag size={18} />
                <span>Orders</span>
                <span className="pvn-nav-badge">{orders.length}</span>
              </button>

              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'products' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('products')}
              >
                <Sparkles size={18} />
                <span>Couture Sarees</span>
              </button>

              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'inventory' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('inventory')}
              >
                <Layers size={18} />
                <span>SKU Inventory</span>
                {lowStockProducts.length > 0 && (
                  <span className="pvn-nav-badge pvn-nav-badge--warn">
                    {lowStockProducts.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'analytics' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('analytics')}
              >
                <BarChart3 size={18} />
                <span>Analytics</span>
              </button>

              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'customers' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('customers')}
              >
                <Users size={18} />
                <span>Patrons</span>
              </button>

              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'coupons' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('coupons')}
              >
                <Tag size={18} />
                <span>Promotions</span>
              </button>
            </nav>
          </div>

          <div className="pvn-sidebar__group">
            <span className="pvn-sidebar__label">GENERAL</span>
            <nav className="pvn-sidebar__nav">
              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'settings' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('settings')}
              >
                <Settings size={18} />
                <span>Settings</span>
              </button>

              <button
                type="button"
                className={`pvn-nav-item ${activeTab === 'help' ? 'pvn-nav-item--active' : ''}`}
                onClick={() => handleTabSwitch('help')}
              >
                <HelpCircle size={18} />
                <span>Help &amp; Docs</span>
              </button>

              <button
                type="button"
                className="pvn-nav-item pvn-nav-item--logout"
                onClick={onNavigateHome}
              >
                <LogOut size={18} />
                <span>Exit to Storefront</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Bottom Dark Emerald Promo Card (Matches Reference) */}
        <div className="pvn-sidebar__promo">
          <div className="pvn-sidebar__promo-waves" aria-hidden="true" />
          <div className="pvn-sidebar__promo-icon">
            <Sparkles size={16} />
          </div>
          <h4>PAVUN Live Storefront</h4>
          <p>Inspect luxury collections &amp; customer experience in real time.</p>
          <button
            type="button"
            className="pvn-sidebar__promo-btn"
            onClick={onNavigateHome}
          >
            Open Storefront
          </button>
        </div>
      </aside>

      {/* =====================================================================
          MAIN WORKSPACE AREA
         ===================================================================== */}
      <div className="pvn-admin-main">
        {/* Top Utility Header */}
        <header className="pvn-topbar">
          <div className="pvn-topbar__left">
            <button
              type="button"
              className="pvn-topbar__menu-btn"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>

            <div
              className="pvn-topbar__mobile-brand"
              onClick={() => handleTabSwitch('dashboard')}
            >
              <img
                src={pavunOfficialLogo}
                alt="Pavun Official Logo"
                className="pvn-topbar__mobile-logo"
              />
            </div>

            <div className="pvn-search-pill">
              <Search size={16} className="pvn-search-pill__icon" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search orders, SKUs, sarees..."
                className="pvn-search-pill__input"
              />
              {searchQuery ? (
                <button
                  type="button"
                  className="pvn-search-pill__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              ) : (
                <kbd className="pvn-search-pill__kbd">⌘ F</kbd>
              )}
            </div>
          </div>

          <div className="pvn-topbar__right">
            {/* Concierge Inquiries Popover */}
            <div className="pvn-popover-anchor">
              <button
                type="button"
                className="pvn-icon-circle-btn"
                onClick={() => {
                  setShowInquiries((v) => !v);
                  setShowNotifications(false);
                }}
                aria-label="Bridal concierge messages"
              >
                <Mail size={18} />
                {unreadInquiriesCount > 0 && <span className="pvn-dot-badge" />}
              </button>

              {showInquiries && (
                <div className="pvn-popover-card">
                  <div className="pvn-popover-header">
                    <strong>Bridal Concierge Inquiries</strong>
                    <button
                      type="button"
                      onClick={() =>
                        setInquiries((prev) => prev.map((i) => ({ ...i, unread: false })))
                      }
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="pvn-popover-list">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="pvn-popover-item">
                        <div className="pvn-popover-item__title">
                          <span>{inq.client}</span>
                          {inq.unread && <span className="pvn-unread-dot" />}
                        </div>
                        <p>{inq.topic}</p>
                        <small>{inq.time}</small>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Alerts Popover */}
            <div className="pvn-popover-anchor">
              <button
                type="button"
                className="pvn-icon-circle-btn"
                onClick={() => {
                  setShowNotifications((v) => !v);
                  setShowInquiries(false);
                }}
                aria-label="Inventory and order notifications"
              >
                <Bell size={18} />
                <span className="pvn-dot-badge" />
              </button>

              {showNotifications && (
                <div className="pvn-popover-card">
                  <div className="pvn-popover-header">
                    <strong>Atelier Alerts</strong>
                    <span>{lowStockProducts.length + 1} Active</span>
                  </div>
                  <div className="pvn-popover-list">
                    <div
                      className="pvn-popover-item pvn-popover-item--clickable"
                      onClick={() => {
                        setShowNotifications(false);
                        handleTabSwitch('orders');
                      }}
                    >
                      <div className="pvn-popover-item__title">
                        <span>Razorpay Settlement Cleared</span>
                      </div>
                      <p>{orders[0]?.orderNumber || 'PVN-2026-9901'} verified in paise ledger.</p>
                    </div>
                    {lowStockProducts.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="pvn-popover-item pvn-popover-item--clickable"
                        onClick={() => {
                          setShowNotifications(false);
                          handleTabSwitch('inventory');
                        }}
                      >
                        <div className="pvn-popover-item__title">
                          <span>Low Stock: {item.sku}</span>
                        </div>
                        <p>{item.title} has only {item.stock ?? 4} units left.</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Admin Profile Pill */}
            <div
              className="pvn-profile-pill"
              onClick={() => handleTabSwitch('settings')}
              title="Atelier Administrator Profile"
            >
              <div className="pvn-profile-pill__avatar">
                {adminName.charAt(0).toUpperCase()}
              </div>
              <div className="pvn-profile-pill__info">
                <strong>{adminName}</strong>
                <span>{adminEmail}</span>
              </div>
            </div>
          </div>
        </header>

        {/* ===================================================================
            ANIMATED TAB CONTENT OUTLET
           =================================================================== */}
        <div className="pvn-admin-content">
          <AnimatePresence mode="wait">
            {/* ===============================================================
                TAB 1: EXECUTIVE DASHBOARD (Reference Bento Grid)
               =============================================================== */}
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Page Title & Action Buttons */}
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Dashboard</h1>
                    <p className="pvn-page-subtitle">
                      Monitor couture orders, weave inventory, and atelier revenue with ease.
                    </p>
                  </div>
                  <div className="pvn-page-actions">
                    <button
                      type="button"
                      className="pvn-btn-primary"
                      onClick={() => setIsAddProductOpen(true)}
                    >
                      <Plus size={16} />
                      <span>Add Saree</span>
                    </button>
                    <button
                      type="button"
                      className="pvn-btn-outline"
                      onClick={handleExportCsv}
                    >
                      <Download size={15} />
                      <span>Export Data</span>
                    </button>
                  </div>
                </div>

                {/* ROW 1: 4 KPI BENTO CARDS */}
                <div className="pvn-kpi-grid">
                  {/* Card 1: Featured Emerald Gradient Card */}
                  <motion.div
                    className="pvn-kpi-card pvn-kpi-card--featured"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04, duration: 0.4 }}
                    onClick={() => handleTabSwitch('analytics')}
                  >
                    <div className="pvn-kpi-card__top">
                      <span>Total Revenue</span>
                      <span className="pvn-kpi-arrow pvn-kpi-arrow--light">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <div className="pvn-kpi-card__val">{formatCurrency(totalRevenue)}</div>
                    <div className="pvn-kpi-card__meta">
                      <span className="pvn-trend-badge pvn-trend-badge--light">+14%</span>
                      <span>Increased from last month</span>
                    </div>
                  </motion.div>

                  {/* Card 2: Total Orders */}
                  <motion.div
                    className="pvn-kpi-card"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08, duration: 0.4 }}
                    onClick={() => handleTabSwitch('orders')}
                  >
                    <div className="pvn-kpi-card__top">
                      <span>Total Orders</span>
                      <span className="pvn-kpi-arrow">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <div className="pvn-kpi-card__val">{totalOrdersCount}</div>
                    <div className="pvn-kpi-card__meta">
                      <span className="pvn-trend-badge">6+</span>
                      <span>Increased from last month</span>
                    </div>
                  </motion.div>

                  {/* Card 3: Active in Atelier */}
                  <motion.div
                    className="pvn-kpi-card"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12, duration: 0.4 }}
                    onClick={() => handleTabSwitch('orders')}
                  >
                    <div className="pvn-kpi-card__top">
                      <span>In Atelier &amp; Transit</span>
                      <span className="pvn-kpi-arrow">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <div className="pvn-kpi-card__val">{activeOrdersCount}</div>
                    <div className="pvn-kpi-card__meta">
                      <span className="pvn-trend-badge">Live</span>
                      <span>Handcrafting &amp; shipping</span>
                    </div>
                  </motion.div>

                  {/* Card 4: Low Stock SKUs */}
                  <motion.div
                    className="pvn-kpi-card"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16, duration: 0.4 }}
                    onClick={() => handleTabSwitch('inventory')}
                  >
                    <div className="pvn-kpi-card__top">
                      <span>Low Stock SKUs</span>
                      <span className="pvn-kpi-arrow">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <div className="pvn-kpi-card__val">{lowStockProducts.length}</div>
                    <div className="pvn-kpi-card__meta">
                      <span className="pvn-trend-badge pvn-trend-badge--warn">Alert</span>
                      <span>Needs weaver restock</span>
                    </div>
                  </motion.div>
                </div>

                {/* ROW 2: MIDDLE BENTO (Analytics Bar Chart | Reminders | Top Sarees) */}
                <div className="pvn-bento-mid">
                  {/* Sales Analytics Pill Bar Chart */}
                  <motion.div
                    className="pvn-card pvn-analytics-card"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.45 }}
                  >
                    <div className="pvn-card__header">
                      <div>
                        <h3>Order Analytics</h3>
                        <p className="pvn-card__sub">
                          {WEEKLY_SALES[selectedDayIdx].label}:{' '}
                          <strong>{formatCurrency(WEEKLY_SALES[selectedDayIdx].revenue)}</strong> (
                          {WEEKLY_SALES[selectedDayIdx].orders} orders)
                        </p>
                      </div>
                      <button
                        type="button"
                        className="pvn-pill-mini-btn"
                        onClick={() => handleTabSwitch('analytics')}
                      >
                        Full Report
                      </button>
                    </div>

                    <div className="pvn-pill-chart">
                      {WEEKLY_SALES.map((item, idx) => {
                        const isSelected = idx === selectedDayIdx;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            className="pvn-pill-col"
                            onClick={() => setSelectedDayIdx(idx)}
                            onMouseEnter={() => setSelectedDayIdx(idx)}
                          >
                            <div className="pvn-pill-track">
                              {isSelected && (
                                <span className="pvn-pill-float-tag">
                                  {item.badge || `${item.pct}%`}
                                </span>
                              )}
                              <motion.div
                                className={`pvn-pill-bar ${
                                  item.active
                                    ? idx === 3
                                      ? 'pvn-pill-bar--deep'
                                      : 'pvn-pill-bar--emerald'
                                    : 'pvn-pill-bar--striped'
                                } ${isSelected ? 'pvn-pill-bar--selected' : ''}`}
                                initial={{ height: 0 }}
                                animate={{ height: `${item.pct}%` }}
                                transition={{
                                  delay: 0.15 + idx * 0.05,
                                  duration: 0.65,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                              />
                            </div>
                            <span className={`pvn-pill-day ${isSelected ? 'pvn-pill-day--active' : ''}`}>
                              {item.day}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>

                  {/* Atelier Reminders Card */}
                  <motion.div
                    className="pvn-card pvn-reminder-card"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25, duration: 0.45 }}
                  >
                    <div className="pvn-card__header">
                      <h3>Atelier Reminders</h3>
                    </div>
                    <div className="pvn-reminder-body">
                      <h4>Bridal Trousseau Fitting — Kanchipuram Suite</h4>
                      <p className="pvn-reminder-time">Time: 02:00 PM - 04:00 PM</p>
                      <p className="pvn-reminder-note">
                        Private silk drape &amp; blouse measurement session with master karigar.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="pvn-btn-primary pvn-btn-primary--full"
                      onClick={() => {
                        showToast('Bridal Concierge Session Marked Ready');
                        handleTabSwitch('customers');
                      }}
                    >
                      <Calendar size={16} />
                      <span>Open Patron Schedule</span>
                    </button>
                  </motion.div>

                  {/* Couture Catalog Quick List */}
                  <motion.div
                    className="pvn-card pvn-catalog-card"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.45 }}
                  >
                    <div className="pvn-card__header">
                      <h3>Couture Sarees</h3>
                      <button
                        type="button"
                        className="pvn-pill-mini-btn"
                        onClick={() => setIsAddProductOpen(true)}
                      >
                        + New
                      </button>
                    </div>

                    <div className="pvn-mini-list">
                      {products.slice(0, 5).map((p) => (
                        <div
                          key={p.id}
                          className="pvn-mini-item"
                          onClick={() => onNavigateProduct(p.id)}
                        >
                          <img src={p.image} alt={p.title} className="pvn-mini-thumb" />
                          <div className="pvn-mini-meta">
                            <strong>{p.title}</strong>
                            <span>
                              {p.sku} • {formatCurrency(p.price)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* ROW 3: BOTTOM BENTO (Recent Orders | Fulfillment Gauge | Dispatch Tracker) */}
                <div className="pvn-bento-bot">
                  {/* Recent Orders & Fulfillment */}
                  <motion.div
                    className="pvn-card pvn-orders-preview-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.34, duration: 0.45 }}
                  >
                    <div className="pvn-card__header">
                      <h3>Recent Orders</h3>
                      <button
                        type="button"
                        className="pvn-pill-mini-btn"
                        onClick={() => handleTabSwitch('orders')}
                      >
                        Manage All
                      </button>
                    </div>

                    <div className="pvn-collab-list">
                      {orders.slice(0, 4).map((o) => (
                        <div key={o.id} className="pvn-collab-row">
                          <div className="pvn-collab-avatar">
                            {o.customer.fullName.charAt(0).toUpperCase()}
                          </div>
                          <div className="pvn-collab-info">
                            <strong>{o.customer.fullName}</strong>
                            <span>
                              {o.orderNumber} • {o.items[0]?.title || 'Couture Saree'}
                            </span>
                          </div>
                          <span className={`pvn-status-pill ${getStatusBadgeClass(o.status)}`}>
                            {getStatusLabel(o.status)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Order Fulfillment Semi-Circle Gauge */}
                  <motion.div
                    className="pvn-card pvn-gauge-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38, duration: 0.45 }}
                  >
                    <div className="pvn-card__header">
                      <h3>Order Fulfillment</h3>
                    </div>

                    <div className="pvn-gauge-wrap">
                      <svg viewBox="0 0 220 125" className="pvn-gauge-svg">
                        <defs>
                          <pattern
                            id="pvnStripePattern"
                            width="8"
                            height="8"
                            patternTransform="rotate(45 0 0)"
                            patternUnits="userSpaceOnUse"
                          >
                            <line
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="8"
                              stroke="#CFD6D2"
                              strokeWidth="3.5"
                            />
                          </pattern>
                        </defs>
                        {/* Background Striped Arc */}
                        <path
                          d="M 22 108 A 88 88 0 0 1 198 108"
                          fill="none"
                          stroke="url(#pvnStripePattern)"
                          strokeWidth="22"
                          strokeLinecap="round"
                        />
                        {/* Active Emerald Progress Arc */}
                        <motion.path
                          d="M 22 108 A 88 88 0 0 1 198 108"
                          fill="none"
                          stroke="#0B4D3B"
                          strokeWidth="22"
                          strokeLinecap="round"
                          strokeDasharray="276.46"
                          initial={{ strokeDashoffset: 276.46 }}
                          animate={{
                            strokeDashoffset:
                              276.46 - (276.46 * Math.max(fulfillmentPct, 41)) / 100,
                          }}
                          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </svg>
                      <div className="pvn-gauge-center">
                        <strong>{Math.max(fulfillmentPct, 41)}%</strong>
                        <span>Orders Fulfilled</span>
                      </div>
                    </div>

                    <div className="pvn-gauge-legend">
                      <div className="pvn-legend-item">
                        <span className="pvn-dot pvn-dot--emerald" />
                        <span>Delivered</span>
                      </div>
                      <div className="pvn-legend-item">
                        <span className="pvn-dot pvn-dot--forest" />
                        <span>In Atelier</span>
                      </div>
                      <div className="pvn-legend-item">
                        <span className="pvn-dot pvn-dot--striped" />
                        <span>Pending</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Live Atelier Shift / Dispatch Tracker (Matches Reference Time Tracker) */}
                  <motion.div
                    className="pvn-tracker-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42, duration: 0.45 }}
                  >
                    <div className="pvn-tracker-waves" aria-hidden="true" />
                    <span className="pvn-tracker-label">Atelier Dispatch Shift</span>
                    <div className="pvn-tracker-clock">{formatTimer(timerSeconds)}</div>
                    <div className="pvn-tracker-controls">
                      <button
                        type="button"
                        className="pvn-tracker-btn pvn-tracker-btn--pause"
                        onClick={() => setIsTimerRunning((r) => !r)}
                        aria-label={isTimerRunning ? 'Pause shift timer' : 'Resume shift timer'}
                      >
                        {isTimerRunning ? <Pause size={18} /> : <Play size={18} />}
                      </button>
                      <button
                        type="button"
                        className="pvn-tracker-btn pvn-tracker-btn--stop"
                        onClick={() => {
                          setIsTimerRunning(false);
                          setTimerSeconds(0);
                          showToast('Dispatch Shift Timer Reset');
                        }}
                        aria-label="Reset shift timer"
                      >
                        <Square size={16} fill="currentColor" />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* ===============================================================
                TAB 2: ORDERS & SHIPROCKET FULFILLMENT
               =============================================================== */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Order Fulfillment</h1>
                    <p className="pvn-page-subtitle">
                      Update atelier handcrafting stages, Razorpay statuses, and Shiprocket AWB dispatches.
                    </p>
                  </div>
                  <div className="pvn-page-actions">
                    <button type="button" className="pvn-btn-outline" onClick={handleExportCsv}>
                      <Download size={15} />
                      <span>Export Orders CSV</span>
                    </button>
                  </div>
                </div>

                <div className="pvn-filter-pills">
                  {['ALL', 'CONFIRMED', 'IN_ATELIER', 'DISPATCHED', 'DELIVERED'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`pvn-filter-pill ${
                        orderStatusFilter === st ? 'pvn-filter-pill--active' : ''
                      }`}
                      onClick={() => setOrderStatusFilter(st)}
                    >
                      {st === 'ALL' ? 'All Orders' : st.replace('_', ' ')}
                    </button>
                  ))}
                </div>

                <div className="pvn-card pvn-table-card">
                  <div className="pvn-table-scroll">
                    <table className="pvn-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Patron</th>
                          <th>Couture Piece</th>
                          <th>Total</th>
                          <th>Payment</th>
                          <th>Courier / AWB</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredOrders.map((o) => (
                          <tr key={o.id}>
                            <td className="pvn-td-bold">{o.orderNumber}</td>
                            <td>
                              <div className="pvn-td-stack">
                                <strong>{o.customer.fullName}</strong>
                                <span>{o.customer.email}</span>
                              </div>
                            </td>
                            <td>{o.items[0]?.title || 'Couture Creation'}</td>
                            <td className="pvn-td-bold">{formatCurrency(o.totalAmount)}</td>
                            <td>
                              <span className="pvn-status-pill pvn-status--completed">
                                {o.paymentStatus}
                              </span>
                            </td>
                            <td>
                              <div className="pvn-td-stack">
                                <strong>{o.shipping?.carrier || 'Shiprocket White-Glove'}</strong>
                                <span className="pvn-mono">{o.shipping?.awb || 'Pending AWB'}</span>
                              </div>
                            </td>
                            <td>
                              <select
                                value={o.status}
                                onChange={(e) => {
                                  const nextStatus = e.target.value as OrderStatus;
                                  updateOrderStatus(o.id, nextStatus);
                                  showToast(`${o.orderNumber} marked as ${nextStatus}`);
                                }}
                                className="pvn-select"
                              >
                                <option value="CONFIRMED">Confirmed</option>
                                <option value="IN_ATELIER">In Atelier</option>
                                <option value="DISPATCHED">Dispatched</option>
                                <option value="DELIVERED">Delivered</option>
                                <option value="CANCELLED">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ===============================================================
                TAB 3: COUTURE SAREE CATALOG CRUD
               =============================================================== */}
            {activeTab === 'products' && (
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Couture Saree Catalog</h1>
                    <p className="pvn-page-subtitle">
                      Manage handloom weaves, pricing, category tags, and storefront previews.
                    </p>
                  </div>
                  <div className="pvn-page-actions">
                    <button
                      type="button"
                      className="pvn-btn-primary"
                      onClick={() => setIsAddProductOpen(true)}
                    >
                      <Plus size={16} />
                      <span>Add New Saree</span>
                    </button>
                  </div>
                </div>

                <div className="pvn-card pvn-table-card">
                  <div className="pvn-table-scroll">
                    <table className="pvn-table">
                      <thead>
                        <tr>
                          <th>Saree</th>
                          <th>SKU</th>
                          <th>Category</th>
                          <th>Colorway</th>
                          <th>Price</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((p) => (
                          <tr key={p.id}>
                            <td>
                              <div className="pvn-prod-cell">
                                <img src={p.image} alt={p.title} className="pvn-prod-thumb" />
                                <div className="pvn-td-stack">
                                  <strong>{p.title}</strong>
                                  <span>{p.designer}</span>
                                </div>
                              </div>
                            </td>
                            <td className="pvn-mono">{p.sku}</td>
                            <td>
                              <span className="pvn-cat-chip">{p.category}</span>
                            </td>
                            <td>{p.color}</td>
                            <td className="pvn-td-bold">{formatCurrency(p.price)}</td>
                            <td>
                              <div className="pvn-action-pair">
                                <button
                                  type="button"
                                  className="pvn-icon-action"
                                  onClick={() => onNavigateProduct(p.id)}
                                  title="View on Storefront"
                                >
                                  <ExternalLink size={15} />
                                </button>
                                <button
                                  type="button"
                                  className="pvn-icon-action pvn-icon-action--danger"
                                  onClick={() => {
                                    deleteProduct(p.id);
                                    showToast(`Removed ${p.sku} from catalog`);
                                  }}
                                  title="Delete product"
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
              </motion.div>
            )}

            {/* ===============================================================
                TAB 4: SKU INVENTORY ENGINE
               =============================================================== */}
            {activeTab === 'inventory' && (
              <motion.div
                key="inventory"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">SKU Inventory Engine</h1>
                    <p className="pvn-page-subtitle">
                      Kanchipuram &amp; Varanasi Vault Stock • Real-time reservation &amp; restock control.
                    </p>
                  </div>
                </div>

                <div className="pvn-card pvn-table-card">
                  <div className="pvn-table-scroll">
                    <table className="pvn-table">
                      <thead>
                        <tr>
                          <th>SKU Code</th>
                          <th>Saree Creation</th>
                          <th>On Hand</th>
                          <th>Reserved</th>
                          <th>Available</th>
                          <th>Status</th>
                          <th>Adjust</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredProducts.map((p) => {
                          const onHand = p.stock ?? 10;
                          const reserved = 1;
                          const available = Math.max(0, onHand - reserved);
                          return (
                            <tr key={p.id}>
                              <td className="pvn-mono">{p.sku}</td>
                              <td className="pvn-td-bold">{p.title}</td>
                              <td>{onHand}</td>
                              <td>{reserved}</td>
                              <td className="pvn-td-bold">{available}</td>
                              <td>
                                {available <= 3 ? (
                                  <span className="pvn-status-pill pvn-status--pending">
                                    Low Stock
                                  </span>
                                ) : (
                                  <span className="pvn-status-pill pvn-status--completed">
                                    Healthy
                                  </span>
                                )}
                              </td>
                              <td>
                                <div className="pvn-qty-stepper">
                                  <button
                                    type="button"
                                    onClick={() => updateStock(p.id, Math.max(0, onHand - 1))}
                                  >
                                    -
                                  </button>
                                  <span>{onHand}</span>
                                  <button
                                    type="button"
                                    onClick={() => updateStock(p.id, onHand + 1)}
                                  >
                                    +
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
              </motion.div>
            )}

            {/* ===============================================================
                TAB 5: REVENUE & CATEGORY ANALYTICS
               =============================================================== */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Revenue &amp; Weave Analytics</h1>
                    <p className="pvn-page-subtitle">
                      Real-time Razorpay settlements, average order value, and weave demand breakdown.
                    </p>
                  </div>
                  <button type="button" className="pvn-btn-outline" onClick={handleExportCsv}>
                    <Download size={15} />
                    <span>Export Analytics</span>
                  </button>
                </div>

                <div className="pvn-analytics-detail-grid">
                  <div className="pvn-card">
                    <div className="pvn-card__header">
                      <h3>Category Revenue Share</h3>
                    </div>
                    <div className="pvn-progress-stack">
                      {[
                        { name: 'Kanjivaram Temple Silks', share: 42, amount: '₹4,82,000' },
                        { name: 'Banarasi Pure Katan', share: 28, amount: '₹3,15,000' },
                        { name: 'Metallic Tissue & Zari', share: 20, amount: '₹2,34,000' },
                        { name: 'Organza & Chanderi', share: 10, amount: '₹1,12,000' },
                      ].map((cat) => (
                        <div key={cat.name} className="pvn-progress-row">
                          <div className="pvn-progress-row__top">
                            <strong>{cat.name}</strong>
                            <span>
                              {cat.amount} ({cat.share}%)
                            </span>
                          </div>
                          <div className="pvn-progress-track">
                            <motion.div
                              className="pvn-progress-fill"
                              initial={{ width: 0 }}
                              animate={{ width: `${cat.share}%` }}
                              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pvn-card">
                    <div className="pvn-card__header">
                      <h3>Key Financial Ratios</h3>
                    </div>
                    <div className="pvn-metrics-list">
                      <div className="pvn-metric-item">
                        <span>Gross Settled Revenue</span>
                        <strong>{formatCurrency(totalRevenue)}</strong>
                      </div>
                      <div className="pvn-metric-item">
                        <span>Average Order Value (AOV)</span>
                        <strong>{formatCurrency(aov)}</strong>
                      </div>
                      <div className="pvn-metric-item">
                        <span>Conversion Rate (Editorial PDP)</span>
                        <strong>4.8%</strong>
                      </div>
                      <div className="pvn-metric-item">
                        <span>Courier On-Time SLA</span>
                        <strong>98.6%</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ===============================================================
                TAB 6: PATRONS / CUSTOMERS DIRECTORY
               =============================================================== */}
            {activeTab === 'customers' && (
              <motion.div
                key="customers"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Haute Couture Patrons</h1>
                    <p className="pvn-page-subtitle">
                      VIP clientele directory, bridal fittings, and lifetime purchase records.
                    </p>
                  </div>
                </div>

                <div className="pvn-card pvn-table-card">
                  <div className="pvn-table-scroll">
                    <table className="pvn-table">
                      <thead>
                        <tr>
                          <th>Patron Name</th>
                          <th>Contact</th>
                          <th>City</th>
                          <th>Orders</th>
                          <th>Lifetime Value</th>
                          <th>Tier</th>
                        </tr>
                      </thead>
                      <tbody>
                        {customersList.map((c) => (
                          <tr key={c.email}>
                            <td>
                              <div className="pvn-prod-cell">
                                <div className="pvn-collab-avatar">
                                  {c.name.charAt(0).toUpperCase()}
                                </div>
                                <strong>{c.name}</strong>
                              </div>
                            </td>
                            <td>
                              <div className="pvn-td-stack">
                                <span>{c.email}</span>
                                <span>{c.phone}</span>
                              </div>
                            </td>
                            <td>{c.city}</td>
                            <td>{c.ordersCount}</td>
                            <td className="pvn-td-bold">{formatCurrency(c.totalSpent)}</td>
                            <td>
                              <span className="pvn-status-pill pvn-status--completed">
                                Royal Patron
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ===============================================================
                TAB 7: PROMO CAMPAIGNS & COUPONS
               =============================================================== */}
            {activeTab === 'coupons' && (
              <motion.div
                key="coupons"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Promotions &amp; Privileges</h1>
                    <p className="pvn-page-subtitle">
                      Active couture discount codes validated in checkout &amp; bag engines.
                    </p>
                  </div>
                </div>

                <div className="pvn-coupons-grid">
                  {AVAILABLE_COUPONS.map((c) => (
                    <div key={c.code} className="pvn-card pvn-coupon-box">
                      <div className="pvn-coupon-box__top">
                        <span className="pvn-coupon-code">{c.code}</span>
                        <button
                          type="button"
                          className="pvn-pill-mini-btn"
                          onClick={() => handleCopyCoupon(c.code)}
                        >
                          {copiedCoupon === c.code ? <Check size={13} /> : <Copy size={13} />}
                          <span>{copiedCoupon === c.code ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <p className="pvn-coupon-desc">{c.description}</p>
                      <div className="pvn-coupon-meta">
                        <span>Min Order: {formatCurrency(c.minOrderValue)}</span>
                        <span>Expires: {c.expiresAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ===============================================================
                TAB 8: PLATFORM SETTINGS
               =============================================================== */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Atelier System Settings</h1>
                    <p className="pvn-page-subtitle">
                      Configure Razorpay payments, Shiprocket logistics, and provenance compliance.
                    </p>
                  </div>
                </div>

                <div className="pvn-card pvn-settings-card">
                  {[
                    {
                      key: 'razorpayLive' as const,
                      title: 'Razorpay Paise Verification',
                      desc: 'Enforce HMAC-SHA256 signature verification and integer paise precision.',
                      icon: <ShieldCheck size={18} />,
                    },
                    {
                      key: 'shiprocketAutoAwb' as const,
                      title: 'Shiprocket Auto-AWB Generation',
                      desc: 'Automatically manifest white-glove insured shipments upon order confirmation.',
                      icon: <Truck size={18} />,
                    },
                    {
                      key: 'whatsappConcierge' as const,
                      title: 'WhatsApp Stylist Concierge',
                      desc: 'Route direct bridal fitting inquiries to Kanchipuram senior stylists.',
                      icon: <Mail size={18} />,
                    },
                    {
                      key: 'silkMarkCert' as const,
                      title: 'Silk Mark Provenance Seal',
                      desc: 'Attach digital GI Tag & Silk Mark India certificates to every order invoice.',
                      icon: <Sparkles size={18} />,
                    },
                  ].map((item) => (
                    <div key={item.key} className="pvn-setting-row">
                      <div className="pvn-setting-info">
                        <div className="pvn-setting-icon">{item.icon}</div>
                        <div>
                          <strong>{item.title}</strong>
                          <p>{item.desc}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`pvn-switch ${settings[item.key] ? 'pvn-switch--on' : ''}`}
                        onClick={() => {
                          setSettings((prev) => ({
                            ...prev,
                            [item.key]: !prev[item.key],
                          }));
                          showToast(`${item.title} updated`);
                        }}
                        aria-pressed={settings[item.key]}
                      >
                        <span className="pvn-switch__thumb" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ===============================================================
                TAB 9: HELP & DOCS
               =============================================================== */}
            {activeTab === 'help' && (
              <motion.div
                key="help"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
              >
                <div className="pvn-page-header">
                  <div>
                    <h1 className="pvn-page-title">Atelier Operations Guide</h1>
                    <p className="pvn-page-subtitle">
                      Quick reference for managing orders, handloom stock, and storefront publishing.
                    </p>
                  </div>
                </div>

                <div className="pvn-coupons-grid">
                  <div className="pvn-card">
                    <h3>Keyboard Shortcuts</h3>
                    <p className="pvn-help-p">
                      Press <kbd>⌘ F</kbd> or <kbd>Ctrl + F</kbd> anywhere inside the dashboard to jump directly to global search across orders, SKUs, and sarees.
                    </p>
                  </div>
                  <div className="pvn-card">
                    <h3>Order Fulfillment Flow</h3>
                    <p className="pvn-help-p">
                      Advance orders cleanly from <strong>Confirmed</strong> → <strong>In Atelier</strong> → <strong>Dispatched</strong> → <strong>Delivered</strong> inside the Orders tab.
                    </p>
                  </div>
                  <div className="pvn-card">
                    <h3>Exporting Audit Reports</h3>
                    <p className="pvn-help-p">
                      Use <strong>Export Data</strong> in the Dashboard header to download a clean CSV ledger of all verified Razorpay orders and Shiprocket couriers.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* =====================================================================
          ADD NEW COUTURE SAREE MODAL
         ===================================================================== */}
      <AnimatePresence>
        {isAddProductOpen && (
          <motion.div
            className="pvn-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAddProductOpen(false)}
          >
            <motion.div
              className="pvn-modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pvn-modal-header">
                <div>
                  <h2>Add Couture Saree</h2>
                  <p>Publish directly to the live PAVUN storefront catalog.</p>
                </div>
                <button
                  type="button"
                  className="pvn-icon-circle-btn"
                  onClick={() => setIsAddProductOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateProduct} className="pvn-modal-form">
                <div className="pvn-form-grid">
                  <div className="pvn-field pvn-field--full">
                    <label>Saree Title *</label>
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Kanchipuram Coral Zari Bridal Silk Saree"
                    />
                  </div>
                  <div className="pvn-field">
                    <label>Atelier / Designer</label>
                    <input
                      type="text"
                      value={newDesigner}
                      onChange={(e) => setNewDesigner(e.target.value)}
                    />
                  </div>
                  <div className="pvn-field">
                    <label>Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as SareeCategory)}
                    >
                      <option value="kanjivaram">Kanjivaram Temple Silk</option>
                      <option value="banarasi">Banarasi Katan Silk</option>
                      <option value="tissue">Pure Gold Tissue</option>
                      <option value="organza">Organza &amp; Chanderi</option>
                      <option value="sarees">Heritage Sarees</option>
                    </select>
                  </div>
                  <div className="pvn-field">
                    <label>Selling Price (₹)</label>
                    <input
                      type="number"
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                    />
                  </div>
                  <div className="pvn-field">
                    <label>Original MRP (₹)</label>
                    <input
                      type="number"
                      value={newOrigPrice}
                      onChange={(e) => setNewOrigPrice(Number(e.target.value))}
                    />
                  </div>
                  <div className="pvn-field">
                    <label>Colorway</label>
                    <input
                      type="text"
                      value={newColor}
                      onChange={(e) => setNewColor(e.target.value)}
                    />
                  </div>
                  <div className="pvn-field">
                    <label>Initial Stock &amp; SKU</label>
                    <div className="pvn-dual-input">
                      <input
                        type="number"
                        value={newStock}
                        onChange={(e) => setNewStock(Number(e.target.value))}
                      />
                      <input
                        type="text"
                        value={newSku}
                        onChange={(e) => setNewSku(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="pvn-field pvn-field--full">
                    <label>Fabric &amp; Craft Description</label>
                    <input
                      type="text"
                      value={newFabric}
                      onChange={(e) => setNewFabric(e.target.value)}
                    />
                  </div>
                  <div className="pvn-field pvn-field--full">
                    <label>Editorial Description</label>
                    <textarea
                      rows={3}
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                    />
                  </div>
                </div>

                <div className="pvn-modal-footer">
                  <button
                    type="button"
                    className="pvn-btn-outline"
                    onClick={() => setIsAddProductOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="pvn-btn-primary">
                    <Plus size={16} />
                    <span>Publish to Storefront</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminDashboardPage;
