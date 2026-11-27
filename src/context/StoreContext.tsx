import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
} from '../data/seedData';
import {
  Address,
  CartItem,
  CategoryMeta,
  Coupon,
  CustomerRecord,
  Order,
  OrderStatus,
  Product,
  ProductColor,
  UserProfile,
} from '../types/store';

const STORAGE_KEYS = {
  products: 'veloura_products_v1',
  categories: 'veloura_categories_v1',
  cart: 'veloura_cart_v1',
  wishlist: 'veloura_wishlist_v1',
  coupon: 'veloura_coupon_v1',
  coupons: 'veloura_coupons_v1',
  orders: 'veloura_orders_v1',
  customers: 'veloura_customers_v1',
  user: 'veloura_user_v1',
  addresses: 'veloura_addresses_v1',
  announcementDismissed: 'veloura_announcement_dismissed_v1',
};

const DEFAULT_USER: UserProfile = {
  id: 'user-meera',
  name: 'Meera K',
  email: 'meera@example.com',
  phone: '+91 98765 43210',
  role: 'customer',
  joinedAt: '2026-08-14',
  preferences: {
    orderUpdates: true,
    newsletter: true,
    smsAlerts: false,
  },
};

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    fullName: 'Meera K',
    phone: '+91 98765 43210',
    street: '42 Race Course Road, Avinashi Avenue',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pinCode: '641018',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Studio',
    fullName: 'Meera K',
    phone: '+91 98765 43210',
    street: '14 RS Puram, Diwan Bahadur Road',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pinCode: '641002',
    isDefault: false,
  },
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}

interface PlaceOrderPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    pinCode: string;
  };
  shippingMethod: 'standard' | 'express';
  paymentMethod: 'card' | 'upi' | 'cod';
}

interface StoreContextValue {
  // Data
  products: Product[];
  categories: CategoryMeta[];
  coupons: Coupon[];
  orders: Order[];
  customers: CustomerRecord[];

  // Cart & Totals
  cart: CartItem[];
  wishlist: string[];
  appliedCoupon: Coupon | null;
  subtotal: number;
  discountAmount: number;
  deliveryCharge: number;
  finalTotal: number;
  cartCount: number;

  // Cart Actions
  addToCart: (product: Product, size: string, color: ProductColor, quantity?: number) => boolean;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Checkout
  placeOrder: (payload: PlaceOrderPayload) => Order;

  // Auth & Account
  user: UserProfile | null;
  addresses: Address[];
  signIn: (email: string, name?: string, role?: 'customer' | 'admin') => void;
  registerAccount: (name: string, email: string, phone: string) => { ok: boolean; message: string };
  updateProfile: (updates: Partial<UserProfile>) => void;
  signOut: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // Admin CRUD
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'slug'>) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, stock: number) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addCategory: (cat: Omit<CategoryMeta, 'id'>) => void;
  deleteCategory: (id: string) => void;
  addCoupon: (coupon: Coupon) => { ok: boolean; message: string };
  toggleCouponActive: (code: string) => void;
  deleteCoupon: (code: string) => void;

  // UI Overlays & Notifications
  isAnnouncementVisible: boolean;
  dismissAnnouncement: () => void;
  isCartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const FREE_SHIPPING_THRESHOLD = 1999;
export const STANDARD_SHIPPING_FEE = 99;
export const EXPRESS_SHIPPING_FEE = 199;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS)
  );
  const [categories, setCategories] = useState<CategoryMeta[]>(() =>
    readStorage(STORAGE_KEYS.categories, INITIAL_CATEGORIES)
  );
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    readStorage(STORAGE_KEYS.coupons, INITIAL_COUPONS)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [customers, setCustomers] = useState<CustomerRecord[]>(() =>
    readStorage(STORAGE_KEYS.customers, INITIAL_CUSTOMERS)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, ['prod-w-1', 'prod-a-1'])
  );
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.coupon, null)
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    readStorage(STORAGE_KEYS.user, null)
  );
  const [addresses, setAddresses] = useState<Address[]>(() =>
    readStorage(STORAGE_KEYS.addresses, DEFAULT_ADDRESSES)
  );
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState<boolean>(
    () => !readStorage(STORAGE_KEYS.announcementDismissed, false)
  );

  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
  }, [categories]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.coupons, JSON.stringify(coupons));
  }, [coupons]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers));
  }, [customers]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.coupon, JSON.stringify(appliedCouponCode));
  }, [appliedCouponCode]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }, [user]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
  }, [addresses]);

  const showToast = (
    title: string,
    description?: string,
    variant: ToastMessage['variant'] = 'success'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const dismissAnnouncement = () => {
    setIsAnnouncementVisible(false);
    localStorage.setItem(STORAGE_KEYS.announcementDismissed, 'true');
  };

  const appliedCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    return coupons.find((c) => c.code.toUpperCase() === appliedCouponCode.toUpperCase() && c.active) || null;
  }, [appliedCouponCode, coupons]);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;
    if (subtotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.type === 'percentage') {
      return Math.round((subtotal * appliedCoupon.value) / 100);
    }
    return Math.min(appliedCoupon.value, subtotal);
  }, [appliedCoupon, subtotal]);

  const deliveryCharge = useMemo(() => {
    if (cart.length === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [cart.length, subtotal]);

  const finalTotal = useMemo(
    () => Math.max(0, subtotal - discountAmount + deliveryCharge),
    [subtotal, discountAmount, deliveryCharge]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const addToCart = (
    product: Product,
    size: string,
    color: ProductColor,
    quantity = 1
  ): boolean => {
    if (!size || !color?.name) {
      showToast('Selection required', 'Please select both colour and size before adding.', 'error');
      return false;
    }
    if (product.stock <= 0) {
      showToast('Out of stock', `${product.name} is currently unavailable.`, 'error');
      return false;
    }

    const compositeId = `${product.id}__${size}__${color.name}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === compositeId);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + quantity);
        return prev.map((item) =>
          item.id === compositeId ? { ...item, quantity: nextQty } : item
        );
      }
      return [
        ...prev,
        {
          id: compositeId,
          productId: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          originalPrice: product.originalPrice,
          category: product.category,
          size,
          color,
          quantity: Math.min(product.stock, quantity),
        },
      ];
    });
    showToast('Added to bag', `${product.name} (${size}, ${color.name})`);
    return true;
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== cartItemId) return item;
        const prod = products.find((p) => p.id === item.productId);
        const maxStock = prod ? prod.stock : 99;
        return { ...item, quantity: Math.min(quantity, maxStock) };
      })
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCouponCode(null);
  };

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      return { ok: false, message: 'Please enter a coupon code.' };
    }
    const found = coupons.find((c) => c.code.toUpperCase() === code);
    if (!found) {
      return { ok: false, message: `Coupon "${code}" is invalid.` };
    }
    if (!found.active) {
      return { ok: false, message: `Coupon "${code}" is currently inactive.` };
    }
    if (subtotal < found.minOrder) {
      return {
        ok: false,
        message: `Minimum order of ₹${found.minOrder.toLocaleString('en-IN')} required for ${found.code}.`,
      };
    }
    setAppliedCouponCode(found.code);
    showToast('Coupon applied', `${found.code} — ${found.description}`);
    return { ok: true, message: `${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCouponCode(null);
    showToast('Coupon removed', undefined, 'info');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const prod = products.find((p) => p.id === productId);
      if (exists) {
        showToast('Removed from wishlist', prod?.name, 'info');
        return prev.filter((id) => id !== productId);
      }
      showToast('Saved to wishlist', prod?.name);
      return [...prev, productId];
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const placeOrder = (payload: PlaceOrderPayload): Order => {
    const shippingCost =
      payload.shippingMethod === 'express'
        ? EXPRESS_SHIPPING_FEE
        : subtotal >= FREE_SHIPPING_THRESHOLD
          ? 0
          : STANDARD_SHIPPING_FEE;

    const total = Math.max(0, subtotal - discountAmount + shippingCost);
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const orderId = `VL2026${randomNum}`;

    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      status: 'Processing',
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      customerPhone: payload.customerPhone,
      shippingAddress: payload.shippingAddress,
      shippingMethod: payload.shippingMethod,
      paymentMethod: payload.paymentMethod,
      items: cart.map((c) => ({
        productId: c.productId,
        name: c.name,
        image: c.image,
        price: c.price,
        size: c.size,
        colorName: c.color.name,
        quantity: c.quantity,
      })),
      subtotal,
      discount: discountAmount,
      couponCode: appliedCoupon?.code,
      shippingCost,
      total,
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update product inventory
    setProducts((prev) =>
      prev.map((prod) => {
        const orderedQty = cart
          .filter((item) => item.productId === prod.id)
          .reduce((acc, item) => acc + item.quantity, 0);
        if (!orderedQty) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - orderedQty) };
      })
    );

    // Update customer directory
    setCustomers((prev) => {
      const existing = prev.find(
        (c) => c.email.toLowerCase() === payload.customerEmail.toLowerCase()
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id
            ? {
                ...c,
                totalOrders: c.totalOrders + 1,
                totalSpent: c.totalSpent + total,
                city: payload.shippingAddress.city,
              }
            : c
        );
      }
      return [
        {
          id: `cust-${Date.now()}`,
          name: payload.customerName,
          email: payload.customerEmail,
          phone: payload.customerPhone,
          city: payload.shippingAddress.city,
          totalOrders: 1,
          totalSpent: total,
          joinedAt: new Date().toISOString().split('T')[0],
        },
        ...prev,
      ];
    });

    clearCart();
    return newOrder;
  };

  // Auth & Account
  const signIn = (email: string, name?: string, role: 'customer' | 'admin' = 'customer') => {
    const cleanEmail = email.trim() || DEFAULT_USER.email;
    const resolvedName =
      name?.trim() ||
      (cleanEmail === DEFAULT_USER.email
        ? DEFAULT_USER.name
        : cleanEmail.split('@')[0]);

    setUser({
      id: `user-${Date.now()}`,
      name: resolvedName,
      email: cleanEmail,
      phone: DEFAULT_USER.phone,
      role,
      joinedAt: new Date().toISOString().split('T')[0],
      preferences: {
        orderUpdates: true,
        newsletter: true,
        smsAlerts: false,
      },
    });
    showToast('Signed in', `Welcome back, ${resolvedName}`);
  };

  const registerAccount = (name: string, email: string, phone: string) => {
    if (!name.trim() || !email.includes('@')) {
      return { ok: false, message: 'Please provide a valid name and email address.' };
    }
    const newUser: UserProfile = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '+91 98765 00000',
      role: 'customer',
      joinedAt: new Date().toISOString().split('T')[0],
      preferences: {
        orderUpdates: true,
        newsletter: true,
        smsAlerts: false,
      },
    };
    setUser(newUser);
    showToast('Account created', `Welcome to Veloura, ${newUser.name}`);
    return { ok: true, message: 'Account created successfully.' };
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
    showToast('Profile updated', 'Your account details have been saved.');
  };

  const signOut = () => {
    setUser(null);
    showToast('Signed out', 'You have signed out of your account.', 'info');
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...address, id: `addr-${Date.now()}` };
    setAddresses((prev) => {
      const base = address.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
      return [newAddr, ...base];
    });
    showToast('Address saved');
  };

  const updateAddress = (id: string, address: Omit<Address, 'id'>) => {
    setAddresses((prev) =>
      prev.map((a) => {
        if (a.id === id) return { ...address, id };
        return address.isDefault ? { ...a, isDefault: false } : a;
      })
    );
    showToast('Address updated');
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address removed', undefined, 'info');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    showToast('Default delivery address updated');
  };

  // Admin CRUD
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'slug'>): Product => {
    const slug = productData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const created: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      slug,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setProducts((prev) => [created, ...prev]);
    showToast('Product added', created.name);
    return created;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    showToast('Product updated');
  };

  const deleteProduct = (id: string) => {
    const prod = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast('Product deleted', prod?.name, 'info');
  };

  const updateStock = (id: string, stock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, stock) } : p))
    );
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast('Order status updated', `#${orderId} → ${status}`);
  };

  const addCategory = (cat: Omit<CategoryMeta, 'id'>) => {
    setCategories((prev) => [...prev, { ...cat, id: `cat-${Date.now()}` }]);
    showToast('Category added', cat.name);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    showToast('Category removed', undefined, 'info');
  };

  const addCoupon = (coupon: Coupon) => {
    const cleanCode = coupon.code.trim().toUpperCase();
    if (!cleanCode) return { ok: false, message: 'Coupon code cannot be empty.' };
    if (coupons.some((c) => c.code.toUpperCase() === cleanCode)) {
      return { ok: false, message: 'A coupon with this code already exists.' };
    }
    setCoupons((prev) => [{ ...coupon, code: cleanCode }, ...prev]);
    showToast('Coupon created', cleanCode);
    return { ok: true, message: 'Coupon created.' };
  };

  const toggleCouponActive = (code: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c))
    );
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    showToast('Coupon deleted', code, 'info');
  };

  const value: StoreContextValue = {
    products,
    categories,
    coupons,
    orders,
    customers,
    cart,
    wishlist,
    appliedCoupon,
    subtotal,
    discountAmount,
    deliveryCharge,
    finalTotal,
    cartCount,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    toggleWishlist,
    isInWishlist,
    placeOrder,
    user,
    addresses,
    signIn,
    registerAccount,
    updateProfile,
    signOut,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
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
    isAnnouncementVisible,
    dismissAnnouncement,
    isCartDrawerOpen,
    setCartDrawerOpen,
    isSearchOpen,
    setSearchOpen,
    toasts,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
