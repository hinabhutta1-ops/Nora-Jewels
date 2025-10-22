export interface Product {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  subcategory?: string;
  image: string;
  images?: string[];
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  occasion?: string[];
  metalFinish?: string;
  stoneType?: string;
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  image?: string;
}

export interface FilterState {
  priceRange: [number, number];
  categories: string[];
  occasions: string[];
  metalFinish: string[];
  stoneType: string[];
  sortBy: string;
  searchQuery: string;
}
