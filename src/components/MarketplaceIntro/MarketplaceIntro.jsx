import React from 'react';
import { Globe, Target, TrendingUp } from 'lucide-react';

const features = [
  {
    title: 'Our Goal',
    description:
      'To create a seamless, trusted, and efficient wholesale platform that empowers both suppliers and buyers globally.',
    icon: <Target className="w-8 h-8" />,
    gradient: 'from-violet-600 via-purple-600 to-blue-600',
    shadowColor: 'shadow-violet-500/25',
    glowColor: 'group-hover:shadow-violet-500/40',
  },
  {
    title: 'We Work Global',
    description:
      'Our network spans across continents, connecting manufacturers and distributors to international buyers.',
    icon: <Globe className="w-8 h-8" />,
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    shadowColor: 'shadow-emerald-500/25',
    glowColor: 'group-hover:shadow-emerald-500/40',
  },
  {
    title: 'Helping You Enhance Your Business',
    description:
      'With tools for logistics, bulk pricing, and secure transactions, we help you scale smarter and faster.',
    icon: <TrendingUp className="w-8 h-8" />,
    gradient: 'from-pink-500 via-rose-500 to-orange-500',
    shadowColor: 'shadow-pink-500/25',
    glowColor: 'group-hover:shadow-pink-500/40',
  },
];

const MarketplaceIntro = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4 md:px-8 lg:px-16 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Grid Pattern Overlay */}
      {/* Grid Pattern Overlay */}
<div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22m36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>


      <div className="relative max-w-7xl mx-auto text-center space-y-16">
        {/* Enhanced Title with Glow Effect */}
        <div className="space-y-6">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-cyan-200 leading-tight">
            The <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">B2B Marketplace</span>
            <br />
            You Were Looking For
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* Enhanced Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 ${feature.shadowColor} shadow-2xl ${feature.glowColor} hover:shadow-2xl hover:border-white/20`}
              style={{
                animationDelay: `${index * 200}ms`,
                animation: 'fadeInUp 0.8s ease-out forwards',
              }}
            >
              {/* Glassmorphism Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl"></div>
              
              {/* Icon Container with Enhanced Gradient */}
              <div className="relative mb-6">
                <div
                  className={`w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                >
                  <div className="text-white filter drop-shadow-lg">
                    {feature.icon}
                  </div>
                </div>
                {/* Glow Effect for Icon */}
                <div className={`absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300`}></div>
              </div>

              {/* Content */}
              <div className="relative space-y-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed text-sm transition-colors duration-300 group-hover:text-gray-200">
                  {feature.description}
                </p>
              </div>

              {/* Hover Effect Lines */}
              
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent transition-all duration-500 group-hover:w-full"></div>
            </div>
          ))}
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-violet-400 rounded-full opacity-60 animate-bounce"></div>
        <div className="absolute top-32 right-20 w-2 h-2 bg-cyan-400 rounded-full opacity-60 animate-bounce delay-300"></div>
        <div className="absolute bottom-40 left-20 w-4 h-4 bg-pink-400 rounded-full opacity-60 animate-bounce delay-700"></div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default MarketplaceIntro;