import { motion } from 'framer-motion';
import { Target, Rocket } from 'lucide-react';
import LucideIcon from './LucideIcon';
import { MISSION_ITEMS, VALUES, COMPANY_INFO } from '../constants';

export default function VisionMission() {
  return (
    <section className="bg-primary-charcoal py-32 text-white overflow-hidden relative">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-green/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-green/5 rounded-full blur-[120px] -ml-64 -mb-64" />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Vision & Values */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-primary-green font-bold text-xs tracking-widest uppercase">
                <Target size={16} />
                Our Vision
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                {COMPANY_INFO.vision}
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8"
            >
              {VALUES.map((value, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="text-primary-green">
                    <LucideIcon name={value.icon} size={20} />
                  </div>
                  <h4 className="font-bold text-lg">{value.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-primary-green font-bold text-xs tracking-widest uppercase">
              <Rocket size={16} />
              Our Mission
            </div>
            <div className="grid grid-cols-1 gap-6">
              {MISSION_ITEMS.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-6 p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 hover:border-primary-green/30 transition-all duration-300 group"
                >
                  <div className="p-4 bg-primary-green/10 rounded-2xl text-primary-green group-hover:bg-primary-green group-hover:text-white transition-colors">
                    <LucideIcon name={item.icon} size={24} />
                  </div>
                  <p className="text-xl font-medium leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
