export type Category =
  | "Ceramics"
  | "Textiles"
  | "Woodwork"
  | "Jewelry"
  | "Paper & Print";

export interface Product {
  id: number;
  title: string;
  category: Category;
  price: number;
  badge?: "Bestseller" | "Small Batch" | "New" | "Eco-Friendly";
  materials: string;
  dimensions: string;
  leadTime: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface BasketItem {
  product: Product;
  quantity: number;
}
