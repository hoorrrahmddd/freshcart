'use client'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCreditCard, faWallet, faLock, faArrowLeft,
  faTruck, faUndo, faShieldAlt, faCheckCircle
} from '@fortawesome/free-solid-svg-icons';
import { faCcVisa, faCcMastercard } from '@fortawesome/free-brands-svg-icons';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { shippingAddressSchema } from '../schema/checkout.schema';
import { ShippingForm } from '../components/ShippingForm'
import PaymentMethod from '../components/PaymentMethod'

import { useAppDispatch, useAppSelector, AppState } from '../../../store/store';
import { createCashOrder, createOnlineOrder } from '../server/checkout.server';
import { resetCart } from '../../cart/store/cart.slice';
import { useRouter } from 'next/navigation';
import { ShippingAddressValues } from '../schema/checkout.schema';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function CheckoutScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { cartId, products, totalCartPrice, numOfCartItems } = useAppSelector((state: AppState) => state.cart);

  const { register, handleSubmit, formState: { errors } } = useForm<ShippingAddressValues>({
    defaultValues: { details: '', phone: '', city: '' },
    resolver: zodResolver(shippingAddressSchema),
    mode: 'onSubmit',
  });

  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");

  const onSubmit = async (values: ShippingAddressValues) => {
    if (!cartId) return;
    try {
      if (paymentMethod === "cash") {
        const data = await createCashOrder(cartId, values);
        if (data.status === "success") {
          toast.success("Order created successfully");
          dispatch(resetCart());
          router.push('/orders');
        }
      } else {
        const data = await createOnlineOrder(cartId, values);
        if (data.status === "success" && data.session?.url) {
          window.location.href = data.session.url;
        }
      }
    } catch (error) {
      console.error("Order creation failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-12 font-sans text-gray-800">
      {/* Header Section */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <span className="bg-green-600 text-white p-1.5 rounded-md text-xs">
              <FontAwesomeIcon icon={faShieldAlt} />
            </span>
            Complete Your Order
          </h1>
          <p className="text-gray-500 text-sm mt-1">Review your items and complete your purchase</p>
        </div>
        <button onClick={() => router.back()} className="text-green-600 hover:text-green-700 text-sm font-semibold transition-colors">
          <FontAwesomeIcon icon={faArrowLeft} className="mr-1" /> Back to Cart
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Inputs */}
        <div className="lg:col-span-2 space-y-6">
          <ShippingForm register={register} errors={errors} />
          <PaymentMethod
            selectedMethod={paymentMethod}
            changeMethod={setPaymentMethod} />
        </div>

        {/* Right Side: Summary Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 sticky top-8 overflow-hidden">
            {/* Summary Header */}
            <div className="bg-green-600 p-4 text-white flex justify-between items-center">
              <span className="font-semibold flex items-center gap-2 text-sm">
                <FontAwesomeIcon icon={faLock} className="text-xs" /> Order Summary
              </span>
              <span className="text-[10px] bg-green-700/50 px-2 py-0.5 rounded-full backdrop-blur-sm border border-white/10">
                {numOfCartItems} items
              </span>
            </div>

            {/* Products List */}
            <div className="p-4 space-y-4 max-h-[380px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200">
              {products.map((item) => (
                <div key={item._id} className="flex gap-3 border-b border-gray-50 pb-3 last:border-0 last:pb-0 group">
                  <div className="w-16 h-16 bg-gray-50 rounded-lg flex-shrink-0 overflow-hidden border border-gray-100 group-hover:border-green-200 transition-colors">
                    <img src={item.product.imageCover} alt={item.product.title} className="w-full h-full object-contain p-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] font-bold text-gray-800 leading-tight line-clamp-2 uppercase">
                      {item.product.title}
                    </h4>
                    <p className="text-[10px] text-gray-400 mt-1 font-medium">
                      {item.count} × <span className="text-gray-600">{item.price} EGP</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-gray-900">{(item.count * item.price).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Pricing Details */}
            <div className="p-4 bg-gray-50/50 border-t border-gray-100 space-y-3">
              <div className="flex justify-between text-xs font-medium text-gray-500">
                <span>Subtotal</span>
                <span className="text-gray-800 font-bold">{totalCartPrice.toLocaleString()} EGP</span>
              </div>
              <div className="flex justify-between text-xs font-medium">
                <span className="text-gray-500 flex items-center gap-2">
                  <FontAwesomeIcon icon={faTruck} className="text-[10px]" /> Shipping
                </span>
                <span className="text-green-600 font-black tracking-tight">FREE</span>
              </div>

              <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between items-end">
                <span className="text-sm font-bold text-gray-800 uppercase">Total</span>
                <div className="text-right">
                  <p className="text-2xl font-black text-green-600 leading-none">
                    {totalCartPrice.toLocaleString()}
                    <span className="text-[10px] ml-1 text-gray-400 uppercase">Egp</span>
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-green-100 transition-all hover:shadow-green-200 active:scale-[0.98] mt-4 uppercase text-xs tracking-widest"
              >
                <FontAwesomeIcon icon={faLock} className="text-[10px]" />
                Place Order
              </button>

              {/* Features Footer */}
              <div className="grid grid-cols-3 gap-1 pt-4 border-t mt-4 border-gray-200/50">
                <div className="flex flex-col items-center gap-1">
                  <FontAwesomeIcon icon={faShieldAlt} className="text-green-500 text-xs" />
                  <span className="text-[9px] font-bold text-gray-400 uppercase">Secure</span>
                </div>
                <div className="flex flex-col items-center gap-1 border-x border-gray-100">
                  <FontAwesomeIcon icon={faTruck} className="text-blue-500 text-xs" />
                  <span className="text-[9px] font-bold text-gray-400 uppercase">Fast</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <FontAwesomeIcon icon={faUndo} className="text-orange-500 text-xs" />
                  <span className="text-[9px] font-bold text-gray-400 uppercase">Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}