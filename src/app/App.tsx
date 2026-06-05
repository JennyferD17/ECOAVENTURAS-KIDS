import { RouterProvider } from 'react-router';
import { router } from './routes';
import { GameProvider } from './context/GameContext';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import React from 'react';

/**
 * @file EcoAventura Kids
 * @author Jennyfer Diaz Perez
 * @institution UPTC 2026
 */

export default function App() {
  return (
    <GameProvider>
      <DndProvider backend={HTML5Backend}>
        <div className="min-h-screen flex flex-col">
          {/* El RouterProvider maneja el contenido principal */}
          <div className="flex-grow">
            <RouterProvider router={router} />
          </div>

          {/* Tu marca personal al final de todas las páginas */}
          <footer className="py-6 border-t border-gray-200 bg-white text-center">
            <p className="text-gray-800 font-bold uppercase tracking-wide text-sm">
              Jennyfer Diaz Perez
            </p>
            <p className="text-gray-500 text-xs mt-1">
              TICES — Universidad Pedagógica y Tecnológica de Colombia (UPTC) 2026
            </p>
          </footer>
        </div>
      </DndProvider>
    </GameProvider>
  );
}