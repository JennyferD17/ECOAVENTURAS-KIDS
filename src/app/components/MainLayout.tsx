import React from 'react';
import { Outlet } from 'react-router';

/**
 * Layout principal con la autoría de Jennyfer Diaz Perez
 */
function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Aquí se renderizarán tus pantallas: Welcome, Avatar, Game, etc. */}
      <div className="flex-grow">
        <Outlet />
      </div>

      {/* Tu pie de página fijo */}
      <footer className="w-full py-4 bg-white/80 backdrop-blur-sm border-t border-gray-200 text-center">
        <p className="text-gray-800 font-bold text-sm tracking-wide">
          JENNYFER DIAZ PEREZ
        </p>
        <p className="text-gray-500 text-xs uppercase tracking-tighter">
          TICES — Universidad Pedagógica y Tecnológica de Colombia (UPTC) 2026
        </p>
      </footer>
    </div>
  );
}