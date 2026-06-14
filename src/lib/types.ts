export type Category =
  | "Jordan"
  | "Yeezy"
  | "Dunk"
  | "Air Force"
  | "Air Max"
  | "Running";

export interface ColorVariant {
  name: string;
  /** Primary swatch color for the variant chip. */
  hex: string;
  /** Optional second hex for a two-tone swatch. */
  hex2?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  brand: string;
  category: Category;
  price: number;
  /** Discount percentage, defaults to 30 in data. */
  discount: number;
  sizes: number[];
  colors: ColorVariant[];
  /** Tailwind gradient classes used for the 3D/visual scene of this product. */
  gradient: string;
  /** Accent hex used for glows and the 3D shoe material. */
  accent: string;
  stock: number;
  rating: number;
  reviews: number;
  releaseYear: number;
  featured: boolean;
  tags: string[];
}
