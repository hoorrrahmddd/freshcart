'use client'
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as faStarSolid, faSyncAlt, faPlus, faHeart as faHeartSolid } from '@fortawesome/free-solid-svg-icons';
import { faHeart, faEye, faStar as faStarRegular } from '@fortawesome/free-regular-svg-icons';
import { Product } from '../types/product.type';
import { addProductToCart } from '../../cart/server/cart.action';
import { toast } from 'react-toastify';
import { useAppDispatch, useAppSelector } from '@/src/store/store';
import { setCartInfo } from "../../cart/store/cart.slice"
import { addToWishlist, removeFromWishlist } from '../../wishlist/server/wishlist.action';
import { addProductToWishlist, removeProductFromWishlist } from '../../wishlist/store/wishlist.slice';

export default function ProductCard({ info }: { info: Product }) {
  const {
    category,
    title,
    price,
    priceAfterDiscount,
    imageCover,
    ratingsAverage,
    ratingsQuantity,
  } = info;
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((state) => state.wishlist.products);
  const isInWishlist = wishlistItems.some((item) => item.id === info._id || item._id === info._id);

  const onSale = priceAfterDiscount !== undefined && priceAfterDiscount < price;


  const discountPercentage = onSale
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    // Prevent the click from bubbling to the overlay link
    e.preventDefault();
    e.stopPropagation();

    try {
      const response = await addProductToCart({ productId: info._id })
      if (response.status === 'success') {
        toast.success(response.message || "Product added to cart!");
        // The response already includes updated cart info
        dispatch(setCartInfo(response));
      }
    }
    catch (error: any) {
      console.log("Add To Cart Error:", error);
      if (error.message === "Authentication required") {
        toast.error("Please login first to add items to your cart");
      } else {
        toast.error("Failed to add product to cart. Please try again.");
      }
    }
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (isInWishlist) {
        // Find the actual wishlist entry _id if possible, but the API might accept either or we just use product id
        // Actually, the API might use the product ID or wishlist item ID.
        // Let's assume it removes by product ID from parameters or we need to pass the product ID.
        await removeFromWishlist(info._id);
        dispatch(removeProductFromWishlist(info._id));
        toast.success("Removed from wishlist");
      } else {
        await addToWishlist({ productId: info._id });
        // The endpoint returns the updated wishlist or we just add the info stub to state
        // You might need a full refresh or just optimistic update:
        dispatch(addProductToWishlist(info as any));
        toast.success("Added to wishlist");
      }
    } catch (error: any) {
      if (error.message === "Authentication required") {
        toast.error("Please login first to manage your wishlist");
      } else {
        toast.error("Failed to update wishlist. Please try again.");
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 group relative">

      {/* Sale Badge */}
      {onSale && (
        <div className="absolute top-4 left-4 z-20 bg-[#ff2d37] text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-sm">
          -{discountPercentage}%
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={handleToggleWishlist}
          className={`w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center transition-colors relative z-20 ${isInWishlist ? 'text-red-500 hover:text-red-600' : 'text-slate-600 hover:bg-emerald-500 hover:text-white'
            }`}
        >
          <FontAwesomeIcon icon={isInWishlist ? faHeartSolid : faHeart} />
        </button>
        <button className="w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-emerald-500 hover:text-white transition-colors">
          <FontAwesomeIcon icon={faSyncAlt} />
        </button>
        <Link href={`/products/${info._id}`} className="w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-emerald-500 hover:text-white transition-colors">
          <FontAwesomeIcon icon={faEye} />
        </Link>
      </div>

      {/* Product Image */}
      <div className="mb-6 overflow-hidden rounded-lg aspect-square flex items-center justify-center bg-[#f8f9fa]">
        <img
          src={imageCover}
          alt={title}
          className="w-full h-full object-contain mix-blend-multiply"
        />
      </div>

      {/* Product Details */}
      <div className="flex-grow flex flex-col">
        <span className="text-slate-500 text-sm font-medium">{category.name}</span>
        <h3 className="text-[#1a3a5a] text-xl font-semibold line-clamp-2 min-h-[3.5rem]">
          <Link href={`/products/${info._id}`}>
            {title}
          </Link>
        </h3>

        {/* Rating Section */}
        <div className="flex items-center gap-1 py-1">
          <div className="flex text-amber-400 text-sm">
            {/* Simple loop for stars based on ratingsAverage */}
            {[...Array(5)].map((_, i) => (
              <FontAwesomeIcon
                key={i}
                icon={i < Math.floor(ratingsAverage) ? faStarSolid : faStarRegular}
                className={i >= Math.floor(ratingsAverage) ? "text-gray-300" : ""}
              />
            ))}
          </div>
          <span className="text-slate-500 text-sm ml-1 font-medium">
            {ratingsAverage} ({ratingsQuantity})
          </span>
        </div>

        {/* Price and Add Button */}
        <div className="flex justify-between items-end mt-auto pt-2">
          <div className="flex flex-col">
            {onSale ? (
              <>
                <span className="text-[#19a44a] text-2xl font-bold">{priceAfterDiscount} EGP</span>
                <span className="text-slate-400 text-lg line-through font-medium">{price} EGP</span>
              </>
            ) : (
              <span className="text-[#1a3a5a] text-2xl font-bold">{price} EGP</span>
            )}
          </div>

          <button onClick={handleAddToCart}

            className="bg-[#19a44a] relative z-20 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-[#15803d] transition-colors shadow-lg shadow-emerald-100">
            <FontAwesomeIcon icon={faPlus} size="lg" />
          </button>
        </div>
      </div>
      {/* Main Card Link Overlay */}
      <Link href={`/products/${info._id}`} className="absolute inset-0 z-0" aria-label={title} />
    </div>
  );
}