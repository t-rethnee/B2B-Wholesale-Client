import React from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { Users, Globe, PackageCheck } from 'lucide-react';

const stats = [
  {
    icon: <Users size={40} className="text-blue-600" />,
    value: 50000,
    suffix: '+',
    label: 'Traders Worldwide',
  },
  {
    icon: <Globe size={40} className="text-green-600" />,
    value: 120,
    label: 'Countries',
  },
  {
    icon: <PackageCheck size={40} className="text-rose-600" />,
    value: 10000,
    suffix: '+',
    label: 'Supplier Offers',
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

const GlobyStats = () => {
  return (
    <section className="bg-gradient-to-br from-white via-blue-50 to-slate-100 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title & Description */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
        >
          Globy in Numbers
        </motion.h2>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          custom={1}
          className="text-gray-600 max-w-2xl mx-auto text-lg md:text-xl mb-12"
        >
          Our global community is the key for any global trader to grow their business and build long-term relationships with their trading partners. Fuel your growth with Globy.
        </motion.p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              custom={index + 2}
            >
              <div className="mb-3">{item.icon}</div>
              <div className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-1">
                <CountUp end={item.value} duration={2.5} suffix={item.suffix || ''} />
              </div>
              <div className="text-gray-700 text-lg font-medium text-center">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobyStats;
