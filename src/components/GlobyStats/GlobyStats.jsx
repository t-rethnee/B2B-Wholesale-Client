import React from 'react';
import { Users, Globe, PackageCheck } from 'lucide-react';

// Simulating CountUp animation with React state
const CountUp = ({ end, duration, suffix = '' }) => {
  const [count, setCount] = React.useState(0);
  
  React.useEffect(() => {
    let start = 0;
    const increment = end / (duration * 60); // 60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    
    return () => clearInterval(timer);
  }, [end, duration]);
  
  return <span>{count.toLocaleString()}{suffix}</span>;
};

const stats = [
  {
    icon: <Users size={28} />,
    iconBg: 'bg-gradient-to-br from-teal-50 to-cyan-100',
    iconColor: 'text-teal-600',
    value: 50000,
    suffix: '+',
    label: 'Traders Worldwide',
    cardBg: 'bg-gradient-to-br from-teal-50/30 to-cyan-50/50',
    borderColor: 'border-teal-100/50',
  },
  {
    icon: <Globe size={28} />,
    iconBg: 'bg-gradient-to-br from-emerald-50 to-green-100',
    iconColor: 'text-emerald-600',
    value: 120,
    label: 'Countries',
    cardBg: 'bg-gradient-to-br from-emerald-50/30 to-green-50/50',
    borderColor: 'border-emerald-100/50',
  },
  {
    icon: <PackageCheck size={28} />,
    iconBg: 'bg-gradient-to-br from-violet-50 to-purple-100',
    iconColor: 'text-violet-600',
    value: 10000,
    suffix: '+',
    label: 'Supplier Offers',
    cardBg: 'bg-gradient-to-br from-violet-50/30 to-purple-50/50',
    borderColor: 'border-violet-100/50',
  },
];

const GlobyStats = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-stone-50 to-neutral-100 py-24 px-6 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-teal-200/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-violet-200/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-200/10 rounded-full blur-2xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto text-center">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-slate-700 via-stone-600 to-slate-800 bg-clip-text text-transparent mb-6 leading-tight">
            Globy in Numbers
          </h2>
          
          <p className="text-slate-600 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed font-light">
            Fuel your growth with Globy's global community, built for traders looking to scale and create lasting partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`group relative ${item.cardBg} backdrop-blur-sm rounded-3xl p-8 lg:p-10 border ${item.borderColor} hover:border-white/60 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-slate-200/50`}
            >
              {/* Floating icon container */}
              <div className="relative mb-8">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${item.iconBg} ${item.iconColor} rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-500 group-hover:shadow-xl`}>
                  {item.icon}
                </div>
                
                {/* Subtle glow effect */}
                <div className={`absolute inset-0 w-16 h-16 ${item.iconBg} rounded-2xl blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-500`}></div>
              </div>
              
              {/* Counter */}
              <div className="mb-4">
                <div className="text-4xl lg:text-5xl font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors duration-300">
                  <CountUp end={item.value} duration={8} suffix={item.suffix || ''} />
                </div>
              </div>
              
              {/* Label */}
              <div className="text-slate-600 text-base lg:text-lg font-medium group-hover:text-slate-700 transition-colors duration-300">
                {item.label}
              </div>
              
              {/* Subtle border glow on hover */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
        
        {/* Bottom decorative line */}
        <div className="mt-20 flex justify-center">
          <div className="w-24 h-1 bg-gradient-to-r from-teal-300 via-emerald-300 to-violet-300 rounded-full opacity-60"></div>
        </div>
      </div>
    </section>
  );
};

export default GlobyStats;