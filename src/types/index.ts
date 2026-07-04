export type WigTexture =
  | "Bounce SSD Chinese"
  | "Bounce SSD Vietnamese"
  | "Bone Straight"
  | "Pixie Curls"
  | "Layered Bounce"
  | "Deep SSD Factory Wig"
  | "Deep SSD Chinese"
  | "Bounce";

export type WigColor =
  | "Natural Black"
  | "Blonde"
  | "Chestnut"
  | "Burgundy"
  | "Piano"
  | "Ombre";

export type ClosureSize = "2x4" | "2x6" | "5x5";

export type StockStatus = "in-stock" | "low-stock" | "sold-out";

export interface Product {
  id: string;
  slug: string; // used in URL: /shop/[slug]
  name: string;
  category: "Wigs";
  texture: WigTexture;
  color: WigColor;
  closureSize: ClosureSize;
  length: string; // fixed length, e.g. "18\""
  weightGrams: number;
  description: string;
  shortDescription: string; // for product cards
  images: string[]; // paths like "/images/products/product-1.jpg"
  price: number; // in Naira, fixed per product
  compareAtPrice?: number; // optional "was" price for sale badge
  rating: number; // 0–5
  reviewCount: number;
  stockStatus: StockStatus;
  stockCount?: number; // used when stockStatus is "low-stock", e.g. 3
  featured?: boolean; // shows on homepage "Featured Products"
}

export interface ProductFilters {
  texture: WigTexture[];
  color: WigColor[];
  closureSize: ClosureSize[];
  minPrice: number;
  maxPrice: number;
}
