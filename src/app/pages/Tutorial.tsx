import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { BINS } from '../data/gameData';
import { Sparkles, ArrowRight } from 'lucide-react';
import React from 'react';

export default function Tutorial() {
  const navigate = useNavigate();
  const { completeTutorial } = useGame();
  const [currentBin, setCurrentBin] = useState(0);

  const handleNext = () => {
    if (currentBin < BINS.length - 1) {
      setCurrentBin(currentBin + 1);
    } else {
      completeTutorial();
      navigate('/missions');
    }
  };

  const bin = BINS[currentBin];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-400 to-cyan-300 flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-8"
      >
        <Sparkles className="inline-block w-12 h-12 text-yellow-300 mb-4 animate-pulse" />
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Aprende los Colores
        </h1>
        <p className="text-2xl text-white">
          Paso {currentBin + 1} de {BINS.length}
        </p>
      </motion.div>

      <motion.div
        key={currentBin}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 150 }}
        className="bg-white rounded-3xl p-12 shadow-2xl max-w-4xl w-full"
      >
        {/* Bin visualization */}
        <motion.div
          className="flex flex-col items-center mb-8"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <motion.div
            className={`w-48 h-64 ${bin.bgColor} ${bin.borderColor} border-8 rounded-2xl shadow-xl relative overflow-hidden`}
            whileHover={{ scale: 1.05 }}
          >
            {/* Bin lid */}
            <div className={`absolute top-0 left-0 right-0 h-12 ${bin.bgColor} opacity-80 border-b-4 ${bin.borderColor}`} />
            
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.div>
          
          <motion.div
            className={`mt-4 text-6xl font-bold ${
              bin.id === 'white' ? 'text-gray-800' : bin.id === 'green' ? 'text-green-600' : 'text-gray-900'
            }`}
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            {bin.label}
          </motion.div>
        </motion.div>

        {/* Description */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            {bin.description}
          </h2>
          
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 mt-6">
            <p className="text-2xl text-gray-700 font-medium mb-4">
              Aquí van:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {bin.examples.map((example, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.2 }}
                  className="bg-white rounded-xl px-6 py-3 shadow-lg"
                >
                  <span className="text-2xl font-medium text-gray-800">
                    {example}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Next button */}
        <motion.button
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-6 px-8 rounded-full text-3xl shadow-xl flex items-center justify-center gap-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {currentBin < BINS.length - 1 ? (
            <>
              Siguiente
              <ArrowRight className="w-10 h-10" />
            </>
          ) : (
            <>
              ¡Entendido!
              <Sparkles className="w-10 h-10" />
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Progress dots */}
      <div className="flex gap-3 mt-8">
        {BINS.map((_, index) => (
          <motion.div
            key={index}
            className={`w-5 h-5 rounded-full ${
              index === currentBin ? 'bg-yellow-400' : 'bg-white/50'
            }`}
            animate={{
              scale: index === currentBin ? 1.3 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>

      {/* Floating decorations */}
      {['🌿', '♻️', '🌎'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-6xl pointer-events-none"
          style={{
            left: `${20 + i * 30}%`,
            top: `${20 + i * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  );
}
