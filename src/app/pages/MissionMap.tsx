import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { Lock, Star, CheckCircle, Play, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import StatsModal from '../components/StatsModal';
import React from 'react';

const MISSIONS = [
  {
    id: 1,
    name: 'Parque Central',
    description: 'Limpia el parque',
    difficulty: 'Fácil',
    items: 5,
    emoji: '🏞️',
  },
  {
    id: 2,
    name: 'Playa Dorada',
    description: 'Salva la playa',
    difficulty: 'Medio',
    items: 8,
    emoji: '🏖️',
  },
  {
    id: 3,
    name: 'Bosque Verde',
    description: 'Protege el bosque',
    difficulty: 'Avanzado',
    items: 10,
    emoji: '🌲',
  },
];

export default function MissionMap() {
  const navigate = useNavigate();
  const { progress } = useGame();
  const [showStats, setShowStats] = useState(false);

  const handleStartMission = (missionId: number) => {
    navigate(`/game?level=${missionId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-teal-300 to-green-400 p-8 overflow-hidden relative">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '50px 50px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Stats button */}
      <motion.button
        onClick={() => setShowStats(true)}
        className="absolute top-8 right-8 bg-white/90 hover:bg-white text-blue-600 font-bold py-3 px-6 rounded-full shadow-xl flex items-center gap-2 z-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <BarChart3 className="w-6 h-6" />
        <span className="text-lg">Stats</span>
      </motion.button>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-block text-7xl mb-4"
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            🗺️
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Mapa de Misiones
          </h1>
          <p className="text-2xl text-white opacity-90">
            Elige tu próxima aventura
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-white/90 backdrop-blur rounded-2xl p-6 mb-12 shadow-xl"
        >
          <div className="flex justify-around items-center flex-wrap gap-6">
            <div className="text-center">
              <Star className="w-10 h-10 text-yellow-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-800">{progress.totalScore}</p>
              <p className="text-lg text-gray-600">Puntos</p>
            </div>
            <div className="text-center">
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-800">{progress.completedLevels.length}</p>
              <p className="text-lg text-gray-600">Completadas</p>
            </div>
            <div className="text-center">
              <motion.div
                className="text-5xl mb-2"
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                🏆
              </motion.div>
              <p className="text-3xl font-bold text-gray-800">{progress.badges.length}</p>
              <p className="text-lg text-gray-600">Insignias</p>
            </div>
          </div>
        </motion.div>

        {/* Mission cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MISSIONS.map((mission, index) => {
            const isUnlocked = mission.id <= progress.currentLevel;
            const isCompleted = progress.completedLevels.includes(mission.id);

            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={isUnlocked ? { scale: 1.05, y: -10 } : {}}
                className="relative"
              >
                <div
                  className={`rounded-3xl p-8 shadow-2xl h-full flex flex-col ${
                    isUnlocked
                      ? 'bg-white cursor-pointer'
                      : 'bg-gray-300 opacity-60 cursor-not-allowed'
                  }`}
                  onClick={() => isUnlocked && handleStartMission(mission.id)}
                >
                  {/* Status badge */}
                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="absolute -top-4 -right-4 bg-green-500 rounded-full p-3 shadow-lg"
                    >
                      <CheckCircle className="w-8 h-8 text-white" />
                    </motion.div>
                  )}

                  {!isUnlocked && (
                    <div className="absolute -top-4 -right-4 bg-gray-600 rounded-full p-3 shadow-lg">
                      <Lock className="w-8 h-8 text-white" />
                    </div>
                  )}

                  {/* Emoji */}
                  <motion.div
                    className="text-8xl text-center mb-6"
                    animate={
                      isUnlocked
                        ? {
                            y: [0, -10, 0],
                            rotate: [0, 5, -5, 0],
                          }
                        : {}
                    }
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                  >
                    {mission.emoji}
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-gray-800">
                        Nivel {mission.id}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          mission.difficulty === 'Fácil'
                            ? 'bg-green-200 text-green-800'
                            : mission.difficulty === 'Medio'
                            ? 'bg-yellow-200 text-yellow-800'
                            : 'bg-red-200 text-red-800'
                        }`}
                      >
                        {mission.difficulty}
                      </span>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                      {mission.name}
                    </h2>

                    <p className="text-xl text-gray-600 mb-4">
                      {mission.description}
                    </p>

                    <div className="flex items-center gap-2 text-gray-700">
                      <span className="text-2xl">🗑️</span>
                      <span className="text-lg font-medium">
                        {mission.items} residuos
                      </span>
                    </div>
                  </div>

                  {/* Action button */}
                  {isUnlocked && (
                    <motion.button
                      className={`mt-6 w-full py-4 rounded-full font-bold text-xl flex items-center justify-center gap-3 ${
                        isCompleted
                          ? 'bg-gradient-to-r from-blue-400 to-purple-500 text-white'
                          : 'bg-gradient-to-r from-green-400 to-blue-500 text-white'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play className="w-6 h-6" />
                      {isCompleted ? 'Jugar de nuevo' : '¡Comenzar!'}
                    </motion.button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating elements */}
      {['🌟', '✨', '⭐', '💫'].map((star, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl pointer-events-none"
          style={{
            left: `${10 + i * 25}%`,
            top: `${15 + (i % 2) * 40}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {star}
        </motion.div>
      ))}

      {/* Stats modal */}
      <StatsModal isOpen={showStats} onClose={() => setShowStats(false)} />
    </div>
  );
}