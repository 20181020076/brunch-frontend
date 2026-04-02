export type ProductBadge =
  | "High protein"
  | "Low sugar"
  | "Fresh"
  | "Vegan"
  | "Bestseller";

export type CategoryIconKey =
  | "sparkles"
  | "bowl"
  | "leaf"
  | "wrap"
  | "sandwich"
  | "protein"
  | "smoothie"
  | "juice"
  | "coffee"
  | "snack"
  | "dessert"
  | "kids";

export interface KioskCategory {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  icon: CategoryIconKey;
}

export interface KioskProduct {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  imageAlt: string;
  badges?: ProductBadge[];
}
