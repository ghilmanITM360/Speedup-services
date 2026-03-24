import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'white';
}

const Logo = ({ className = "", variant = 'default' }: LogoProps) => {
  const textColor = variant === 'white' ? '#FFFFFF' : '#1A1A1A';
  const accentColor = '#8CC63F';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg 
        width="180" 
        height="60" 
        viewBox="0 0 180 60" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-full h-auto max-w-[180px]"
        aria-hidden="true"
      >
        {/* Speed in Main Color */}
        <text x="0" y="40" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="32" fill={textColor}>Speed</text>
        {/* Up in Green */}
        <text x="105" y="40" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="32" fill={accentColor}>Up</text>
        
        {/* Decorative elements */}
        <motion.g
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <rect x="85" y="25" width="4" height="6" fill={textColor} rx="1" />
          <rect x="92" y="20" width="4" height="11" fill={textColor} rx="1" />
          <rect x="99" y="15" width="4" height="16" fill={textColor} rx="1" />
          <path d="M106 10L111 0L116 10H106Z" fill={accentColor} />
          <rect x="109" y="10" width="4" height="15" fill={accentColor} rx="1" />
        </motion.g>

        {/* Services below */}
        <text x="85" y="55" fontFamily="Montserrat, sans-serif" fontWeight="500" fontSize="10" fill={textColor} letterSpacing="0.4em" opacity="0.6">SERVICES</text>
      </svg>
    </div>
  );
};

export default React.memo(Logo);
