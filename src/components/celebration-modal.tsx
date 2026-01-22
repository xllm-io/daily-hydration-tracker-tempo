import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Trophy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from './ui/button';

interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  entryCount: number;
}

interface Confetti {
  id: number;
  x: number;
  delay: number;
  duration: number;
  color: string;
}

export function CelebrationModal({
  isOpen,
  onClose,
  totalAmount,
  entryCount,
}: CelebrationModalProps) {
  const [confetti, setConfetti] = useState<Confetti[]>([]);

  useEffect(() => {
    if (isOpen) {
      const colors = ['#00C9C8', '#3AAEB4', '#D4F1F4', '#8DD9DD', '#4AB8BE'];
      const newConfetti = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setConfetti(newConfetti);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-gradient-radial from-teal-900/60 via-teal-800/40 to-transparent backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Confetti */}
          <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
            {confetti.map((piece) => (
              <motion.div
                key={piece.id}
                initial={{ y: '-10%', x: `${piece.x}%`, opacity: 1, scale: 1, rotate: 0 }}
                animate={{
                  y: '110%',
                  opacity: [1, 1, 0],
                  scale: [1, 0.8, 0.6],
                  rotate: 360 * 3,
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  ease: 'linear',
                }}
                className="absolute w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: piece.color,
                  boxShadow: `0 0 8px ${piece.color}`,
                }}
              />
            ))}
          </div>

          {/* Modal */}
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 300,
              mass: 0.8,
            }}
            className="fixed bottom-0 left-0 right-0 z-50 mx-auto max-w-lg"
          >
            <div className="bg-[#F5F3EE] rounded-t-[2rem] p-8 shadow-[0_-8px_32px_rgba(0,0,0,0.2)]
                          relative overflow-hidden">
              {/* Gradient background decoration */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#3AAEB4] via-[#00C9C8] to-[#3AAEB4]" />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/50 
                         flex items-center justify-center hover:bg-white/70 transition-colors
                         shadow-[2px_2px_6px_rgba(0,0,0,0.1)]"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>

              {/* Trophy icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: 'spring',
                  damping: 15,
                  stiffness: 200,
                  delay: 0.2,
                }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#3AAEB4] to-[#00C9C8]
                         flex items-center justify-center shadow-[4px_4px_16px_rgba(0,201,200,0.4)]"
              >
                <Trophy className="w-10 h-10 text-white" />
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-['Outfit'] font-extrabold text-5xl text-center text-gray-800 mb-4"
              >
                Goal Reached!
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-['Manrope'] text-lg text-center text-gray-600 mb-8"
              >
                You've successfully stayed hydrated today! 🎉
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-white/60 rounded-2xl p-6 mb-6 
                         shadow-[inset_2px_2px_8px_rgba(0,0,0,0.06),inset_-2px_-2px_8px_rgba(255,255,255,0.9)]"
              >
                <div className="flex items-center justify-around">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Droplets className="w-5 h-5 text-[#00C9C8]" />
                      <div className="font-['Outfit'] font-bold text-3xl text-gray-800">
                        {totalAmount}
                      </div>
                    </div>
                    <div className="font-['Manrope'] text-sm text-gray-500">
                      ml consumed
                    </div>
                  </div>
                  <div className="w-px h-12 bg-gray-300" />
                  <div className="text-center">
                    <div className="font-['Outfit'] font-bold text-3xl text-gray-800 mb-2">
                      {entryCount}
                    </div>
                    <div className="font-['Manrope'] text-sm text-gray-500">
                      drinks logged
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Action button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button
                  onClick={onClose}
                  className="w-full bg-gradient-to-r from-[#3AAEB4] to-[#00C9C8] text-white 
                           font-['Outfit'] font-semibold text-lg py-6 rounded-2xl
                           shadow-[4px_4px_16px_rgba(0,201,200,0.3)] 
                           hover:shadow-[6px_6px_20px_rgba(0,201,200,0.4)]
                           hover:from-[#29A4AA] hover:to-[#00B5B4] 
                           transition-all duration-300"
                >
                  Continue Tracking
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
