import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import GradientAnimatedButton from './GradientAnimatedButton';
import { COMPANY_INFO } from '../constants';

// Inline noise texture to remove remote dependency
const NOISE_TEXTURE = "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E";

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  // Secondary floating blob springs
  const floatX = useMotionValue(0);
  const floatY = useMotionValue(0);
  const springFloatX = useSpring(floatX, { stiffness: 50 });
  const springFloatY = useSpring(floatY, { stiffness: 50 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 40;
    const y = (e.clientY / innerHeight - 0.5) * 40;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-20 bg-[#f3f4f1] overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#f3f4f1_0%,#eef1e9_60%,#e8ece3_100%)]" />

        {/* Animated Blobs */}
        <motion.div
          style={{ x: springX, y: springY }}
          className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(140,198,63,0.2)_0%,transparent_70%)] blur-[120px]"
        />

        <motion.div
          style={{ x: springFloatX, y: springFloatY }}
          animate={{ 
            y: [0, 50, 0], 
            x: [0, -40, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[10%] right-[20%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(140,198,63,0.15)_0%,transparent_75%)] blur-[100px]"
        />

        {/* Main brand shape */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute right-[-8%] top-1/2 -translate-y-1/2 h-[78vh] w-[52vw] min-w-[520px] max-w-[900px] rounded-l-[180px] rounded-tr-[40px] rounded-br-[40px] bg-[linear-gradient(135deg,#9ACD45_0%,#6F8E2E_30%,#3E4A2A_65%,#1A1A1A_100%)] shadow-[-30px_0_80px_rgba(26,26,26,0.15)]"
        />

        {/* Noise texture - Hardened with local data URI */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
          style={{ backgroundImage: `url("${NOISE_TEXTURE}")` }}
        />
      </div>

      {/* CONTENT */}
      <div className="section-container relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-primary-green text-sm uppercase tracking-[0.4em] mb-6 font-bold px-4 py-1 bg-primary-green/10 rounded-full">
              {COMPANY_INFO.name}
            </span>
            
            <h1 className="text-[#17181c] text-5xl sm:text-6xl md:text-8xl font-bold leading-[0.95] tracking-[-0.05em] mb-8">
              Integrated Facility <br />
              <span className="text-primary-green relative">
                Management
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.8, duration: 1 }}
                  className="absolute left-0 -bottom-2 h-2 bg-primary-green/20 blur-sm rounded-full"
                />
              </span>
            </h1>

            <p className="text-gray-600 text-lg sm:text-xl leading-relaxed max-w-2xl mb-12 font-medium">
              {COMPANY_INFO.tagline}
            </p>

            <div className="flex flex-wrap gap-6 items-center">
              <GradientAnimatedButton
                onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get a Quotation
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </GradientAnimatedButton>
              
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-gray-900 font-bold text-sm uppercase tracking-widest hover:text-primary-green transition-colors flex items-center gap-2 group"
              >
                Explore Services
                <span className="w-8 h-[1px] bg-gray-300 group-hover:w-12 group-hover:bg-primary-green transition-all" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default React.memo(Hero);
