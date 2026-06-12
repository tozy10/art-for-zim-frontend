export type UserRole = 'buyer' | 'seller';

export type ProductCategory =
  | 'headbands'
  | 'necklaces'
  | 'pottery'
  | 'carvings'
  | 'textiles'
  | 'baskets'
  | 'masks'
  | 'sculptures';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  location?: string;
  createdAt: string;
}

export interface ProductSeller {
  _id: string;
  name: string;
  location?: string;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: ProductCategory;
  seller: ProductSeller;
  stock: number;
  tags: string[];
  rating: number;
  reviewCount: number;
  featured: boolean;
  createdAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  _id: string;
  buyer: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: string;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pages: number;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ProductFilters {
  category: ProductCategory | 'all';
  minPrice: number;
  maxPrice: number;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'rating';
  search: string;
}
