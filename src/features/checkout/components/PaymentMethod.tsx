import React, { Dispatch, SetStateAction } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCreditCard,
  faWallet,
  faCheckCircle,
  faShieldAlt
} from '@fortawesome/free-solid-svg-icons';
import { faCcVisa, faCcMastercard } from '@fortawesome/free-brands-svg-icons';

interface PaymentMethodProps {
  selectedMethod: "cash" | "card";
  changeMethod: Dispatch<SetStateAction<"cash" | "card">>;
}

export default function PaymentMethod({ selectedMethod,changeMethod,}: PaymentMethodProps) {
  return (
    <section className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="bg-green-600 p-4 flex items-center gap-3 text-white">
        <FontAwesomeIcon icon={faCreditCard} />
        <h2 className="font-semibold">Payment Method</h2>
      </div>

      <div className="p-6 space-y-4">
        <p className="text-sm text-gray-600 mb-2">Choose how you'd like to pay</p>

        {/* Cash on Delivery */}
        <label
          onClick={() => changeMethod("cash")}
          className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${selectedMethod === "cash"
            ? "border-green-500 bg-green-50 shadow-sm"
            : "border-gray-100 hover:border-green-200"
            }`}
        >
          <div className="flex items-center gap-4">
            <div className={`${selectedMethod === "cash" ? "bg-green-600" : "bg-gray-200 text-gray-500"
              } text-white w-10 h-10 flex items-center justify-center rounded-lg text-lg transition-colors`}>
              <FontAwesomeIcon icon={faWallet} />
            </div>
            <div>
              <p className={`font-bold text-sm ${selectedMethod === "cash" ? "text-gray-800" : "text-gray-500"}`}>
                Cash on Delivery
              </p>
              <p className="text-[11px] text-gray-600">Pay when your order arrives at your doorstep</p>
            </div>
          </div>
          {selectedMethod === "cash" ? (
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-xl animate-in zoom-in-50 duration-200" />
          ) : (
            <div className="w-5 h-5 border-2 border-gray-200 rounded-full" />
          )}
        </label>

        {/* Pay Online - Card */}
        <label
          onClick={() => changeMethod("card")}
          className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${selectedMethod === "card"
            ? "border-green-500 bg-green-50 shadow-sm"
            : "border-gray-100 hover:border-green-200"
            }`}
        >
          <div className="flex items-center gap-4">
            <div className={`${selectedMethod === "card" ? "bg-green-600 text-white" : "bg-gray-100 text-gray-400"
              } w-10 h-10 flex items-center justify-center rounded-lg text-lg transition-colors`}>
              <FontAwesomeIcon icon={faCreditCard} />
            </div>
            <div>
              <p className={`font-bold text-sm ${selectedMethod === "card" ? "text-gray-800" : "text-gray-500"}`}>
                Credit / Debit Card
              </p>
              <div className="flex gap-2 mt-1">
                <FontAwesomeIcon icon={faCcVisa} className={selectedMethod === "card" ? "text-blue-600" : "text-gray-400"} />
                <FontAwesomeIcon icon={faCcMastercard} className={selectedMethod === "card" ? "text-red-500" : "text-gray-400"} />
              </div>
            </div>
          </div>
          {selectedMethod === "card" ? (
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-xl animate-in zoom-in-50 duration-200" />
          ) : (
            <div className="w-5 h-5 border-2 border-gray-200 rounded-full" />
          )}
        </label>

        {/* Secure & Encrypted Banner */}
        <div className="bg-green-50/50 p-3 rounded-lg flex items-center gap-3 mt-4 border border-green-100/50">
          <div className="text-green-600 text-sm">
            <FontAwesomeIcon icon={faShieldAlt} />
          </div>
          <div>
            <p className="text-green-800 font-bold text-[10px] uppercase tracking-wider">Secure & Encrypted</p>
            <p className="text-green-700 text-[10px]">Your payment info is protected with 256-bit SSL encryption</p>
          </div>
        </div>
      </div>
    </section>
  );
}