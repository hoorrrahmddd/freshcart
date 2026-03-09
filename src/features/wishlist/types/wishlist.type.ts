// features/wishlist/types/wishlist.types.ts
import { Brand } from "@/src/features/brands/types/brand.types";
import { Category } from "@/src/features/categories/types/categories.type";

export interface WishlistItem {
  sold: number;
  images: string[];
  subcategory: Subcategory[];
  ratingsQuantity: number;
  _id: string;      // wishlist entry id
  id: string;       // product id
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface WishlistResponse {
  status: string;
  count: number;
  data: WishlistItem[];
}