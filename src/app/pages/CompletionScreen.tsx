import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { AVATARS, BADGES } from '../data/gameData';
import { Star, Trophy, Home, RotateCcw } from 'lucide-react';
import React from 'react';

export default function CompletionScreen() {
  const navigate = useNavigate();
  const { progress } = useGame();

  const avatar = AVATARS.find((a) => a.id === progress.avatar);
  const userBadges = BADGES.filter((b) => progress.badges.includes(b.id));

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-500 via-pink-400 to-yellow-400 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Confetti animation */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: -20,
            }}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{
              y: window.innerHeight + 20,
              opacity: [1, 1, 0],
              rotate: Math.random() * 720,
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
            }}
          >
            {['⭐', '✨', '🌟', '💫', '🎉', '🎊'][Math.floor(Math.random() * 6)]}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 150, delay: 0.2 }}
        className="bg-white rounded-3xl p-12 shadow-2xl max-w-4xl w-full relative z-10"
      >
        {/* Trophy animation */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
        >
          <motion.div
            className="text-9xl mb-4"
            animate={{
              rotate: [0, -10, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 0.5,
              repeat: 3,
            }}
          >
            🏆
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            ¡Felicidades!
          </h1>
          
          <motion.p
            className="text-3xl text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            ¡Completaste la misión, Guardián {avatar?.name}!
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl p-6 text-center">
            <Star className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
            <p className="text-4xl font-bold text-gray-800 mb-2">
              {progress.totalScore}
            </p>
            <p className="text-lg text-gray-700">Puntos Totales</p>
          </div>

          <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6 text-center">
            <Trophy className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <p className="text-4xl font-bold text-gray-800 mb-2">
              {progress.completedLevels.length}
            </p>
            <p className="text-lg text-gray-700">Niveles Completados</p>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6 text-center">
            <motion.div
              className="text-5xl mx-auto mb-3"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              ♻️
            </motion.div>
            <p className="text-4xl font-bold text-gray-800 mb-2">
              {progress.stats.correctAnswers}
            </p>
            <p className="text-lg text-gray-700">Respuestas Correctas</p>
          </div>
        </motion.div>

        {/* Badges earned */}
        {userBadges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="mb-8"
          >
            <h3 className="text-3xl font-bold text-gray-800 text-center mb-6">
              Insignias Ganadas
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {userBadges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    delay: 1.7 + index * 0.2,
                    type: 'spring',
                    stiffness: 200,
                  }}
                  className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 shadow-lg flex flex-col items-center"
                >
                  <span className="text-5xl mb-2">{badge.icon}</span>
                  <p className="text-lg font-bold text-gray-800 text-center">
                    {badge.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action buttons */}
        <motion.div
          className="flex flex-col md:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <motion.button
            onClick={() => navigate('/missions')}
            className="flex-1 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-6 px-8 rounded-full text-2xl shadow-xl flex items-center justify-center gap-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Home className="w-8 h-8" />
            Volver al Mapa
          </motion.button>

          <motion.button
            onClick={() => navigate('/')}
            className="flex-1 bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 text-white font-bold py-6 px-8 rounded-full text-2xl shadow-xl flex items-center justify-center gap-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw className="w-8 h-8" />
            Inicio
          </motion.button>
        </motion.div>

        {/* Encouraging message */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          <p className="text-2xl text-gray-700">
            ¡Eres un verdadero héroe del planeta! 🌍💚
          </p>
        </motion.div>
      </motion.div>

      {/* Floating avatar */}
      <motion.div
        className="absolute bottom-10 right-10 text-8xl"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1, type: 'spring', stiffness: 150 }}
      >
        <motion.span
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {avatar?.emoji || '⭐'}
        </motion.span>
      </motion.div>
    </div>
  );
}
