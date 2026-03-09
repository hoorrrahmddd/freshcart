'use client'

import { useAppSelector } from "@/src/store/store";
import WishlistCard from "@/src/features/wishlist/components/wishlistCard";

export default function WishlistPage() {
  const { products, numberOfWishlistItems } = useAppSelector(state => state.wishlist);

  return (
    <div className="container py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Your Wishlist
        </h1>
        <div className="h-1 w-16 bg-linear-to-r from-blue-500 to-purple-500 rounded-full" />
        <p className="text-gray-600 text-sm sm:text-base mt-3">
          You have <span className="text-indigo-500">{numberOfWishlistItems} {numberOfWishlistItems > 1 ? 'items' : 'item'}</span> in your wishlist
        </p>
      </div>

      {products.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {products.map(product => (
            <WishlistCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}