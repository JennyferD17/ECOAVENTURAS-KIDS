import { useDrop } from 'react-dnd';
import { motion } from 'motion/react';
import { BinType } from '../data/gameData';

interface DroppableBinProps {
  bin: BinType;
  onDrop: (itemType: string, binType: string) => void;
  isHighlighted?: boolean;
}

export default function DroppableBin({ bin, onDrop, isHighlighted }: DroppableBinProps) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'WASTE',
    drop: (item: { id: string; type: string }) => {
      onDrop(item.type, bin.type);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));

  const isActive = isOver && canDrop;

  return (
    <motion.div
      ref={drop}
      initial={{ scale: 0, y: 50 }}
      animate={{
        scale: isActive ? 1.1 : isHighlighted ? 1.05 : 1,
        y: 0,
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="flex flex-col items-center"
    >
      <motion.div
        className={`w-32 h-48 md:w-40 md:h-56 ${bin.bgColor} ${bin.borderColor} border-8 rounded-2xl shadow-2xl relative overflow-hidden ${
          isActive ? 'ring-8 ring-yellow-400 ring-offset-4' : ''
        } ${isHighlighted ? 'ring-4 ring-yellow-300 ring-offset-2 animate-pulse' : ''}`}
        animate={
          isHighlighted
            ? {
                y: [0, -10, 0],
              }
            : {}
        }
        transition={{
          duration: 1,
          repeat: isHighlighted ? Infinity : 0,
        }}
      >
        {/* Bin lid */}
        <div className={`absolute top-0 left-0 right-0 h-10 ${bin.bgColor} opacity-80 border-b-4 ${bin.borderColor}`} />

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"
          animate={{
            opacity: isActive ? [0.3, 0.8, 0.3] : 0.3,
          }}
          transition={{
            duration: 0.5,
            repeat: isActive ? Infinity : 0,
          }}
        />

        {/* Drop indicator */}
        {isActive && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <div className="text-6xl">✓</div>
          </motion.div>
        )}
      </motion.div>

      {/* Label */}
      <motion.div
        className={`mt-4 px-6 py-2 rounded-full font-bold text-xl shadow-lg ${
          bin.id === 'white'
            ? 'bg-white text-gray-800 border-2 border-gray-300'
            : bin.id === 'green'
            ? 'bg-green-500 text-white'
            : 'bg-gray-800 text-white'
        }`}
        animate={
          isHighlighted
            ? {
                scale: [1, 1.1, 1],
              }
            : {}
        }
        transition={{
          duration: 0.5,
          repeat: isHighlighted ? Infinity : 0,
        }}
      >
        {bin.label}
      </motion.div>
    </motion.div>
  );
}
