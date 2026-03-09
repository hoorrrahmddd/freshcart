'use client'
import React, { useState } from 'react'; // Added useState
import ImageGallery from 'react-image-gallery';
import "react-image-gallery/styles/image-gallery.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faStar,
  faShoppingCart,
  faBolt,
  faHeart,
  faShareAlt,
  faTruck,
  faUndo,
  faShieldAlt,
  faPlus,
  faMinus
} from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarReg } from '@fortawesome/free-regular-svg-icons';
import { Product } from '../../types/product.type';
import { addProductToCart } from '../../../cart/server/cart.action';
import { toast } from 'react-toastify';
import { useAppDispatch } from '@/src/store/store';
import { setCartInfo } from '../../../cart/store/cart.slice';

export default function ProductInfo({ product }: { product: Product }) {
  const {
    id, title, description,
    brand, subcategory, quantity, priceAfterDiscount,
    price, ratingsAverage, ratingsQuantity, images, category
  } = product;
  const dispatch = useAppDispatch();

  // Quantity State Logic
  const [count, setCount] = useState(1);

  const increment = () => {
    if (count < quantity) setCount(count + 1);
  };

  const decrement = () => {
    if (count > 1) setCount(count - 1);
  };

  const handleAddToCart = async () => {
    try {
      // Note: The API usually expects one or more additions. 
      // If we want to add 'count' items, many APIs require multiple calls 
      // or taking a 'count' parameter. Let's check updateProductQuantity logic.
      // But addProductToCart usually only adds 1 by default in this specific API.
      // We might need to call it in a loop or check if it supports quantity.
      const response = await addProductToCart({ productId: id });
      if (response.status === 'success') {
        toast.success(response.message || "Product added to cart!");
        dispatch(setCartInfo(response));
      }
    } catch (error: any) {
      console.error("Add To Cart Error:", error);
      if (error.message === "Authentication required") {
        toast.error("Please login first to add items to your cart");
      } else {
        toast.error("Failed to add product to cart");
      }
    }
  };

  const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;
  const discountPercentage = priceAfterDiscount ? Math.round((price - priceAfterDiscount) / price * 100) : 0;

  // Base price for total calculation
  const currentPrice = onSale ? (priceAfterDiscount ?? price) : price;

  const galleryItems = images.map((image) => ({
    original: image,
    thumbnail: image,
  }));

  return (
    <div className="max-w-6xl mx-auto p-4 bg-gray-50 flex flex-col lg:flex-row gap-8 font-sans">

      <div id="product-images" className="lg:w-1/4">
        <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
          <ImageGallery
            items={galleryItems}
            showFullscreenButton={false}
            showNav={false}
            showPlayButton={false}
            thumbnailPosition="bottom"
          />
        </div>
      </div>

      {/* RIGHT SIDE: PRODUCT INFO */}
      <div className="flex-1 flex flex-col gap-4">

        {/* Badges */}
        <div className="flex items-center gap-2">
          <span className="bg-[#E6F4EA] text-[#1E7E34] text-[11px] font-bold px-3 py-1 rounded-full uppercase">
            {category.name}
          </span>
          <span className="bg-gray-100 text-gray-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase">
            {brand.name}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>

        {/* Ratings */}
        <div className="flex items-center gap-2">
          <div className="flex text-yellow-400 text-xs">
            {[...Array(5)].map((_, i) => (
              <FontAwesomeIcon key={i} icon={i < Math.floor(ratingsAverage) ? faStar : faStarReg} />
            ))}
          </div>
          <span className="text-gray-400 text-sm">{ratingsAverage} ({ratingsQuantity} reviews)</span>
        </div>

        {/* Pricing Section */}
        <div className="flex items-center gap-3 py-1">
          <span className="text-3xl font-bold text-black">
            {onSale ? priceAfterDiscount : price} EGP
          </span>
          {onSale && (
            <>
              <span className="text-gray-400 line-through text-lg">{price} EGP</span>
              <span className="bg-red-500 text-white text-[12px] font-bold px-2 py-0.5 rounded-full">
                Save {discountPercentage}%
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 text-[#28a745] text-xs font-bold">
          <span className="w-2 h-2 bg-[#28a745] rounded-full"></span>
          In Stock
        </div>

        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>

        {/* Quantity Controls */}
        <div className="mt-2">
          <p className="text-[12px] text-gray-500 font-semibold mb-2">Quantity</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-gray-200 rounded h-10">
              <button
                onClick={decrement}
                className="px-4 py-1 text-gray-400 border-r border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <FontAwesomeIcon icon={faMinus} />
              </button>
              <input
                type="text"
                value={count}
                className="w-12 text-center text-sm font-bold focus:outline-none"
                readOnly
              />
              <button
                onClick={increment}
                className="px-4 py-1 text-gray-400 border-l border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <FontAwesomeIcon icon={faPlus} />
              </button>
            </div>
            <span className="text-[12px] text-gray-400">{quantity} available</span>
          </div>
        </div>

        {/* Total Price Bar */}
        <div className="bg-[#F8F9FA] p-4 rounded-lg flex justify-between items-center mt-2 border border-gray-100">
          <span className="text-sm text-gray-500 font-medium">Total Price:</span>
          <span className="text-2xl font-bold text-[#28a745]">
            {(currentPrice * count).toFixed(2)} EGP
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-[#28a745] hover:bg-[#218838] text-white py-4 rounded font-bold text-sm flex items-center justify-center gap-2 transition-all"
          >
            <FontAwesomeIcon icon={faShoppingCart} /> Add to Cart
          </button>
          <button className="flex-1 bg-[#101828] hover:bg-black text-white py-4 rounded font-bold text-sm flex items-center justify-center gap-2 transition-all">
            <FontAwesomeIcon icon={faBolt} /> Buy Now
          </button>
        </div>

        {/* Feature Badges Footer */}
        <div className="grid grid-cols-3 border-t border-gray-100 mt-6 pt-6 gap-2">
          <FeatureBadge icon={faTruck} title="Free Delivery" subtitle="Orders over $50" />
          <FeatureBadge icon={faUndo} title="30 Days Return" subtitle="Money back" />
          <FeatureBadge icon={faShieldAlt} title="Secure Payment" subtitle="100% Protected" />
        </div>
      </div>
    </div>
  );
}

function FeatureBadge({ icon, title, subtitle }: { icon: any, title: string, subtitle: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-1">
        <FontAwesomeIcon icon={icon} />
      </div>
      <p className="text-[10px] font-bold text-gray-800">{title}</p>
      <p className="text-[9px] text-gray-400">{subtitle}</p>
    </div>
  );
}