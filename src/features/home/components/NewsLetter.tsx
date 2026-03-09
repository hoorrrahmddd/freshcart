import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faLeaf, 
  faTruck, 
  faTag, 
  faArrowRight, 
  faMobileScreenButton, 
  faStar 
} from '@fortawesome/free-solid-svg-icons';
import { faApple, faGooglePlay } from '@fortawesome/free-brands-svg-icons';

export default function NewsLetter() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4 font-sans">
      {/* Main Container */}
      <div className="relative w-full max-w-5xl bg-[#f0faf7] rounded-[48px] p-6 md:p-12 flex flex-col md:flex-row gap-8 items-stretch shadow-sm">
        
        {/* Left Section: Newsletter */}
        <div className="flex-1 space-y-7">
          <div className="flex items-center gap-4">
            <div className="bg-[#00b074] w-12 h-12 flex items-center justify-center rounded-2xl shadow-lg shadow-[#00b074]/30">
              <FontAwesomeIcon icon={faEnvelope} className="text-white text-xl" />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 tracking-widest uppercase mb-1">Newsletter</p>
              <p className="text-xs text-gray-400 font-bold">50,000+ subscribers</p>
            </div>
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl md:text-[40px] font-extrabold text-[#1a2b3c] leading-tight">
              Get the Freshest Updates
            </h2>
            <h2 className="text-3xl md:text-[40px] font-extrabold text-[#00b074] leading-tight">
              Delivered Free
            </h2>
            <p className="text-gray-500 font-medium text-lg pt-2">
              Weekly recipes, seasonal offers & exclusive member perks.
            </p>
          </div>

          {/* Feature Tags */}
          <div className="flex flex-wrap gap-3">
            <FeatureTag icon={faLeaf} text="Fresh Picks Weekly" />
            <FeatureTag icon={faTruck} text="Free Delivery Codes" />
            <FeatureTag icon={faTag} text="Members-Only Deals" />
          </div>

          {/* Form */}
          <div className="pt-2">
            <form className="flex flex-col sm:flex-row gap-3 max-w-xl" >
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 px-6 py-4 rounded-[22px] bg-white border border-gray-100 focus:outline-none focus:ring-4 focus:ring-[#00b074]/10 transition-all"
              />
              <button className="bg-[#00b074] hover:bg-[#009663] text-white px-8 py-4 rounded-[22px] font-bold flex items-center justify-center gap-3 transition-all group">
                Subscribe
                <FontAwesomeIcon icon={faArrowRight} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            <p className="text-[11px] text-gray-400 mt-5 font-medium flex items-center gap-2">
              <span className="text-orange-400 text-lg">✦</span> Unsubscribe anytime. No spam, ever.
            </p>
          </div>
        </div>

        {/* Right Section: Mobile App Card */}
        <div className="w-full md:w-[380px] bg-[#111c26] rounded-[40px] p-8 md:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/5">
              <FontAwesomeIcon icon={faMobileScreenButton} className="text-[#00b074] text-xs" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#00b074]">Mobile App</span>
            </div>

            <h3 className="text-3xl font-bold leading-tight">Shop Faster on Our App</h3>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
              Get app-exclusive deals & 15% off your first order.
            </p>

            <div className="space-y-3">
              <AppButton icon={faApple} platform="App Store" />
              <AppButton icon={faGooglePlay} platform="Google Play" />
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 relative z-10">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-[10px]" />
              ))}
            </div>
            <span className="text-xs font-bold text-gray-400">4.9 · 100K+ downloads</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureTag({ icon, text }: { icon: any, text: string }) {
  return (
    <div className="flex items-center gap-2.5 bg-white px-5 py-2.5 rounded-full border border-gray-100 shadow-sm">
      <FontAwesomeIcon icon={icon} className="text-[#00b074] text-sm" />
      <span className="text-[13px] font-bold text-gray-600 leading-none">{text}</span>
    </div>
  );
}

function AppButton({ icon, platform }: { icon: any, platform: string }) {
  return (
    <button className="w-full flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 rounded-2xl transition-all group">
      <FontAwesomeIcon icon={icon} className="text-2xl opacity-90 group-hover:opacity-100" />
      <div className="text-left">
        <p className="text-[9px] uppercase font-bold text-gray-500 leading-tight">Download on</p>
        <p className="text-[15px] font-bold leading-tight">{platform}</p>
      </div>
    </button>
  );
}