export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  isVerified: boolean;
  avatar?: string;
  addresses?: Address[];
  createdAt: string;
}

export interface Address {
  _id?: string;
  type: 'billing' | 'shipping';
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface Product {
  _id: string;
  name: string;
  description?: string;
  price: number;
  image: string;
  category: 'supplements' | 'apparel' | 'accessories';
  features: string[];
  stockQuantity: number;
  isActive: boolean;
  ratings: {
    average: number;
    count: number;
  };
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  taxAmount: number;
  shippingAmount: number;
  totalAmount: number;
}

export interface OrderItem {
  product: string | Product;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  productSnapshot: {
    name: string;
    description?: string;
    image: string;
    category: string;
  };
}

export interface Order {
  _id: string;
  user?: string;
  orderNumber: string;
  items: OrderItem[];
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  subtotal: number;
  taxAmount: number;
  shippingAmount: number;
  discountAmount: number;
  totalAmount: number;
  billingAddress: Address;
  shippingAddress: Address;
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'cod';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  sessionId?: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
}

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'rating' | 'newest';
  page?: number;
  limit?: number;
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  pages: number;
  products: Product[];
}

export interface OrdersResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  pages: number;
  orders: Order[];
}

export interface CheckoutData {
  items: {
    productId: string;
    quantity: number;
  }[];
  billingAddress: Address;
  shippingAddress: Address;
  paymentMethod: 'card' | 'upi' | 'netbanking' | 'cod';
  customerEmail: string;
  customerPhone: string;
  notes?: string;
  sessionId?: string;
}