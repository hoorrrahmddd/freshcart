'use client';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { OrderResponse } from '../types/types.order';
import {
  faClock,
  faCalendarAlt,
  faBoxOpen,
  faExpand,
  faChevronDown,
  faCircleCheck,
  faTruck,
  faMoneyBillWave,
  faCreditCard,
  faChevronUp
} from '@fortawesome/free-solid-svg-icons';
import OrderDetails from './OrderDetails';

interface Props {
  order: OrderResponse;
}

export default function OrderCard({ order }: Props) {
  const [isOpen, setIsOpen] = React.useState(false);
  const firstItem = order.cartItems[0];
  const extraItemsCount = order.cartItems.length - 1;

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  function getStatus() {
    if (order.isDelivered) {
      return {
        label: "Delivered",
        icon: faCircleCheck,
        colors: {
          background: "bg-green-100",
          text: "text-green-600",
          border: "border-green-300"
        }
      };
    }
    if (order.isPaid) {
      return {
        label: "On the way",
        icon: faTruck,
        colors: {
          background: "bg-blue-100",
          text: "text-blue-600",
          border: "border-blue-300"
        }
      };
    }
    return {
      label: "Processing",
      icon: faClock,
      colors: {
        background: "bg-orange-100",
        text: "text-orange-600",
        border: 'border-orange-300'
      }
    };
  }

  const status = getStatus();
  const isCash = order.paymentMethodType === 'cash';

  return (
    <div className={`bg-white border ${isOpen ? 'border-green-400 ring-2 ring-green-50' : 'border-gray-100'} rounded-2xl mb-4 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md`}>
      <div className="p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-start gap-5 w-full">
          {/* Product Image Stack */}
          <div className="relative flex-shrink-0">
            <div className="w-24 h-24 bg-[#F9FAFB] rounded-xl flex items-center justify-center border border-gray-100 overflow-hidden shadow-sm">
              <img
                src={firstItem?.product.imageCover}
                alt={firstItem?.product.title}
                className="w-full h-full object-contain p-2 hover:scale-110 transition-transform"
              />
            </div>
            {extraItemsCount > 0 && (
              <div className="absolute -top-2 -right-2 bg-[#1A1C1E] text-white text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white shadow-sm z-10">
                +{extraItemsCount}
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="flex flex-col gap-2 flex-grow">
            {/* Status & Payment Row */}
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 ${status.colors.background} ${status.colors.text} px-3 py-1 rounded-full w-fit border ${status.colors.border}`}>
                <FontAwesomeIcon icon={status.icon} className="text-[10px]" />
                <span className="text-[10px] font-bold tracking-wider uppercase">
                  {status.label}
                </span>
              </div>

              {isCash && (
                <div className="flex items-center gap-1.5 bg-gray-50 text-gray-500 px-3 py-1 rounded-full border border-gray-200">
                  <FontAwesomeIcon icon={faMoneyBillWave} className="text-[10px]" />
                  <span className="text-[10px] font-bold tracking-wider uppercase">Cash</span>
                </div>
              )}
            </div>

            {/* ID */}
            <div className="flex items-center gap-2">
              <h3 className="text-gray-900 font-extrabold text-xl tracking-tight">
                #{order.id || order._id.slice(-5)}
              </h3>
            </div>

            {/* Metadata Row */}
            <div className="flex flex-wrap items-center gap-5 text-gray-400 text-[13px] font-medium">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCalendarAlt} className="text-xs" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faBoxOpen} className="text-xs" />
                <span>{order.cartItems.length} {order.cartItems.length === 1 ? 'item' : 'items'}</span>
              </div>
            </div>

            {/* Price */}
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-black text-green-600">
                {order.totalOrderPrice.toLocaleString()}
              </span>
              <span className="text-[11px] font-black text-green-600 uppercase">EGP</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-3 self-stretch md:w-auto w-full">
          <button className="hidden md:flex items-center justify-center w-10 h-10 hover:bg-gray-50 text-gray-400 rounded-xl border border-gray-100 transition-colors">
            <FontAwesomeIcon icon={faExpand} className="text-sm" />
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col items-center justify-center gap-1 group w-full md:w-auto min-w-[120px]"
          >
            {!isCash && (
              <div className="text-green-600 mb-1 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faCreditCard} className="text-lg" />
              </div>
            )}
            <div className="flex items-center justify-center gap-2 bg-[#F3F4F6] text-[#4B5563] px-5 py-2.5 rounded-xl text-sm font-extrabold hover:bg-green-600  transition-all w-full">
              {isOpen ? 'Close' : 'Details'}
              <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} className={`text-[10px] transition-transform ${isOpen ? 'rotate-0' : 'rotate-0'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Expanded Content */}
     {isOpen && (
  <div className="border-t border-gray-100">
    <OrderDetails order={order} />
  </div>
)}
    </div>
  );
}