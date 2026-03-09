import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faReceipt,
  faLocationDot,
  faClock,
  faPhone
} from '@fortawesome/free-solid-svg-icons';
import { OrderResponse } from '../types/types.order';

interface Props {
  order: OrderResponse;
}

export default function OrderDetails({ order }: Props) {
  const { cartItems, shippingAddress, totalOrderPrice, shippingPrice } = order;

  return (
    <div className="bg-gray-50/50 p-6 md:p-8 space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Order Items Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="bg-green-100 text-green-600 p-2 rounded-lg">
              <FontAwesomeIcon icon={faReceipt} className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-black text-gray-800 tracking-tight">Order Items</h2>
            <span className="ml-auto bg-gray-100 text-gray-500 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase">
              {cartItems.length} Products
            </span>
          </div>

          <div className="grid gap-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-50 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-16 h-20 object-contain rounded-lg bg-gray-50 p-1 group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-bold text-gray-800 text-sm line-clamp-2 max-w-[200px] md:max-w-md">
                      {item.product.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md">
                        {item.count} units
                      </span>
                      <span className="text-xs text-gray-400 font-medium">
                        {item.price.toLocaleString()} EGP / unit
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-gray-900 leading-tight">{(item.price * item.count).toLocaleString()}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">EGP</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Grid */}
        <div className="flex justify-between items-center gap-4">

          {/* Delivery Address Section */}
          <div className="bg-white w-full rounded-3xl p-4 border border-gray-100  hover:border-blue-100 transition-colors">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl flex items-center justify-center">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-800 leading-tight">Delivery Details</h3>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Where it's going</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-400 font-black uppercase">City</span>
                <p className="font-bold text-gray-800">{shippingAddress?.city}</p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-400 font-black uppercase">Address Line</span>
                <p className="text-gray-600 text-sm font-medium leading-relaxed">{shippingAddress?.details}</p>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100 mt-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-400">
                  <FontAwesomeIcon icon={faPhone} className="text-xs" />
                </div>
                <span className="text-sm font-extrabold text-gray-700 tracking-tight">{shippingAddress?.phone}</span>
              </div>
            </div>
          </div>

          {/* Order Summary Section */}
          <div className=" bg-white w-full rounded-3xl p-4 border border-gray-100  ">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white/10  p-3 rounded-2xl flex items-center justify-center">
                <FontAwesomeIcon icon={faClock} />
              </div>
              <div>
                <h3 className="text-lg font-black  leading-tight">Order Summary</h3>
                <p className="text-xs /40 font-bold uppercase tracking-wider">Bill breakdown</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center /60 font-medium text-sm">
                <span>Subtotal</span>
                <span className=" font-bold">{(totalOrderPrice - shippingPrice).toLocaleString()} EGP</span>
              </div>
              <div className="flex justify-between items-center /60 font-medium text-sm">
                <span>Shipping Fee</span>
                <span className={shippingPrice === 0 ? "text-green-400 font-black" : " font-bold"}>
                  {shippingPrice === 0 ? 'FREE DELIVERY' : `${shippingPrice} EGP`}
                </span>
              </div>

              <div className="border-t border-white/10 my-6 pt-2 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] /40 font-black uppercase tracking-[0.2em]">Total Amount</span>
                  <span className="text-3xl font-black  tracking-tighter">
                    {totalOrderPrice.toLocaleString()} <span className="text-sm font-bold text-green-400 ml-1">EGP</span>
                  </span>
                </div>
                <div className="bg-green-500 h-10 w-10 rounded-full flex items-center justify-center animate-pulse">
                  <FontAwesomeIcon icon={faReceipt} className=" text-sm" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}