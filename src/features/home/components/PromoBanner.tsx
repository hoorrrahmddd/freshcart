import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTruck, 
  faShieldHalved, 
  faArrowRotateLeft, 
  faHeadset 
} from '@fortawesome/free-solid-svg-icons';

export default function PromoBanner() {
  const features = [
    {
      title: "Free Shipping",
      desc: "On orders over 500 EGP",
      icon: faTruck,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Secure Payment",
      desc: "100% secure transactions",
      icon: faShieldHalved,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-50",
    },
    {
      title: "Easy Returns",
      desc: "14-day return policy",
      icon: faArrowRotateLeft,
      iconColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      title: "24/7 Support",
      desc: "Dedicated support team",
      icon: faHeadset,
      iconColor: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ];

  return (
    <section className="py-10 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, index) => (
          <div 
            key={index} 
            className="flex items-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md"
          >
            {/* Icon Circle */}
            <div className={`flex items-center justify-center w-14 h-14 rounded-full mr-4 shrink-0 ${item.bgColor}`}>
              <FontAwesomeIcon icon={item.icon} className={`text-xl ${item.iconColor}`} />
            </div>

            {/* Content */}
            <div className="flex flex-col">
              <span className="text-[#1a1c1e] font-bold text-[17px] leading-tight">
                {item.title}
              </span>
              <span className="text-gray-500 text-sm mt-1">
                {item.desc}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}