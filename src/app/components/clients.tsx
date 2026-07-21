import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';

export function Clients() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const clients = [
    'Tata drink', 'Nutrilite', 'Sony music', 'Super live', 'Triller', 'Pokerbazzi',
    'Xnara', '1 Win', 'Parimatch', 'Agoda', 'City kart',
  ];

  return (
    <section ref={ref} className="py-24 bg-gray-70 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm uppercase tracking-wider text-pink-500 mb-4 font-semibold">Trusted By</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Leading Brands
            <br />
            <span className="text-gray-400">Worldwide</span>
          </h3>
        </motion.div>

        {/* Infinite Scrolling Clients */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10" />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex overflow-hidden"
          >
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="flex gap-16 pr-16"
            >
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-48 h-24 bg-white border border-gray-100 rounded-xl flex items-center justify-center group hover:border-pink-200 hover:shadow-lg transition-all duration-300"
                >
                  <span className="text-2xl font-bold text-gray-500 group-hover:text-pink-500 transition-colors">
                    {client}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
