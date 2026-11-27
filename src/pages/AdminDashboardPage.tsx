import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Boxes,
  Check,
  Edit3,
  FolderTree,
  IndianRupee,
  Package,
  Plus,
  Search,
  ShoppingCart,
  Tag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/seedData';
import { CategorySlug, OrderStatus, Product } from '../types/store';
import { SafeImage } from '../components/BotanicalAccent';

type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'orders'
  | 'customers'
  | 'inventory'
  | 'coupons';

const AVAILABLE_IMAGES = [
  { label: 'Women – Peach Linen Shirt', url: '/src/assets/images/prod_women_linen_shirt_peach_1795766070616.jpg' },
  { label: 'Women – White Cotton Top', url: '/src/assets/images/prod_women_cotton_top_white_1795766070201.jpg' },
  { label: 'Women – Sage Oversized Shirt', url: '/src/assets/images/prod_women_oversized_shirt_sage_1795766070479.jpg' },
  { label: 'Women – Terracotta Midi Dress', url: '/src/assets/images/prod_women_midi_dress_terracotta_1795766071865.jpg' },
  { label: 'Men – Slate Casual Shirt', url: '/src/assets/images/prod_men_casual_shirt_slate_1795766072576.jpg' },
  { label: 'Men – Peach Hoodie', url: '/src/assets/images/prod_men_hoodie_peach_1795766183802.jpg' },
  { label: 'Accessories – Tan Handbag', url: '/src/assets/images/prod_acc_leather_handbag_tan_1795766105746.jpg' },
  { label: 'Footwear – White Sneakers', url: '/src/assets/images/prod_foot_classic_sneakers_white_1795766184455.jpg' },
];

export function AdminDashboardPage() {
  const {
    products,
    categories,
    orders,
    customers,
    coupons,
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    updateOrderStatus,
    addCategory,
    deleteCategory,
    addCoupon,
    toggleCouponActive,
    deleteCoupon,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [productSearch, setProductSearch] = useState('');

  // Product Add/Edit Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<CategorySlug>('Women');
  const [formSubcategory, setFormSubcategory] = useState('Linen Shirts');
  const [formPrice, setFormPrice] = useState('1499');
  const [formOrigPrice, setFormOrigPrice] = useState('1899');
  const [formStock, setFormStock] = useState('25');
  const [formImage, setFormImage] = useState(AVAILABLE_IMAGES[0].url);
  const [formDesc, setFormDesc] = useState('');
  const [formIsNew, setFormIsNew] = useState(true);
  const [formIsBestseller, setFormIsBestseller] = useState(false);

  // Category Form
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  // Coupon Form
  const [couponCode, setCouponCode] = useState('');
  const [couponType, setCouponType] = useState<'percentage' | 'flat'>('percentage');
  const [couponValue, setCouponValue] = useState('15');
  const [couponMin, setCouponMin] = useState('1499');

  // Revenue computed strictly from actual non-cancelled orders
  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 20),
    [products]
  );

  // Category Revenue Chart computed from actual order items
  const categoryRevenue = useMemo(() => {
    const map: Record<CategorySlug, number> = {
      Women: 0,
      Men: 0,
      Accessories: 0,
      Footwear: 0,
    };
    orders
      .filter((o) => o.status !== 'Cancelled')
      .forEach((order) => {
        order.items.forEach((item) => {
          const prod = products.find((p) => p.id === item.productId);
          const cat: CategorySlug = prod ? prod.category : 'Women';
          map[cat] = (map[cat] || 0) + item.price * item.quantity;
        });
      });
    const maxVal = Math.max(1, ...Object.values(map));
    return (Object.keys(map) as CategorySlug[]).map((cat) => ({
      category: cat,
      revenue: map[cat],
      pct: Math.round((map[cat] / maxVal) * 100),
    }));
  }, [orders, products]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('Women');
    setFormSubcategory('Linen Shirts');
    setFormPrice('1499');
    setFormOrigPrice('1899');
    setFormStock('25');
    setFormImage(AVAILABLE_IMAGES[0].url);
    setFormDesc('Breathable everyday piece crafted from natural textiles.');
    setFormIsNew(true);
    setFormIsBestseller(false);
    setModalOpen(true);
  };

  const openEditModal = (prod: Product) => {
    setEditingProduct(prod);
    setFormName(prod.name);
    setFormCategory(prod.category);
    setFormSubcategory(prod.subcategory);
    setFormPrice(String(prod.price));
    setFormOrigPrice(String(prod.originalPrice));
    setFormStock(String(prod.stock));
    setFormImage(prod.image);
    setFormDesc(prod.description);
    setFormIsNew(Boolean(prod.isNewArrival));
    setFormIsBestseller(Boolean(prod.isBestseller));
    setModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(formPrice);
    const origNum = Number(formOrigPrice);
    const stockNum = Number(formStock);

    if (!formName.trim() || isNaN(priceNum) || priceNum <= 0) {
      showToast('Invalid product', 'Please enter a product name and valid price.', 'error');
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: formName.trim(),
        category: formCategory,
        subcategory: formSubcategory.trim() || 'Essentials',
        price: priceNum,
        originalPrice: isNaN(origNum) || origNum < priceNum ? priceNum : origNum,
        stock: isNaN(stockNum) ? 0 : Math.max(0, stockNum),
        image: formImage,
        description: formDesc.trim(),
        isNewArrival: formIsNew,
        isBestseller: formIsBestseller,
      });
    } else {
      addProduct({
        name: formName.trim(),
        category: formCategory,
        subcategory: formSubcategory.trim() || 'Essentials',
        collection: 'The Autumn Collection',
        price: priceNum,
        originalPrice: isNaN(origNum) || origNum < priceNum ? priceNum : origNum,
        description: formDesc.trim() || 'Thoughtfully crafted everyday Veloura piece.',
        image: formImage,
        colors: [
          { name: 'Peach', hex: '#F49A78' },
          { name: 'Ivory', hex: '#F6F2EA' },
        ],
        sizes: formCategory === 'Accessories' ? ['One Size'] : formCategory === 'Footwear' ? ['UK 7', 'UK 8', 'UK 9'] : ['S', 'M', 'L', 'XL'],
        stock: isNaN(stockNum) ? 15 : Math.max(0, stockNum),
        rating: 4.8,
        reviewCount: 0,
        isNewArrival: formIsNew,
        isBestseller: formIsBestseller,
        specifications: [
          { label: 'Fabric / Material', value: 'Natural Premium Blend' },
          { label: 'Origin', value: 'Coimbatore Studio' },
        ],
      });
    }
    setModalOpen(false);
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    addCategory({
      name: newCatName.trim() as CategorySlug,
      description: newCatDesc.trim() || 'Curated Veloura category.',
      image: AVAILABLE_IMAGES[0].url,
      featured: false,
    });
    setNewCatName('');
    setNewCatDesc('');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addCoupon({
      code: couponCode,
      type: couponType,
      value: Number(couponValue) || 10,
      minOrder: Number(couponMin) || 0,
      description:
        couponType === 'percentage'
          ? `${couponValue}% OFF on orders above ₹${couponMin}`
          : `Flat ₹${couponValue} OFF on orders above ₹${couponMin}`,
      active: true,
    });
    if (res.ok) {
      setCouponCode('');
    } else {
      showToast('Coupon error', res.message, 'error');
    }
  };

  const TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'coupons', label: 'Coupons', icon: Tag },
  ];

  return (
    <div className="min-h-[80vh] bg-[#F4F3F1]/45 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8E4E0] pb-5">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C9623D] hover:underline mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Storefront</span>
            </Link>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#292725]">
              Veloura Admin Dashboard
            </h1>
            <p className="mt-1 text-xs text-[#6E6A67]">
              Merchant Management Console · Changes persist live across storefront pages
            </p>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-lg bg-[#F49A78] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#EA8762] self-start sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#292725] text-[#FFFCF9]'
                    : 'bg-[#FFFCF9] border border-[#E8E4E0] text-[#5C5855] hover:bg-[#FCE1D5]/60 hover:text-[#292725]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 tabular-nums">
              <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-5">
                <div className="flex items-center justify-between text-xs font-medium text-[#6E6A67]">
                  <span>Total Revenue</span>
                  <IndianRupee className="h-4 w-4 text-[#F49A78]" />
                </div>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#292725]">
                  {formatINR(totalRevenue)}
                </p>
                <p className="mt-1 text-xs text-[#6E6A67]">
                  Computed from {orders.filter((o) => o.status !== 'Cancelled').length} active orders
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-5">
                <div className="flex items-center justify-between text-xs font-medium text-[#6E6A67]">
                  <span>Total Orders</span>
                  <ShoppingCart className="h-4 w-4 text-[#F49A78]" />
                </div>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#292725]">
                  {orders.length}
                </p>
                <p className="mt-1 text-xs text-[#6E6A67]">
                  {orders.filter((o) => o.status === 'Processing').length} pending fulfillment
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-5">
                <div className="flex items-center justify-between text-xs font-medium text-[#6E6A67]">
                  <span>Catalogue Products</span>
                  <Package className="h-4 w-4 text-[#F49A78]" />
                </div>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#292725]">
                  {products.length}
                </p>
                <p className="mt-1 text-xs text-[#6E6A67]">Across 4 core categories</p>
              </div>

              <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-5">
                <div className="flex items-center justify-between text-xs font-medium text-[#6E6A67]">
                  <span>Low Stock Items (≤ 20)</span>
                  <AlertTriangle className="h-4 w-4 text-[#C9623D]" />
                </div>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#292725]">
                  {lowStockProducts.length}
                </p>
                <p className="mt-1 text-xs text-[#6E6A67]">
                  {coupons.filter((c) => c.active).length} active promo codes
                </p>
              </div>
            </div>

            {/* Sales Chart & Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6">
                <h2 className="font-serif text-xl font-semibold text-[#292725]">
                  Revenue by Category
                </h2>
                <p className="mt-0.5 text-xs text-[#6E6A67] mb-6">
                  Updates dynamically as orders are placed or cancelled.
                </p>

                <div className="space-y-4">
                  {categoryRevenue.map((row) => (
                    <div key={row.category} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#292725]">{row.category}</span>
                        <span className="font-semibold text-[#292725] tabular-nums">
                          {formatINR(row.revenue)}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#F4F3F1]">
                        <div
                          className="h-full rounded-full bg-[#F49A78] transition-all duration-500"
                          style={{ width: `${Math.max(4, row.pct)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif text-xl font-semibold text-[#292725]">Recent Orders</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-semibold text-[#C9623D] hover:underline"
                  >
                    Manage All →
                  </button>
                </div>
                <div className="divide-y divide-[#E8E4E0]">
                  {orders.slice(0, 4).map((o) => (
                    <div key={o.id} className="flex items-center justify-between py-3 text-xs">
                      <div>
                        <p className="font-mono font-semibold text-[#292725]">#{o.id}</p>
                        <p className="text-[#6E6A67]">
                          {o.customerName} · {o.items.length} item(s)
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#292725] tabular-nums">{formatINR(o.total)}</p>
                        <p className="text-[11px] text-[#6E6A67]">{o.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {activeTab === 'products' && (
          <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative max-w-sm flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#85817E]" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search products by name or category..."
                  className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] py-2 pl-9 pr-3 text-sm"
                />
              </div>
              <span className="text-xs font-medium text-[#6E6A67] tabular-nums">
                Showing {filteredProducts.length} of {products.length} products
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E8E4E0] text-[#6E6A67] text-xs uppercase tracking-wider">
                    <th className="py-3 pr-4">Product</th>
                    <th className="py-3 pr-4">Category</th>
                    <th className="py-3 pr-4">Price</th>
                    <th className="py-3 pr-4">Stock</th>
                    <th className="py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4E0] tabular-nums">
                  {filteredProducts.map((prod) => (
                    <tr key={prod.id} className="hover:bg-[#F4F3F1]/50">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <SafeImage
                            src={prod.image}
                            alt={prod.name}
                            className="h-12 w-10 rounded-lg object-cover object-top bg-[#F4F3F1] shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-[#292725]">{prod.name}</p>
                            <p className="text-xs text-[#6E6A67]">{prod.subcategory}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-[#5C5855]">{prod.category}</td>
                      <td className="py-3 pr-4 font-semibold text-[#292725]">
                        {formatINR(prod.price)}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`font-semibold ${
                            prod.stock <= 15 ? 'text-[#C9623D]' : 'text-[#292725]'
                          }`}
                        >
                          {prod.stock} units
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(prod)}
                            aria-label={`Edit ${prod.name}`}
                            className="rounded-lg border border-[#E8E4E0] p-1.5 text-[#292725] hover:bg-[#FCE1D5]"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteProduct(prod.id)}
                            aria-label={`Delete ${prod.name}`}
                            className="rounded-lg border border-[#E8E4E0] p-1.5 text-[#B43C2E] hover:bg-[#FDF3F1]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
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

        {/* TAB 3: CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6">
              <h2 className="font-serif text-xl font-semibold text-[#292725] mb-4">Add Category</h2>
              <form onSubmit={handleCreateCategory} className="space-y-3">
                <input
                  type="text"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="Category Name"
                  className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                />
                <textarea
                  rows={3}
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Short description..."
                  className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#F49A78] py-2.5 text-sm font-semibold text-white hover:bg-[#EA8762]"
                >
                  Create Category
                </button>
              </form>
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6">
              <h2 className="font-serif text-xl font-semibold text-[#292725] mb-4">
                Active Categories ({categories.length})
              </h2>
              <div className="divide-y divide-[#E8E4E0]">
                {categories.map((cat) => {
                  const count =
                    cat.name === 'New Arrivals'
                      ? products.filter((p) => p.isNewArrival).length
                      : products.filter((p) => p.category === cat.name).length;
                  return (
                    <div key={cat.id} className="flex items-center justify-between py-3.5 gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#292725]">{cat.name}</p>
                        <p className="text-xs text-[#6E6A67]">{cat.description}</p>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <span className="text-xs font-semibold text-[#292725] tabular-nums">
                          {count} items
                        </span>
                        {!cat.featured && (
                          <button
                            type="button"
                            onClick={() => deleteCategory(cat.id)}
                            aria-label={`Delete ${cat.name}`}
                            className="text-[#B43C2E] hover:opacity-75"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ORDERS */}
        {activeTab === 'orders' && (
          <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#292725]">
              Order Management ({orders.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E8E4E0] text-[#6E6A67] text-xs uppercase tracking-wider">
                    <th className="py-3 pr-4">Order ID</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">City</th>
                    <th className="py-3 pr-4">Total</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4E0] tabular-nums">
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className="py-3.5 pr-4 font-mono font-semibold text-[#292725]">
                        #{order.id}
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="font-medium text-[#292725]">{order.customerName}</p>
                        <p className="text-xs text-[#6E6A67]">{order.customerEmail}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-[#5C5855]">{order.shippingAddress.city}</td>
                      <td className="py-3.5 pr-4 font-semibold text-[#292725]">
                        {formatINR(order.total)}
                      </td>
                      <td className="py-3.5">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          aria-label={`Status for order ${order.id}`}
                          className="rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-2.5 py-1.5 text-xs font-semibold text-[#292725]"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: CUSTOMERS */}
        {activeTab === 'customers' && (
          <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#292725]">
              Customer Directory ({customers.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E8E4E0] text-[#6E6A67] text-xs uppercase tracking-wider">
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Phone</th>
                    <th className="py-3 pr-4">City</th>
                    <th className="py-3 pr-4">Orders</th>
                    <th className="py-3 text-right">Total Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E4E0] tabular-nums">
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-[#292725]">{c.name}</p>
                        <p className="text-xs text-[#6E6A67]">{c.email}</p>
                      </td>
                      <td className="py-3 pr-4 text-[#5C5855]">{c.phone}</td>
                      <td className="py-3 pr-4 text-[#5C5855]">{c.city}</td>
                      <td className="py-3 pr-4 font-semibold text-[#292725]">{c.totalOrders}</td>
                      <td className="py-3 text-right font-semibold text-[#292725]">
                        {formatINR(c.totalSpent)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: INVENTORY */}
        {activeTab === 'inventory' && (
          <div className="rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#292725]">
              Stock &amp; Inventory Control
            </h2>
            <div className="divide-y divide-[#E8E4E0]">
              {products.map((p) => (
                <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-3">
                  <div className="flex items-center gap-3">
                    <SafeImage
                      src={p.image}
                      alt={p.name}
                      className="h-10 w-10 rounded-lg object-cover object-top bg-[#F4F3F1]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#292725]">{p.name}</p>
                      <p className="text-xs text-[#6E6A67]">{p.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span
                      className={`text-xs font-semibold ${
                        p.stock === 0
                          ? 'text-[#B43C2E]'
                          : p.stock <= 20
                            ? 'text-[#C9623D]'
                            : 'text-[#2E6F40]'
                      }`}
                    >
                      {p.stock === 0 ? 'Out of Stock' : p.stock <= 20 ? 'Low Stock' : 'Healthy'}
                    </span>
                    <div className="inline-flex items-center rounded-lg border border-[#E8E4E0]">
                      <button
                        type="button"
                        onClick={() => updateStock(p.id, p.stock - 1)}
                        className="px-2.5 py-1 text-sm hover:bg-[#F4F3F1]"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min={0}
                        value={p.stock}
                        onChange={(e) => updateStock(p.id, Number(e.target.value) || 0)}
                        className="w-14 text-center text-xs font-semibold bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => updateStock(p.id, p.stock + 1)}
                        className="px-2.5 py-1 text-sm hover:bg-[#F4F3F1]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: COUPONS */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6">
              <h2 className="font-serif text-xl font-semibold text-[#292725] mb-4">Create Coupon</h2>
              <form onSubmit={handleCreateCoupon} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1">Code</label>
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="FESTIVE20"
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm font-mono uppercase"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#292725] mb-1">Type</label>
                    <select
                      value={couponType}
                      onChange={(e) => setCouponType(e.target.value as 'percentage' | 'flat')}
                      className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-xs"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="flat">Flat (₹)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292725] mb-1">Value</label>
                    <input
                      type="number"
                      value={couponValue}
                      onChange={(e) => setCouponValue(e.target.value)}
                      className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1">
                    Minimum Order (₹)
                  </label>
                  <input
                    type="number"
                    value={couponMin}
                    onChange={(e) => setCouponMin(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#F49A78] py-2.5 text-sm font-semibold text-white hover:bg-[#EA8762]"
                >
                  Save Promo Code
                </button>
              </form>
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6">
              <h2 className="font-serif text-xl font-semibold text-[#292725] mb-4">
                Promo Codes ({coupons.length})
              </h2>
              <div className="divide-y divide-[#E8E4E0]">
                {coupons.map((c) => (
                  <div key={c.code} className="flex flex-wrap items-center justify-between gap-4 py-3.5">
                    <div>
                      <p className="font-mono text-sm font-bold text-[#292725]">{c.code}</p>
                      <p className="text-xs text-[#6E6A67]">{c.description}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleCouponActive(c.code)}
                        className={`rounded-md px-3 py-1 text-xs font-semibold ${
                          c.active
                            ? 'bg-[#E5F2E8] text-[#2E6F40]'
                            : 'bg-[#E9E7E5] text-[#6E6A67]'
                        }`}
                      >
                        {c.active ? 'Active' : 'Paused'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCoupon(c.code)}
                        aria-label={`Delete coupon ${c.code}`}
                        className="text-[#B43C2E] hover:opacity-75"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModalOpen(false)} className="fixed inset-0 bg-[#292725]/45" />
          <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E8E4E0] bg-[#FFFCF9] p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#292725]">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F4F3F1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#292725] mb-1">Product Name *</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Linen Overshirt – Sand"
                  className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as CategorySlug)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                  >
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Footwear">Footwear</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1">Subcategory</label>
                  <input
                    type="text"
                    value={formSubcategory}
                    onChange={(e) => setFormSubcategory(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1">MRP (₹)</label>
                  <input
                    type="number"
                    value={formOrigPrice}
                    onChange={(e) => setFormOrigPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#292725] mb-1">Stock</label>
                  <input
                    type="number"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292725] mb-1">Product Photography</label>
                <select
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-xs"
                >
                  {AVAILABLE_IMAGES.map((img) => (
                    <option key={img.url} value={img.url}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#292725] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full rounded-lg border border-[#E8E4E0] bg-[#F4F3F1] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center gap-6 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsNew}
                    onChange={(e) => setFormIsNew(e.target.checked)}
                    className="accent-[#F49A78]"
                  />
                  <span>Mark as New Arrival</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsBestseller}
                    onChange={(e) => setFormIsBestseller(e.target.checked)}
                    className="accent-[#F49A78]"
                  />
                  <span>Mark as Bestseller</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-[#E8E4E0] px-4 py-2 text-xs font-semibold text-[#292725]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F49A78] px-5 py-2 text-xs font-semibold text-white hover:bg-[#EA8762]"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{editingProduct ? 'Save Changes' : 'Create Product'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
