'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import homeSliderImage from '../../../assets/images/home-slider-1.png'; // adjust path
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

export default function Slider() {
  return (
    <section className="w-full relative group">
      <Swiper
        modules={[Navigation, Pagination , Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation={{ nextEl: '.custom-next', prevEl: '.custom-prev' }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-[50vh] min-h-[400px]"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src={homeSliderImage.src}
              alt="Fast & Free Delivery"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-green-400/70"></div>
            <div className="absolute inset-0 flex items-center z-10">
              <div className="text-left  text-white px-6 md:px-12 lg:px-20 max-w-3xl">
                <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-4xl font-bold mb-2 sm:mb-4">
                  Fast & Free Delivery
                </h2>
                <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 md:mb-8">
                  Same day delivery available
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="px-3 sm:px-6 py-2 sm:py-3 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 text-sm sm:text-base shadow-lg">
                    Order Now
                  </button>
                  <button className="px-5 sm:px-6 py-2 sm:py-3 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 text-sm sm:text-base">
                    Delivery Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src={homeSliderImage.src}
              alt="Premium Quality Guaranteed"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-green-400/70"></div>
            <div className="absolute inset-0 flex items-center z-10">
              <div className="text-left text-white px-6 md:px-12 lg:px-20 max-w-3xl">
                <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-4xl font-bold mb-2 sm:mb-4">
                  Premium Quality Guaranteed
                </h2>
                <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 md:mb-8">
                  Fresh from farm to your table
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="px-5 sm:px-6 py-2 sm:py-3 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 text-sm sm:text-base shadow-lg">
                    Shop Now
                  </button>
                  <button className="px-5 sm:px-6 py-2 sm:py-3 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 text-sm sm:text-base">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="relative w-full h-full">
            <img
              src={homeSliderImage.src}
              alt="Fresh Products Delivered to your Door"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-green-400/70"></div>
            <div className="absolute inset-0 flex items-center z-10">
              <div className="text-left text-white px-6 md:px-12 lg:px-20 max-w-3xl">
                <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-4xl font-bold mb-2 sm:mb-4">
                  Fresh Products Delivered to your Door
                </h2>
                <p className="text-base sm:text-lg md:text-xl mb-4 sm:mb-6 md:mb-8">
                  Get 20% off your first order
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  <button className="px-5 sm:px-6 py-2 sm:py-3 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 text-sm sm:text-base shadow-lg">
                    Shop Now
                  </button>
                  <button className="px-5 sm:px-6 py-2 sm:py-3 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 text-sm sm:text-base">
                    View Deals
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <button className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer bg-white hover:bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300" >
        <FontAwesomeIcon icon={faChevronLeft} className="text-lg text-green-400" />
      </button>
      <button
        className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-20 cursor-pointer bg-white hover:bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
      >
        <FontAwesomeIcon icon={faChevronRight} className="text-lg text-green-400" />
      </button>
    </section>
  );
}