import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { AVATARS } from '../data/gameData';
import { Sparkles } from 'lucide-react';
import React from 'react';

export default function AvatarSelection() {
  const navigate = useNavigate();
  const { setAvatar } = useGame();

  const handleAvatarSelect = (avatarId: string) => {
    setAvatar(avatarId as any);
    navigate('/intro');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-400 via-pink-300 to-orange-300 flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <Sparkles className="inline-block w-12 h-12 text-yellow-300 mb-4" />
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          Elige tu Guardián
        </h1>
        <p className="text-2xl md:text-3xl text-white opacity-90">
          ¿Quién serás en esta aventura?
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {AVATARS.map((avatar, index) => (
          <motion.button
            key={avatar.id}
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{
              delay: index * 0.2,
              duration: 0.6,
              type: 'spring',
              stiffness: 200,
            }}
            whileHover={{ 
              scale: 1.1, 
              rotate: [0, -5, 5, -5, 0],
              transition: { duration: 0.5 }
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleAvatarSelect(avatar.id)}
            className="bg-white rounded-3xl p-8 shadow-2xl hover:shadow-yellow-400/50 transition-all duration-300 border-4 border-transparent hover:border-yellow-400 flex flex-col items-center gap-6"
          >
            <motion.div
              className="text-9xl"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.3,
                ease: 'easeInOut',
              }}
            >
              {avatar.emoji}
            </motion.div>
            
            <div className="text-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-2">
                {avatar.name}
              </h2>
              <p className="text-2xl text-gray-600">
                {avatar.description}
              </p>
            </div>

            <motion.div
              className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold py-3 px-8 rounded-full text-xl"
              whileHover={{ scale: 1.05 }}
            >
              ¡Seleccionar!
            </motion.div>
          </motion.button>
        ))}
      </div>

      <motion.div
        className="mt-12 flex gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {['🌿', '🍃', '🌱'].map((plant, i) => (
          <motion.span
            key={i}
            className="text-5xl"
            animate={{
              rotate: [0, 10, -10, 0],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            {plant}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
