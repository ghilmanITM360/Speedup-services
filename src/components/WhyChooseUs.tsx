import { motion } from 'framer-motion';
import LucideIcon from './LucideIcon';
import { REASONS } from '../constants';

export default function WhyChooseUs() {
  return (
    <section className="py-32 bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 bg-primary-green/10 text-primary-green rounded-full text-sm font-bold tracking-wider uppercase">
                Why Speedup
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary-charcoal leading-tight">
                The Preferred Choice for <br />
                <span className="text-primary-green">Reliable Services</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed max-w-xl">
                We are committed to delivering excellence through our core values of reliability, quality, and compliance. Our client-centric approach ensures your operations run smoothly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {REASONS.map((reason) => (
                <div key={reason.title} className="space-y-3 group">
                  <div className="w-12 h-12 bg-primary-green/10 rounded-xl flex items-center justify-center text-primary-green group-hover:bg-primary-green group-hover:text-white transition-all duration-300">
                    <LucideIcon name={reason.icon} size={24} />
                  </div>
                  <h4 className="font-bold text-primary-charcoal">{reason.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{reason.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6 items-start"
          >
            <div className="space-y-6">
              <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
                <img
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
                  alt="Electrical Maintenance Professional"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="aspect-square rounded-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
                <img
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800"
                  alt="Commercial Cleaning Services"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="aspect-square rounded-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
                <img
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
                  alt="Efficient Warehouse Operations"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
                  alt="Building Maintenance Team"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}