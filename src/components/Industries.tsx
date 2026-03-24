import { motion } from 'framer-motion';
import LucideIcon from './LucideIcon';
import { INDUSTRIES } from '../constants';

export default function Industries() {
  return (
    <section id="industries" className="py-32 bg-gray-50 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8CC63F 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-1.5 bg-primary-green/10 text-primary-green rounded-full text-sm font-bold tracking-wider uppercase">
              Sectors We Serve
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary-charcoal leading-tight">
              Tailored Solutions for <br />
              <span className="text-primary-green">Every Industry</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-2xl">
              Our expertise spans across diverse sectors, providing specialized facility management and manpower solutions that meet the unique demands of each industry.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INDUSTRIES.map((industry, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-primary-green group-hover:bg-primary-green group-hover:text-white transition-all duration-500 mb-8">
                <LucideIcon name={industry.icon} size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary-charcoal leading-tight group-hover:text-primary-green transition-colors">{industry.name}</h3>
              <div className="mt-4 w-8 h-1 bg-gray-100 group-hover:w-16 group-hover:bg-primary-green transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
