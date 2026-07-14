export type Category =
  | 'Hoodies'
  | 'T-Shirts'
  | 'Cargo Pants'
  | 'Denim'
  | 'Jackets'
  | 'Shorts'
  | 'Accessories';

export interface Review {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  size?: string;
  fit?: 'Runs Small' | 'True to Size' | 'Runs Large';
}

export interface Product {
  id: string;
  slug: string;
  sku: string; // archive code, e.g. HS-FW26-014
  title: string;
  category: Category;
  price: number;
  compareAtPrice?: number; // if present, product is on sale
  description: string;
  details: string[];
  materials: string;
  care: string[];
  shipping: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: string[]; // ordered gallery, first = primary
  rating: number;
  reviewCount: number;
  reviews: Review[];
  isNew?: boolean;
  isBestSeller?: boolean;
  tags: string[];
}

export interface CartLine {
  productId: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}
