import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle } from 'lucide-react';
import { useEffect } from 'react';
import React from 'react';

interface FeedbackProps {
  show: boolean;
  isCorrect: boolean;
  message: string;
  onComplete?: () => void;
}

export default function Feedback({ show, isCorrect, message, onComplete }: FeedbackProps) {
  useEffect(() => {
    if (show) {
      // Simulate audio feedback (in a real app, you would play actual audio files)
      const timer = setTimeout(() => {
        onComplete?.();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        >
          <motion.div
            className={`${
              isCorrect ? 'bg-green-500' : 'bg-orange-400'
            } rounded-3xl p-12 shadow-2xl text-white flex flex-col items-center gap-6`}
            animate={{
              rotate: [0, -5, 5, -5, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 0.5,
              repeat: 2,
            }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {isCorrect ? (
                <CheckCircle className="w-24 h-24" />
              ) : (
                <XCircle className="w-24 h-24" />
              )}
            </motion.div>

            <motion.p
              className="text-4xl font-bold text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {message}
            </motion.p>

            {/* Confetti for correct answers */}
            {isCorrect && (
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-3xl"
                    style={{
                      left: '50%',
                      top: '50%',
                    }}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{
                      scale: [0, 1, 1],
                      x: (Math.random() - 0.5) * 400,
                      y: (Math.random() - 0.5) * 400,
                      opacity: [1, 1, 0],
                      rotate: Math.random() * 360,
                    }}
                    transition={{
                      duration: 1.5,
                      ease: 'easeOut',
                    }}
                  >
                    {['⭐', '✨', '🌟', '💫'][Math.floor(Math.random() * 4)]}
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
