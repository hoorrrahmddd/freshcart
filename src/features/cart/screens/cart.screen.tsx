'use client'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCartShopping,
  faChevronLeft,
  faPlus,
  faMinus,
  faTrash,
  faTag,
  faLock,
  faTruck
} from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import { useAppSelector, useAppDispatch } from '@/src/store/store';
import { CartData } from '../types/cart.type'
import { removeProductFromCart, updateProductQuantity, clearCart } from '../server/cart.action';
import { setCartInfo, resetCart } from '../store/cart.slice';
import { useEffect } from 'react';
import Link from 'next/link';

export default function CartScreen({ info }: { info: CartData }) {
  const { numOfCartItems, products, totalCartPrice, isLoading, error } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (info) {
      dispatch(setCartInfo({
        status: 'success',
        numOfCartItems: info.products.length,
        cartId: info._id,
        data: info
      }));
    }
  }, [info, dispatch]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-red-500  px-4 text-center">
        <div>
          <p className="text-xl mb-4">Oops! Something went wrong.</p>
          <p className="text-sm bg-red-50 p-3 rounded-lg">{error}</p>
        </div>
      </div>
    );
  }

  const handelRemove = async (productId: string, title: string) => {
    const result = await Swal.fire({
      html: `
      <div class="text-center py-2">
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
          <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 mb-2">Remove Item?</h3>
        <p class="text-gray-500 text-sm leading-relaxed">
          Remove <span class="font-semibold text-gray-700">${title.slice(0, 40)}${title.length > 40 ? "..." : ""}</span>? 
          This action cannot be undone.
        </p>
      </div>`,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      customClass: {
        popup: "rounded-2xl shadow-2xl border-0 p-0",
        htmlContainer: "p-6 m-0",
        actions: "px-6 pb-6 pt-0 gap-3 flex flex-row-reverse justify-center",
        confirmButton: "bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-all",
        cancelButton: "bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-all"
      },
      buttonsStyling: false
    });

    if (result.isConfirmed) {
      try {
        const res = await removeProductFromCart({ productId });
        if (res.status === 'success') {
          dispatch(setCartInfo(res));
          Swal.fire({
            title: 'Deleted!',
            text: 'Item has been removed from your cart.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
          });
        }
      } catch (err) {
        Swal.fire('Error', 'Failed to remove item', 'error');
      }
    }
  };

  const handleUpdateCount = async (productId: string, count: number) => {
    if (count < 1) return;
    try {
      const res = await updateProductQuantity({ productId, count });
      if (res.status === 'success') {
        dispatch(setCartInfo(res));
      }
    } catch (err) {
      Swal.fire('Error', 'Failed to update quantity', 'error');
    }
  };

  const handleClearCart = async () => {
    const result = await Swal.fire({
      title: 'Clear Cart?',
      text: 'Are you sure you want to remove all items from your cart?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, clear it!',
      cancelButtonText: 'Cancel',
      customClass: {
        confirmButton: "bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-all mr-3",
        cancelButton: "bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-all"
      },
      buttonsStyling: false
    });

    if (result.isConfirmed) {
      try {
        const res = await clearCart();
        if (res.status === 'success' || res.message === 'success') {
          dispatch(resetCart());
          Swal.fire({
            title: 'Cleared!',
            text: 'Your cart is now empty.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
          });
        }
      } catch (err) {
        Swal.fire('Error', 'Failed to clear cart', 'error');
      }
    }
  };

  return (
    <div className="container p-4 md:p-8 font-sans text-gray-700 max-w-7xl mx-auto">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-6">
        Home / <span className="text-gray-800 font-medium">Shopping Cart</span>
      </nav>

      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-green-700 p-2 rounded-lg text-white">
          <FontAwesomeIcon icon={faCartShopping} className="text-2xl" />
        </div>
        <h1 className="text-3xl  text-gray-800">Shopping Cart</h1>
      </div>
      <p className="text-gray-600 mb-8">
        You have <span className="text-green-700 ">{numOfCartItems} {numOfCartItems === 1 || 0 ? 'item' : 'items'}</span> in your cart
      </p>

      {numOfCartItems === 0 || products?.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
            <FontAwesomeIcon icon={faCartShopping} size="2x" />
          </div>
          <h2 className="text-2xl  text-gray-800 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8 max-w-xs mx-auto">Looks like you haven't added anything to your cart yet. Start shopping and find something you love!</p>
          <button className="bg-green-700 text-white px-8 py-3 rounded-xl  hover:bg-green-800 transition-all shadow-lg shadow-green-700/20 active:scale-95">
            Explore Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Section: Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {products.map((item) => (
              <div key={item._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 relative flex flex-col md:flex-row items-center gap-6 group hover:border-green-100 transition-colors">
                {/* Product Image Container */}
                <div className="relative">
                  <div className="w-32 h-32 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 p-2 group-hover:bg-white transition-colors">
                    <img
                      src={item.product?.imageCover}
                      alt={item.product?.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  {item.product?.quantity > 0 && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 whitespace-nowrap shadow-sm">
                      In Stock
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="flex-1 space-y-2">
                  <h2 className="text-xl  text-gray-800 line-clamp-1 group-hover:text-green-700 transition-colors">{item.product?.title}</h2>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="bg-green-50 text-green-700 px-2 py-1 rounded-md font-medium">
                      {item.product?.category?.name}
                    </span>
                    <span className="text-gray-400">SKU: {item._id.slice(-6).toUpperCase()}</span>
                  </div>
                  <div className="mt-4">
                    <span className="text-lg  text-green-700">{item.price} EGP</span>
                    <span className="text-gray-400 text-sm ml-1 italic font-light text-opacity-50">per unit</span>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center border border-gray-200 rounded-xl p-1 bg-white shadow-sm">
                      <button
                        disabled={item.count === 1}
                        onClick={() => item.product && handleUpdateCount(item.product._id, item.count - 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-gray-400"
                      >
                        <FontAwesomeIcon icon={faMinus} size="sm" />
                      </button>
                      <span className="w-10 text-center  text-gray-800">{item.count}</span>
                      <button
                        onClick={() => item.product && handleUpdateCount(item.product._id, item.count + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm">
                        <FontAwesomeIcon icon={faPlus} size="sm" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Price & Delete */}
                <div className="text-right flex flex-col items-end gap-4 min-w-[120px]">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Total Price</p>
                    <p className="text-2xl font-medium text-gray-800">
                      {item.price * item.count} <span className="text-sm font-medium text-gray-500">EGP</span>
                    </p>
                  </div>
                  <button onClick={() => item.product && handelRemove(item.product._id, item.product.title)} className="bg-red-50 text-red-400 w-10 h-10 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all group-hover:shadow-md">
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              </div>
            ))}

            {/* Footer Actions */}
            <div className="flex justify-between items-center pt-4">
              <button className="text-green-700  flex items-center gap-2 hover:translate-x-[-4px] transition-transform">
                <FontAwesomeIcon icon={faChevronLeft} className="text-xs" />
                Continue Shopping
              </button>
              <button onClick={handleClearCart} className="text-gray-400 font-medium flex items-center gap-2 hover:text-red-500 transition-colors">
                <FontAwesomeIcon icon={faTrash} />
                Clear all items
              </button>
            </div>
          </div>

          {/* Right Section: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden sticky top-8">
              {/* Header */}
              <div className="bg-green-700 p-6 text-white">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                    <FontAwesomeIcon icon={faLock} className="text-sm" />
                  </div>
                  <h3 className=" text-xl">Order Summary</h3>
                </div>
                <p className="text-xs opacity-80 text-green-50 ml-11">{numOfCartItems} {numOfCartItems === 1 ? 'item' : 'items'} in your cart</p>
              </div>

              <div className="p-8 space-y-8">
                {/* Shipping Progress */}
                {totalCartPrice < 1000 && (
                  <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-100">
                    <div className="flex items-center gap-2 text-orange-600 text-sm  mb-3">
                      <FontAwesomeIcon icon={faTruck} />
                      <span>Free shipping at 1000 EGP</span>
                    </div>
                    <div className="w-full bg-orange-100 h-2.5 rounded-full overflow-hidden mb-2">
                      <div
                        className="bg-orange-400 h-full rounded-full shadow-inner transition-all duration-700 ease-out"
                        style={{ width: `${Math.min((totalCartPrice / 1000) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-[11px] text-orange-700/70 text-center">Add <span className="">{1000 - totalCartPrice} EGP</span> more to your cart</p>
                  </div>
                )}

                {/* Totals */}
                <div className="space-y-4">
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span className="text-gray-800">{totalCartPrice} EGP</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-medium border-b border-gray-50 pb-4">
                    <span>Shipping</span>
                    <span className={totalCartPrice >= 1000 ? "text-green-600 " : "text-gray-800"}>
                      {totalCartPrice >= 1000 ? 'FREE' : '50 EGP'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xl  text-gray-800">Grand Total</span>
                    <div className="text-right">
                      <span className="text-xl font-black text-green-700">
                        {totalCartPrice + (totalCartPrice >= 1000 ? 0 : 50)}
                      </span>
                      <span className="text-xs  text-gray-400 ml-1">EGP</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-2">
                  <button className="w-full border-2 border-dashed border-gray-200 py-3 rounded-lg text-gray-500  flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-green-200 hover:text-green-700 transition-all">
                    <FontAwesomeIcon icon={faTag} />
                    Apply Promo Code
                  </button>

                  <Link href={'/checkout'} className="w-full block">
                    <button className="w-full bg-green-700 text-white py-3 rounded-lg  text-lg flex items-center justify-center gap-3 hover:bg-green-800 
                    shadow-lg shadow-green-700/30 transition-all active:scale-[0.98] mt-4">
                      <FontAwesomeIcon icon={faLock} />
                      Secure Checkout
                    </button>
                  </Link>
                </div>

                {/* Trust badges */}
                <div className="flex justify-center gap-8 pt-4 border-t border-gray-50">
                  <div className="flex flex-col items-center gap-1.5 group">
                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-700 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <FontAwesomeIcon icon={faLock} className="text-xs" />
                    </div>
                    <span className="text-[9px] text-gray-400  uppercase tracking-widest text-center">Secure<br />Payment</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 group">
                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-700 group-hover:bg-green-700 group-hover:text-white transition-colors">
                      <FontAwesomeIcon icon={faTruck} className="text-xs" />
                    </div>
                    <span className="text-[9px] text-gray-400  uppercase tracking-widest text-center">Fast<br />Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}