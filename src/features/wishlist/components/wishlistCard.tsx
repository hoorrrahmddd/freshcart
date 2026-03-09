// features/wishlist/components/WishlistCard.tsx
'use client'
import React from "react";
import { WishlistItem } from "../types/wishlist.type";
import { useAppDispatch } from "@/src/store/store";
import { removeFromWishlist } from "../server/wishlist.action";
import { removeProductFromWishlist } from "../store/wishlist.slice";
import { addProductToCart } from "../../cart/server/cart.action";
import { setCartInfo } from "../../cart/store/cart.slice";
import { toast } from "react-toastify";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faCartPlus } from "@fortawesome/free-solid-svg-icons";

type Props = {
  product: WishlistItem;
};

export default function WishlistCard({ product }: Props) {
  const dispatch = useAppDispatch();

  const handleRemove = async () => {
    try {
      await removeFromWishlist(product.id || product._id);
      dispatch(removeProductFromWishlist(product.id || product._id));
      toast.success("Removed from wishlist");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  const handleAddToCart = async () => {
    try {
      const response = await addProductToCart({ productId: product.id || product._id });
      if (response.status === 'success') {
        dispatch(setCartInfo(response));
        toast.success("Added to cart");
      }
    } catch (error: any) {
      toast.error("Failed to add to cart");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-4 flex flex-col items-center border border-gray-100 relative group">
      <Link href={`/products/${product.id || product._id}`} className="absolute inset-0 z-0" aria-label={product.title} />

      <div className="mb-4 overflow-hidden rounded-lg aspect-square flex items-center justify-center bg-[#f8f9fa] w-full relative z-10">
        <img src={product.imageCover} alt={product.title} className="w-full h-full object-contain mix-blend-multiply flex-shrink-0" />
      </div>

      <div className="w-full text-center relative z-10">
        <h3 className="text-[#1a3a5a] font-semibold line-clamp-1">{product.title}</h3>
        <p className="text-sm text-gray-500 mb-2">{product.brand?.name}</p>
        <p className="text-[#19a44a] font-bold text-lg">{product.price} EGP</p>
      </div>

      <div className="flex w-full gap-2 mt-4 relative z-10">
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition flex items-center justify-center gap-2"
        >
          <FontAwesomeIcon icon={faCartPlus} />
        </button>
        <button
          onClick={handleRemove}
          className="bg-red-50 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition flex items-center justify-center"
        >
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </div>
    </div>
  );
}