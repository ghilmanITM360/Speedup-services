import { motion } from 'framer-motion';
import { STATS, COMPANY_INFO } from '../constants';

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(420px,0.98fr)] lg:gap-16 xl:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[640px] space-y-8 lg:max-w-[620px]"
          >
            <div className="space-y-5">
              <div className="inline-block rounded-full bg-primary-green/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-primary-green">
                Our Story
              </div>

              <h2 className="max-w-[12ch] text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-primary-charcoal sm:text-5xl lg:text-[4.25rem]">
                Excellence in Facility Management &{' '}
                <span className="text-primary-green">Manpower Solutions</span>
              </h2>

              <div className="max-w-[58ch] space-y-5 text-lg leading-[1.75] text-gray-600">
                {COMPANY_INFO.about.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid max-w-[540px] grid-cols-2 gap-x-10 gap-y-8 pt-3 sm:gap-x-14 sm:gap-y-10">
              {STATS.map((stat, idx) => (
                <div key={idx} className="space-y-1.5">
                  <p className="text-3xl font-bold tracking-[-0.03em] text-primary-charcoal sm:text-[2.2rem]">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium uppercase tracking-[0.16em] text-gray-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:ml-auto lg:w-full lg:max-w-[620px]"
          >
            <div className="relative z-10 overflow-hidden rounded-[32px] shadow-2xl sm:rounded-[36px] lg:rounded-[40px]">
              <div className="aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1200"
                  alt="Speedup Services Team Collaboration"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-charcoal/30 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-primary-green/15 blur-3xl sm:h-36 sm:w-36" />
            <div className="absolute -top-8 -right-6 h-24 w-24 rounded-full bg-primary-green/10 blur-3xl sm:h-32 sm:w-32" />

            <div className="absolute bottom-6 right-4 z-20 max-w-[220px] rounded-[28px] border border-gray-100 bg-white p-5 shadow-xl sm:bottom-8 sm:right-6 sm:p-6">
              <p className="mb-1 text-lg font-bold text-primary-green">Partners To Win</p>
              <p className="text-sm leading-relaxed text-gray-500">
                Our commitment to your success is unwavering.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}