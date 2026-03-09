import React from 'react'

export default function DealsBanner() {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 mb-10 justify-center items-center bg-white ">
      
      {/* Green Card - Organic Fruits */}
      <div className="relative overflow-hidden gap-3 w-full py-5 max-w-[500px] h-[240px] rounded-[2rem] p-8 text-white flex flex-col justify-between bg-gradient-to-r from-[#00A859] to-[#00703C]">
        {/* Decorative background circle */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold mb-4">
            <span>🔥</span> 
            <span className="uppercase tracking-wider">Deal of the Day</span>
          </div>
          <h2 className="text-3xl font-extrabold mb-1">Fresh Organic Fruits</h2>
          <p className="text-sm opacity-90 mb-4 font-medium">Get up to 40% off on selected organic fruits</p>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-black">40% OFF</span>
            <span className="text-[10px] opacity-80 uppercase font-bold tracking-tighter">
              Use code: <span className="underline">ORGANIC40</span>
            </span>
          </div>
        </div>

        <button className="relative  z-10 flex items-center gap-2 bg-white text-[#00A859] w-fit px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-50 transition-colors">
          Shop Now <span className="text-lg">→</span>
        </button>
      </div>

      {/* Orange Card - Exotic Vegetables */}
      <div className="relative overflow-hidden w-full py-5 max-w-[500px] h-[240px] rounded-[2rem] p-8 text-white flex flex-col gap-3 justify-between bg-gradient-to-r from-[#FF8C38] via-[#FF5F53] to-[#FF4275]">
        {/* Decorative background circle */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold mb-4">
            <span>✨</span> 
            <span className="uppercase tracking-wider">New Arrivals</span>
          </div>
          <h2 className="text-3xl font-extrabold mb-1">Exotic Vegetables</h2>
          <p className="text-sm opacity-90 mb-4 font-medium">Discover our latest collection of premium vegetables</p>
          <div className="flex items-center gap-2">
            <span className="text-3xl font-black">25% OFF</span>
            <span className="text-[10px] opacity-80 uppercase font-bold tracking-tighter">
              Use code: <span className="underline">FRESH25</span>
            </span>
          </div>
        </div>

        <button className="relative z-10 flex items-center gap-2 bg-white text-[#FF5F53] w-fit px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gray-50 transition-colors">
          Explore Now <span className="text-lg">→</span>
        </button>
      </div>

    </div>
  )
}
