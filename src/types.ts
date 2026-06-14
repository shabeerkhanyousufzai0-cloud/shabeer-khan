export interface Colorway {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string; // 'Running', 'Simple Chappal', 'Lifestyle', 'Limited Drops'
  price: number;
  image: string;
  description: string;
  rating: number;
  reviewsCount: number;
  colors: Colorway[];
  sizes: number[];
  limitedDrop?: boolean;
  sizesLeft?: number;
  premiumOnly?: boolean;
  tag?: string;
  responseFeature?: string;
  breatheFeature?: string;
  details?: string[];
  gallery?: string[];
}

export interface CartItem {
  id: string; // unique cart item id (product.id + size + color)
  product: Product;
  selectedColor: Colorway;
  selectedSize: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  arrivalEst: string;
  imageUrl?: string;
}

export interface User {
  name: string;
  joinedDate: string;
  avatar: string;
  points: number;
}
