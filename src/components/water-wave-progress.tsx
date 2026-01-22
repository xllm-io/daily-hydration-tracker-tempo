import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface WaterWaveProgressProps {
  percentage: number;
  currentAmount: number;
  goalAmount: number;
}

export function WaterWaveProgress({ percentage, currentAmount, goalAmount }: WaterWaveProgressProps) {
  const [displayPercentage, setDisplayPercentage] = useState(0);

  useEffect(() => {
    setDisplayPercentage(percentage);
  }, [percentage]);

  // Color transitions based on progress
  const getWaveColor = () => {
    if (percentage < 33) return 'from-[#D4F1F4] via-[#B8E8EC] to-[#9CD4D9]';
    if (percentage < 66) return 'from-[#8DD9DD] via-[#6BC9CE] to-[#4AB8BE]';
    return 'from-[#3AAEB4] via-[#29A4AA] to-[#00C9C8]';
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Container with soft neumorphic styling */}
      <div className="relative w-80 h-80 rounded-full overflow-hidden bg-[#F5F3EE] shadow-[8px_8px_20px_rgba(0,0,0,0.1),-8px_-8px_20px_rgba(255,255,255,0.9)]">
        {/* Animated wave fill */}
        <motion.div
          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-b ${getWaveColor()}`}
          initial={{ height: '0%' }}
          animate={{ height: `${displayPercentage}%` }}
          transition={{
            duration: 0.6,
            ease: [0.34, 1.56, 0.64, 1], // Elastic easing
          }}
        >
          {/* Wave animation effect */}
          <div className="absolute top-0 left-0 right-0 h-4 opacity-60">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </div>
          
          {/* Ripple effect */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-8"
            animate={{
              scaleX: [1, 1.02, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg viewBox="0 0 1200 60" className="w-full h-full">
              <path
                d="M0,30 Q300,10 600,30 T1200,30 L1200,60 L0,60 Z"
                fill="rgba(255, 255, 255, 0.2)"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
          <motion.div
            key={currentAmount}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <div className="font-['Outfit'] text-7xl font-semibold text-gray-800">
              {currentAmount}
            </div>
            <div className="font-['Manrope'] text-lg text-gray-500 mt-1">
              / {goalAmount}ml
            </div>
          </motion.div>
          
          <motion.div
            className="font-['Outfit'] text-3xl font-semibold text-gray-600 mt-4"
            key={displayPercentage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {Math.round(displayPercentage)}%
          </motion.div>
        </div>

        {/* Subtle noise texture overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>
    </div>
  );
}
