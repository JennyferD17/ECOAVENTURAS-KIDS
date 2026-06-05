import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { X, BarChart3, Target, Award, TrendingUp } from 'lucide-react';
import React from 'react';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StatsModal({ isOpen, onClose }: StatsModalProps) {
  const { progress } = useGame();

  if (!isOpen) return null;

  const accuracy = progress.stats.totalAttempts > 0
    ? Math.round((progress.stats.correctAnswers / progress.stats.totalAttempts) * 100)
    : 0;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-3xl p-8 max-w-3xl w-full shadow-2xl"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-10 h-10 text-blue-600" />
            <h2 className="text-4xl font-bold text-gray-800">
              Estadísticas del Jugador
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Accuracy */}
          <motion.div
            className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-6"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Target className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-800">Precisión</h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-gray-800">{accuracy}%</span>
            </div>
          </motion.div>

          {/* Total attempts */}
          <motion.div
            className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-800">Intentos</h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-gray-800">
                {progress.stats.totalAttempts}
              </span>
            </div>
          </motion.div>

          {/* Correct answers */}
          <motion.div
            className="bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl p-6"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="text-3xl">✅</div>
              <h3 className="text-2xl font-bold text-gray-800">Correctas</h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-gray-800">
                {progress.stats.correctAnswers}
              </span>
            </div>
          </motion.div>

          {/* Incorrect answers */}
          <motion.div
            className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-6"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="text-3xl">❌</div>
              <h3 className="text-2xl font-bold text-gray-800">Incorrectas</h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-gray-800">
                {progress.stats.incorrectAnswers}
              </span>
            </div>
          </motion.div>

          {/* Total score */}
          <motion.div
            className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl p-6"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="text-3xl">⭐</div>
              <h3 className="text-2xl font-bold text-gray-800">Puntos</h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-gray-800">
                {progress.totalScore}
              </span>
            </div>
          </motion.div>

          {/* Badges */}
          <motion.div
            className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-6"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <Award className="w-8 h-8 text-purple-600" />
              <h3 className="text-2xl font-bold text-gray-800">Insignias</h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-gray-800">
                {progress.badges.length}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Progress bar */}
        <motion.div
          className="bg-gray-100 rounded-2xl p-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Progreso de Niveles
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="bg-gray-300 rounded-full h-6 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(progress.completedLevels.length / 3) * 100}%`,
                  }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </div>
            </div>
            <span className="text-2xl font-bold text-gray-700">
              {progress.completedLevels.length} / 3
            </span>
          </div>
        </motion.div>

        {/* Note for teachers */}
        <motion.div
          className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-xl p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-sm text-gray-700">
            <strong>Nota para docentes:</strong> Estos datos se almacenan localmente
            en el navegador del estudiante. Pueden ser utilizados para evaluación
            pedagógica y seguimiento del progreso del aprendizaje.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
