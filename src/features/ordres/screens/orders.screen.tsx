import React from 'react'
import { getUserOrders } from '../server/orders.action';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBox, faBagShopping } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import OrderCard from '../commponents/OrderCard';
import { OrderResponse } from '../types/types.order'; 

export default async function OrdersScreen() {
  const orders: OrderResponse[] = await getUserOrders();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          {/* Green Icon Box */}
          <div className="bg-[#22c55e] w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-green-100">
            <FontAwesomeIcon icon={faBox} className="text-white text-xl" />
          </div>
          <h1 className="text-3xl font-bold text-[#1e293b] tracking-tight">
            My Orders
          </h1>
        </div>

        {/* Continue Shopping Link */}
        <Link 
          href="/shop" 
          className="flex items-center gap-2 text-[#22c55e] hover:opacity-80 transition-opacity font-semibold"
        >
          <FontAwesomeIcon icon={faBagShopping} className="text-xl" />
          <span className="text-[15px]">Continue Shopping</span>
        </Link>
      </div>

      {/* Orders List Container */}
      <div>
        {orders && orders.length > 0 ? (
          <div className="flex flex-col gap-4"> 
            {/* استخدمنا flex-col لأن الكروت واخدة عرض الشاشة تقريباً زي الصورة */}
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-2xl">
            <div className="mb-4 opacity-20">
               <FontAwesomeIcon icon={faBox} size="3x" />
            </div>
            <p className="text-slate-400 font-medium">No orders found yet.</p>
            <Link href="/shop" className="text-[#22c55e] underline mt-2 inline-block">
              Start shopping now
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}