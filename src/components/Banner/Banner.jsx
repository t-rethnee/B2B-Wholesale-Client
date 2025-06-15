import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const slides = [
  {
    title: 'Premium Electronics Collection',
    subtitle: 'Tech Paradise',
    description: 'Discover cutting-edge technology with up to 60% OFF on bulk orders. Premium smartphones, tablets & accessories await.',
    image: 'https://i.ibb.co/pjLt1T9v/banner.jpg',
    bgGradient: 'from-slate-50 via-blue-50 to-indigo-100',
    accentColor: 'from-blue-400 to-indigo-500',
    textColor: 'text-slate-800',
    subtitleColor: 'text-blue-600'
  },
  {
    title: 'Fashion Forward Collection',
    subtitle: 'Style Sanctuary',
    description: 'Elevate your wardrobe with our curated fashion collection. Flat 50% discount on premium apparel & accessories.',
    image: 'https://i.ibb.co/YBLk6yQ3/Fashion-Apparel-3.jpg',
    bgGradient: 'from-rose-50 via-pink-50 to-purple-100',
    accentColor: 'from-rose-400 to-purple-500',
    textColor: 'text-slate-800',
    subtitleColor: 'text-rose-600'
  },
  {
    title: 'Home & Living Essentials',
    subtitle: 'Comfort Zone',
    description: 'Transform your space with premium home appliances. Exclusive bulk deals on kitchen & living essentials.',
    image: 'https://i.ibb.co/VcGCQP7F/electronics.jpg',
    bgGradient: 'from-emerald-50 via-teal-50 to-cyan-100',
    accentColor: 'from-emerald-400 to-teal-500',
    textColor: 'text-slate-800',
    subtitleColor: 'text-emerald-600'
  },
];

const Banner = () => {
  return (
    <div className="w-full relative h-[650px] md:h-[750px] overflow-hidden">
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-rose-200/30 to-pink-200/30 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-10 w-28 h-28 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-full blur-lg animate-pulse delay-500"></div>
      </div>

      <Swiper
        speed={1200}
        effect="fade"
        fadeEffect={{
          crossFade: true
        }}
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        navigation={{
          nextEl: '.custom-next',
          prevEl: '.custom-prev',
        }}
        pagination={{
          clickable: true,
          renderBullet: (index, className) => {
            return `<span class="${className} !w-3 !h-3 !mx-2 !bg-white/40 !opacity-100 hover:!bg-white/80 transition-all duration-300 backdrop-blur-sm border border-white/20"></span>`;
          },
        }}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} className="relative">
            {/* Main background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.bgGradient}`} />
            
            {/* Animated pattern overlay */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 20% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), 
                                 radial-gradient(circle at 80% 80%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
                                 radial-gradient(circle at 40% 40%, rgba(120, 219, 226, 0.3) 0%, transparent 50%)`,
                backgroundSize: '800px 800px, 600px 600px, 400px 400px',
                animation: 'float 20s ease-in-out infinite'
              }} />
            </div>
            
            <div className="relative h-full flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 lg:px-20 py-16 z-10">
              {/* Content Section */}
              <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
                {/* Floating badge */}
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg">
                  <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse"></div>
                  <span className={`text-sm font-semibold ${slide.subtitleColor}`}>
                    {slide.subtitle}
                  </span>
                </div>
                
                {/* Main title with enhanced typography */}
                <div className="space-y-4">
                  <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black ${slide.textColor} leading-tight`}>
                    <span className="block">{slide.title.split(' ')[0]}</span>
                    <span className={`block bg-gradient-to-r ${slide.accentColor} bg-clip-text text-transparent`}>
                      {slide.title.split(' ').slice(1).join(' ')}
                    </span>
                  </h1>
                </div>
                
                {/* Description with better spacing */}
                <p className={`text-xl md:text-2xl ${slide.textColor}/70 max-w-2xl font-light leading-relaxed`}>
                  {slide.description}
                </p>
                
                {/* Enhanced CTA buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <button className={`group relative px-10 py-4 bg-gradient-to-r ${slide.accentColor} text-white rounded-2xl font-bold shadow-xl transition-all duration-500 hover:shadow-2xl hover:scale-105 overflow-hidden`}>
                    <span className="relative z-10">Explore Collection</span>
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                  </button>
                  <button className={`px-10 py-4 rounded-2xl font-bold ${slide.textColor} border-2 border-current/20 hover:border-current/40 transition-all duration-300 hover:bg-white/10 backdrop-blur-sm`}>
                    View Details
                  </button>
                </div>
              </div>
              
              {/* Image section with enhanced effects */}
              <div className="w-full lg:w-1/2 relative h-[350px] lg:h-[500px] mt-12 lg:mt-0">
                {/* Image container with floating effect */}
                <div className="relative h-full w-full">
                  <div className="absolute inset-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-6 h-[calc(100%-48px)] w-[calc(100%-48px)] object-contain object-center drop-shadow-2xl"
                  />
                  
                  {/* Floating elements around image */}
                  <div className={`absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r ${slide.accentColor} rounded-full shadow-lg animate-bounce delay-100`}></div>
                  <div className={`absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r ${slide.accentColor} rounded-full shadow-lg animate-bounce delay-300`}></div>
                  <div className={`absolute top-1/2 -right-2 w-4 h-4 bg-gradient-to-r ${slide.accentColor} rounded-full shadow-lg animate-bounce delay-500`}></div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        
        {/* Elegant navigation arrows */}
        <div className="custom-prev absolute left-6 top-1/2 z-20 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center shadow-xl transition-all duration-300 hover:bg-white/30 hover:scale-110 cursor-pointer group">
          <svg className="w-6 h-6 text-slate-700 group-hover:text-slate-900 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </div>
        <div className="custom-next absolute right-6 top-1/2 z-20 -translate-y-1/2 w-14 h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center shadow-xl transition-all duration-300 hover:bg-white/30 hover:scale-110 cursor-pointer group">
          <svg className="w-6 h-6 text-slate-700 group-hover:text-slate-900 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </Swiper>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(2deg); }
          66% { transform: translateY(-10px) rotate(-1deg); }
        }
      `}</style>
    </div>
  );
};

export default Banner;