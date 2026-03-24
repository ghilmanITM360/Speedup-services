import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../constants';

export default function Services() {
  const [activeTab, setActiveTab] = useState<string>(SERVICES[0].id);

  const activeService = useMemo(() => 
    SERVICES.find(s => s.id === activeTab) || SERVICES[0],
    [activeTab]
  );

  if (!activeService) return null;

  return (
    <section id="services" className="relative bg-[#f3f4f1] py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-primary-green/10 blur-[120px] top-20 left-[-120px]" />
        <div className="absolute w-[400px] h-[400px] bg-primary-green/10 blur-[100px] bottom-0 right-[-100px]" />
      </div>

      <div className="section-container relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Our Specialized Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg"
          >
            We provide tailored solutions to meet the diverse needs of businesses across Saudi Arabia.
          </motion.p>
        </div>

        {/* PREMIUM TABS */}
        <div className="flex justify-center mb-14">
          <div className="flex flex-wrap justify-center gap-3 bg-white/60 backdrop-blur-xl p-2 rounded-3xl md:rounded-full shadow-lg border border-white/40">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className="relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
              >
                {activeTab === service.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary-green rounded-full shadow-lg shadow-primary-green/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                <span className={`relative z-10 ${
                  activeTab === service.id ? 'text-white' : 'text-gray-600 hover:text-primary-green'
                }`}>
                  {service.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className={`grid grid-cols-1 ${
              activeService.subcategories.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl mx-auto'
            } gap-8`}>

              {activeService.subcategories.map((sub) => (
                <motion.div
                  key={sub.id}
                  whileHover={{ y: -8 }}
                  className="relative p-8 md:p-10 rounded-[32px] bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl overflow-hidden group"
                >
                  {/* Subtle gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <h3 className="text-2xl font-bold mb-8 text-primary-charcoal flex items-center gap-3">
                    <span className="w-2 h-8 bg-primary-green rounded-full" />
                    {sub.name}
                  </h3>

                  <ul className={`grid ${
                    sub.items.length > 6 ? 'sm:grid-cols-2' : 'grid-cols-1'
                  } gap-5`}>
                    {sub.items.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-start gap-3 text-gray-600 group/item"
                      >
                        <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-primary-green/10 flex items-center justify-center mt-0.5 group-hover/item:bg-primary-green group-hover/item:text-white transition-colors duration-300">
                          <CheckCircle2 size={14} className="text-primary-green group-hover/item:text-white transition-colors" />
                        </span>
                        <span className="text-sm md:text-base leading-tight group-hover/item:text-primary-charcoal transition-colors">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
