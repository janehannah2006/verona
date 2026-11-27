export type CategorySlug = 'Women' | 'Men' | 'Accessories' | 'Footwear';

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  collection?: string;
  price: number;
  originalPrice: number;
  description: string;
  image: string;
  colors: ProductColor[];
  sizes: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  tags?: string[];
  specifications: ProductSpec[];
  createdAt: string;
}

export interface CartItem {
  id: string; // composite productId + size + color
  productId: string;
  name: string;
  image: string;
  price: number;
  originalPrice: number;
  category: CategorySlug;
  size: string;
  color: ProductColor;
  quantity: number;
}

export interface Coupon {
  code: string;
  type: 'percentage' | 'flat';
  value: number;
  minOrder: number;
  description: string;
  active: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  joinedAt: string;
  preferences: {
    orderUpdates: boolean;
    newsletter: boolean;
    smsAlerts: boolean;
  };
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  size: string;
  colorName: string;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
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
  items: OrderItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingCost: number;
  total: number;
}

export interface CategoryMeta {
  id: string;
  name: CategorySlug | 'New Arrivals';
  description: string;
  image: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  purchasedItem: string;
  quote: string;
  rating: number;
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  joinedAt: string;
}
