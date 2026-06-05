import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { BINS, WASTE_ITEMS, AUDIO_MESSAGES } from '../data/gameData';
import DraggableWaste from '../components/DraggableWaste';
import DroppableBin from '../components/DroppableBin';
import Feedback from '../components/Feedback';
import { Star, Trophy, ArrowLeft } from 'lucide-react';
import React from 'react';

export default function GameScene() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const level = parseInt(searchParams.get('level') || '1');
  
  const { progress, recordAnswer, completeLevel, addBadge } = useGame();
  
  // Game state
  const [currentItems, setCurrentItems] = useState<typeof WASTE_ITEMS>([]);
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{
    show: boolean;
    isCorrect: boolean;
    message: string;
  }>({ show: false, isCorrect: false, message: '' });
  const [highlightedBin, setHighlightedBin] = useState<string | null>(null);

  // Initialize game items based on level
  useEffect(() => {
    const itemsPerLevel = level === 1 ? 5 : level === 2 ? 8 : 10;
    const shuffled = [...WASTE_ITEMS].sort(() => Math.random() - 0.5);
    setCurrentItems(shuffled.slice(0, itemsPerLevel));
  }, [level]);

  const handleDrop = (itemType: string, binType: string) => {
    const isCorrect = itemType === binType;
    
    recordAnswer(isCorrect);
    
    if (isCorrect) {
      const correctMessages = AUDIO_MESSAGES.correct;
      const message = correctMessages[Math.floor(Math.random() * correctMessages.length)];
      
      setFeedback({ show: true, isCorrect: true, message });
      setScore(score + 10);
      
      // Add completed item
      const item = currentItems.find(i => i.type === itemType && !completedItems.includes(i.id));
      if (item) {
        setCompletedItems([...completedItems, item.id]);
      }
    } else {
      const incorrectMessages = AUDIO_MESSAGES.incorrect;
      const message = incorrectMessages[Math.floor(Math.random() * incorrectMessages.length)];
      
      setFeedback({ show: true, isCorrect: false, message });
      setScore(Math.max(0, score - 3));
    }
  };

  const handleFeedbackComplete = () => {
    setFeedback({ ...feedback, show: false });
    
    // Check if level is complete
    if (completedItems.length + 1 >= currentItems.length) {
      setTimeout(() => {
        completeLevel(level, score);
        
        // Award badges
        if (score >= currentItems.length * 10) {
          addBadge('perfect-score');
        }
        if (level === 1) {
          addBadge('first-steps');
        }
        if (level === 3) {
          addBadge('eco-guardian');
        }
        
        navigate('/completion');
      }, 500);
    }
  };

  const remainingItems = currentItems.filter(item => !completedItems.includes(item.id));
  const currentItem = remainingItems[0];

  const handleBackToMissions = () => {
    navigate('/missions');
  };

  // Tutorial hint: highlight correct bin after 10 seconds of inactivity
  useEffect(() => {
    if (currentItem && !feedback.show) {
      const timer = setTimeout(() => {
        const correctBin = BINS.find(b => b.type === currentItem.type);
        if (correctBin) {
          setHighlightedBin(correctBin.id);
          setTimeout(() => setHighlightedBin(null), 3000);
        }
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, [currentItem, feedback.show]);

  if (!currentItem) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-400 via-cyan-300 to-blue-400 p-4 md:p-8 relative overflow-hidden">
      {/* Background decorations */}
      <motion.div
        className="absolute top-10 left-10 text-5xl opacity-50"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      >
        ♻️
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-20 text-5xl opacity-50"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      >
        🌍
      </motion.div>

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8 relative z-10">
        <div className="bg-white/90 backdrop-blur rounded-2xl p-4 md:p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handleBackToMissions}
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium"
            >
              <ArrowLeft className="w-6 h-6" />
              <span className="text-lg">Volver</span>
            </button>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Star className="w-8 h-8 text-yellow-500" />
                <span className="text-3xl font-bold text-gray-800">{score}</span>
              </div>

              <div className="flex items-center gap-2">
                <Trophy className="w-8 h-8 text-blue-500" />
                <span className="text-2xl font-medium text-gray-700">
                  Nivel {level}
                </span>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-green-400 to-blue-500 h-full rounded-full"
                initial={{ width: 0 }}
                animate={{
                  width: `${(completedItems.length / currentItems.length) * 100}%`,
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <p className="text-center mt-2 text-gray-700 font-medium">
              {completedItems.length} / {currentItems.length} completados
            </p>
          </div>
        </div>
      </div>

      {/* Game area */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Instruction */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
            ¿Dónde va este residuo?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 drop-shadow">
            Arrastra al contenedor correcto
          </p>
        </motion.div>

        {/* Draggable item area */}
        <div className="flex justify-center mb-12">
          <motion.div
            key={currentItem.id}
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 150 }}
          >
            <DraggableWaste item={currentItem} />
          </motion.div>
        </div>

        {/* Bins area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {BINS.map((bin, index) => (
            <motion.div
              key={bin.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <DroppableBin
                bin={bin}
                onDrop={handleDrop}
                isHighlighted={highlightedBin === bin.id}
              />
            </motion.div>
          ))}
        </div>

        {/* Hint text */}
        {highlightedBin && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-8 text-2xl font-bold text-yellow-300 drop-shadow-lg"
          >
            💡 ¡Mira el brillo! Este es el correcto
          </motion.p>
        )}
      </div>

      {/* Feedback overlay */}
      <Feedback
        show={feedback.show}
        isCorrect={feedback.isCorrect}
        message={feedback.message}
        onComplete={handleFeedbackComplete}
      />

      {/* Floating elements */}
      {['🌿', '🍃', '✨', '⭐'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl pointer-events-none opacity-40"
          style={{
            left: `${15 + i * 20}%`,
            bottom: `${10 + (i % 2) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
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
