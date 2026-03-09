import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faMapMarkerAlt, faPhone, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import { FieldErrors, UseFormRegister } from 'react-hook-form';
import { ShippingAddressValues } from '../schema/checkout.schema';

interface ShippingFormProps {
  register: UseFormRegister<ShippingAddressValues>;
  errors: FieldErrors<ShippingAddressValues>;
}

export function ShippingForm({ register, errors }: ShippingFormProps) {
  return (
    <section className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
    
      <div className="bg-[#1a8944] p-4 flex items-center gap-3 text-white">
        <FontAwesomeIcon icon={faHome} className="text-sm" />
        <h2 className="font-semibold text-sm md:text-base">Shipping Address</h2>
      </div>

      <div className="p-6 space-y-6">
        <p className="text-sm text-gray-500 font-medium">Where should we deliver your order?</p>

        {/* Blue Info Box */}
        <div className="bg-[#f0f7ff] border border-[#e0efff] p-4 rounded-xl flex gap-3 items-center">
          <div className="bg-[#0052cc] text-white w-5 h-5 flex items-center justify-center rounded-full text-[10px]">
            <FontAwesomeIcon icon={faInfoCircle} />
          </div>
          <div className="flex flex-col">
            <p className="text-[#0042a5] font-bold text-xs">Delivery Information</p>
            <p className="text-[#0052cc] text-[11px]">Please ensure your address is accurate for smooth delivery</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          {/* City Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700">
              City <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FontAwesomeIcon icon={faHome} className="text-gray-400 text-xs group-focus-within:text-[#1a8944]" />
              </div>
              <input
                {...register('city')}
                type="text"
                placeholder="e.g. Cairo, Alexandria, Giza"
                className={`block w-full pl-10 pr-3 py-3 bg-[#fcfcfc] border ${errors.city ? 'border-red-500' : 'border-gray-200'} rounded-lg text-sm focus:ring-1 focus:ring-[#1a8944] focus:border-[#1a8944] transition-all outline-none`}
              />
            </div>
            {errors.city && <p className="text-red-500 text-[10px] mt-1">{errors.city.message}</p>}
          </div>

          {/* Street Address Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700">
              Street Address <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              <div className="absolute left-3 top-3.5 pointer-events-none">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-gray-400 text-xs group-focus-within:text-[#1a8944]" />
              </div>
              <textarea
                {...register('details')}
                rows={3}
                placeholder="Street name, building number, floor, apartment..."
                className={`block w-full pl-10 pr-3 py-3 bg-[#fcfcfc] border ${errors.details ? 'border-red-500' : 'border-gray-200'} rounded-lg text-sm focus:ring-1 focus:ring-[#1a8944] focus:border-[#1a8944] transition-all outline-none resize-none`}
              />
            </div>
            {errors.details && <p className="text-red-500 text-[10px] mt-1">{errors.details.message}</p>}
          </div>

          {/* Phone Number Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FontAwesomeIcon icon={faPhone} className="text-gray-400 text-xs group-focus-within:text-[#1a8944]" />
              </div>
              <input
                {...register('phone')}
                type="tel"
                placeholder="01xxxxxxxxx"
                className={`block w-full pl-10 pr-24 py-3 bg-[#fcfcfc] border ${errors.phone ? 'border-red-500' : 'border-gray-200'} rounded-lg text-sm focus:ring-1 focus:ring-[#1a8944] focus:border-[#1a8944] transition-all outline-none`}
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <span className="text-[10px] text-gray-400">Egyptian numbers only</span>
              </div>
            </div>
            {errors.phone && <p className="text-red-500 text-[10px] mt-1">{errors.phone.message}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
