export interface Category {
  id: string;
  title: string;
  subtext: string;
  imageUrl: string;
  isSeeAll?: boolean;
}

export interface ProductVariant {
  id: string;
  weight: string;
  price: number;
}

export interface Product {
  id: string;
  title: string;
  weight: string;
  price: number;
  imageUrl: string;
  description?: string;
  rating?: number;
  reviewsCount?: number;
  discountPercent?: number;
  galleryImages?: string[];
  categoryRef?: string;
  subcategoryRef?: string;
  discountBadge?: string;
  variants?: ProductVariant[];
}

export interface Store {
  id: string;
  name: string;
  logoUrl?: string;
  colorScheme: string; // Tailored color classes
  deliverySpeed: string; // e.g. "⚡ Delivery in 12 minute"
  imageUrl?: string;
  description?: string;
  longDescription?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
