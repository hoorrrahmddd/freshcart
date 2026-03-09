// features/wishlist/server/wishlist.actions.ts
import axios, { AxiosRequestConfig } from "axios";
import { getToken } from "../../auth/server/auth.action";
import { WishlistResponse } from "../types/wishlist.type";
import { CartResponse } from "../../cart/types/cart.type";

export async function getWishlistItems(): Promise<WishlistResponse> {
  const token = await getToken();
  if (!token) throw new Error("Authentication required");

  const options: AxiosRequestConfig = {
    url: "https://ecommerce.routemisr.com/api/v1/wishlist",
    method: "GET",
    headers: { token },
  };

  const { data } = await axios.request(options);
  return data;
}

export async function addToWishlist({ productId }: { productId: string }) {
  const token = await getToken();
  if (!token) throw new Error("Authentication required");

  const options: AxiosRequestConfig = {
    url: "https://ecommerce.routemisr.com/api/v1/wishlist",
    method: "POST",
    headers: { token },
    data: { productId },
  };

  const { data } = await axios.request(options);
  return data;
}

export async function removeFromWishlist(id: string): Promise<CartResponse> {
  const token = await getToken();
  if (!token) throw new Error("Authentication required");

  const options: AxiosRequestConfig = {
    url: `https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,
    method: "DELETE",
    headers: { token },
  };

  const { data } = await axios.request(options);
  return data;
}