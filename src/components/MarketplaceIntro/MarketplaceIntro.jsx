import React from 'react';
import { Globe, Target, TrendingUp } from 'lucide-react';

const features = [
  {
    title: 'Our Goal',
    description:
      'To create a seamless, trusted, and efficient wholesale platform that empowers both suppliers and buyers globally.',
    icon: <Target className="w-8 h-8 text-white" />,
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    title: 'We Work Global',
    description:
      'Our network spans across continents, connecting manufacturers and distributors to international buyers.',
    icon: <Globe className="w-8 h-8 text-white" />,
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    title: 'Helping You Enhance Your Business',
    description:
      'With tools for logistics, bulk pricing, and secure transactions, we help you scale smarter and faster.',
    icon: <TrendingUp className="w-8 h-8 text-white" />,
    gradient: 'from-purple-500 to-pink-600',
  },
];

const MarketplaceIntro = () => {
  return (
    <section className="bg-gradient-to-br from-white via-sky-50 to-blue-100 py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto text-center space-y-14">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          The <span className="text-blue-600">B2B Marketplace</span> You Were Looking For
        </h2>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-lg rounded-2xl border border-blue-100 p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:ring-2 hover:ring-offset-2 hover:ring-blue-300"
            >
              {/* Icon Container */}
              <div
                className={`mb-5 w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br ${feature.gradient} shadow-lg`}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketplaceIntro;
