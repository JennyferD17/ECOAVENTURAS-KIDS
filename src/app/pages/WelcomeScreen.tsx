import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Play, Sparkles, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import StatsModal from '../components/StatsModal';
import React from 'react';

export default function WelcomeScreen() {
  const navigate = useNavigate();
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-green-300 to-green-500 flex flex-col items-center justify-center p-8 overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-10 left-10 text-6xl"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🌍
      </motion.div>
      
      <motion.div
        className="absolute top-20 right-20 text-5xl"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -10, 10, 0],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ♻️
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-20 text-5xl"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🌳
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-32 text-4xl"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        🦋
      </motion.div>

      {/* Stats button */}
      <motion.button
        onClick={() => setShowStats(true)}
        className="absolute top-8 right-8 bg-white/90 hover:bg-white text-blue-600 font-bold py-3 px-6 rounded-full shadow-xl flex items-center gap-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <BarChart3 className="w-6 h-6" />
        <span className="text-lg">Stats</span>
      </motion.button>

      {/* Main content */}
      <motion.div
        className="text-center z-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          className="mb-6"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Sparkles className="inline-block w-16 h-16 text-yellow-300 mb-4" />
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-lg"
          style={{ textShadow: '4px 4px 8px rgba(0,0,0,0.3)' }}
        >
          EcoAventura
        </motion.h1>
        
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-yellow-300 mb-12 drop-shadow-lg"
          style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.3)' }}
        >
          Kids
        </motion.h2>

        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <button
            onClick={() => navigate('/avatar-select')}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-bold py-8 px-16 rounded-full text-4xl shadow-2xl flex items-center gap-4 mx-auto transition-all duration-300 border-4 border-yellow-600"
            style={{ 
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            }}
          >
            <Play className="w-16 h-16 fill-current" />
            <span>¡JUGAR!</span>
          </button>
        </motion.div>

        <motion.p
          className="text-white text-2xl mt-8 opacity-90"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Conviértete en un Guardián del Planeta
        </motion.p>
      </motion.div>

      {/* Footer decorations */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 flex justify-around py-4"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        {['🌺', '🌼', '🌻', '🌸', '🌷'].map((flower, i) => (
          <motion.span
            key={i}
            className="text-4xl"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          >
            {flower}
          </motion.span>
        ))}
      </motion.div>

      {/* Stats modal */}
      <StatsModal isOpen={showStats} onClose={() => setShowStats(false)} />
    </div>
  );
}