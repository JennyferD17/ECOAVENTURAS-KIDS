import { useDrag } from 'react-dnd';
import { motion } from 'motion/react';
import { WasteItem } from '../data/gameData';

interface DraggableWasteProps {
  item: WasteItem;
  onDragStart?: () => void;
}

export default function DraggableWaste({ item, onDragStart }: DraggableWasteProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'WASTE',
    item: { id: item.id, type: item.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    end: () => onDragStart?.(),
  }));

  return (
    <motion.div
      ref={drag}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: isDragging ? 1.1 : 1, rotate: 0 }}
      whileHover={{ scale: 1.15, rotate: 5 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className={`cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <div className="bg-white rounded-2xl p-4 shadow-xl border-4 border-gray-200 hover:border-yellow-400 transition-all">
        <div className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-5xl">🗑️</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
