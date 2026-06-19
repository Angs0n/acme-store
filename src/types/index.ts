export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  images: string[];
  colors: ProductColor[];
  sizes: Size[];
  stock: number;
  rating: number;
  reviews: number;
  featured: boolean;
}

export type Category = 'all' | 'shirts' | 'hoodies' | 'accessories' | 'mugs' | 'caps' | 'stickers';

export interface ProductColor {
  name: string;
  hex: string;
}

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'XXXL';

export interface CartItem {
  product: Product;
  quantity: number;
  size: Size;
  color: ProductColor;
}

export interface WishlistItem {
  product: Product;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  state: string;
  city: string;
  street: string;
  postalCode: string;
}

export interface PaymentInfo {
  method: 'credit-card' | 'paypal' | 'stripe' | 'bank-transfer' | 'apple-pay' | 'google-pay';
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  shipping: ShippingAddress;
  payment: PaymentInfo;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: Date;
}