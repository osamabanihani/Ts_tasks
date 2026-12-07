export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isAvailable: boolean;
  discount: number;
  brand?: string;
  rating: number;
  stock: number;
  sku?: string;
  weight?: number;
  dimensions?: { width: number; height: number; depth: number };
}

// The API uses title, thumbnail and discountPercentage instead of our old names.
export interface ApiProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  discountPercentage?: number;
  brand?: string;
  rating: number;
  stock: number;
  sku?: string;
  weight?: number;
  dimensions?: { width: number; height: number; depth: number };
}
