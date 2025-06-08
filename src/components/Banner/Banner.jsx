import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    title: 'Mega Deal on Electronics',
    description: 'Get up to 60% OFF on bulk orders of smartphones, tablets & accessories.',
    image: 'https://i.ibb.co/W4DCsSRD/Mega-Electronic-Day-Sale.png',
    bgColor: 'from-sky-500 to-indigo-600',
  },
  {
    title: 'Wholesale Fashion Fest',
    description: 'Flat 50% discount on apparel & accessories for resellers and retailers.',
    image: 'https://i.ibb.co/Tx7qHGBH/images.png',
    bgColor: 'from-rose-400 to-pink-500',
  },
  {
    title: 'Home Appliances Bonanza',
    description: 'Bulk deals on kitchen & home appliances. Save big on every unit!',
    image: 'https://i.ibb.co/GQL9TtYx/1060x450-New-year-Bonanza-1.jpg',
    bgColor: 'from-lime-300 to-emerald-400',
  },
];

const Banner = () => {
  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop
        className="w-full h-[400px] md:h-[500px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className={`h-full flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-10 bg-gradient-to-r ${slide.bgColor} text-white`}
            >
              <div className="w-full md:w-1/2 space-y-5 text-center md:text-left">
                <h2 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg tracking-tight">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-xl font-medium drop-shadow-sm">
                  {slide.description}
                </p>
                <button className="mt-3 bg-white text-gray-800 px-6 py-2.5 rounded-full shadow-md font-semibold hover:bg-gray-100 transition duration-200">
                  Shop Now
                </button>
              </div>
              <div className="hidden md:block md:w-1/2">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-auto object-contain rounded-xl shadow-2xl"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;
