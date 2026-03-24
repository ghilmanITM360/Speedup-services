import { motion } from 'framer-motion';
import LucideIcon from './LucideIcon';
import { COMPLIANCE_ITEMS } from '../constants';

export default function Compliance() {
  return (
    <section className="py-32 bg-primary-charcoal text-white relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-green/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <div className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 text-primary-green rounded-full text-sm font-bold tracking-wider uppercase">
            Legal & Safety
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">Compliance & <span className="text-primary-green">Excellence</span></h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Speedup Services operates with the highest standards of legal and safety compliance in Saudi Arabia, ensuring peace of mind for our partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPLIANCE_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="p-10 bg-white/5 rounded-[40px] border border-white/10 hover:bg-white/10 hover:border-primary-green/30 transition-all duration-500 group"
            >
              <div className="w-16 h-16 bg-primary-green/10 rounded-2xl flex items-center justify-center text-primary-green mb-8 group-hover:bg-primary-green group-hover:text-white transition-all duration-500">
                <LucideIcon name={item.icon} size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary-green transition-colors">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
