import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useGame } from '../context/GameContext';
import { AVATARS } from '../data/gameData';
import React from 'react';

const STORY_SLIDES = [
  {
    emoji: '🏞️',
    text: 'Había una vez un hermoso parque donde todos los animales vivían felices...',
  },
  {
    emoji: '😢',
    text: 'Pero un día, el parque se llenó de basura y los animales se pusieron muy tristes.',
  },
  {
    emoji: '🌍',
    text: '¡El planeta necesita ayuda! La basura debe ir en el lugar correcto.',
  },
  {
    emoji: '⭐',
    text: '¡TÚ serás el Guardián que salvará el parque! ¿Estás listo?',
  },
];

export default function IntroAnimation() {
  const navigate = useNavigate();
  const { progress } = useGame();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const avatar = AVATARS.find((a) => a.id === progress.avatar);

  useEffect(() => {
    if (currentSlide < STORY_SLIDES.length - 1) {
      const timer = setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
      }, 4000); // 4 seconds per slide

      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setIsComplete(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [currentSlide]);

  const handleSkip = () => {
    navigate('/tutorial');
  };

  if (isComplete) {
    return (
      <motion.div
        className="min-h-screen bg-gradient-to-b from-blue-900 to-purple-900 flex flex-col items-center justify-center p-8"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-center"
        >
          <motion.div
            className="text-9xl mb-8"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 1.5,
              ease: 'easeInOut',
            }}
          >
            {avatar?.emoji || '⭐'}
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-8">
            ¡Guardián {avatar?.name}!
          </h1>

          <motion.button
            onClick={handleSkip}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold py-6 px-12 rounded-full text-3xl shadow-2xl"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            ¡Comenzar Entrenamiento!
          </motion.button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-600 to-green-600 flex flex-col items-center justify-center p-8 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          <motion.div
            className="text-9xl mb-8"
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {STORY_SLIDES[currentSlide].emoji}
          </motion.div>

          <motion.div
            className="bg-white/90 backdrop-blur rounded-3xl p-12 shadow-2xl"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-3xl md:text-4xl text-gray-800 leading-relaxed font-medium">
              {STORY_SLIDES[currentSlide].text}
            </p>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Progress indicators */}
      <div className="absolute bottom-24 flex gap-4">
        {STORY_SLIDES.map((_, index) => (
          <motion.div
            key={index}
            className={`w-4 h-4 rounded-full ${
              index === currentSlide ? 'bg-yellow-400' : 'bg-white/50'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: index === currentSlide ? 1.2 : 1 }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      {/* Skip button */}
      <motion.button
        onClick={handleSkip}
        className="absolute top-8 right-8 bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-8 rounded-full text-xl backdrop-blur"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Saltar →
      </motion.button>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 left-20 text-6xl"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        ✨
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-32 text-6xl"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🌟
      </motion.div>
    </div>
  );
}
