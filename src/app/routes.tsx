import { createBrowserRouter, Outlet } from 'react-router';
import WelcomeScreen from './pages/WelcomeScreen';
import AvatarSelection from './pages/AvatarSelection';
import IntroAnimation from './pages/IntroAnimation';
import Tutorial from './pages/Tutorial';
import MissionMap from './pages/MissionMap';
import GameScene from './pages/GameScene';
import CompletionScreen from './pages/CompletionScreen';
import React from 'react';

// Definimos el molde (Layout) directamente aquí para evitar más errores
function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow">
        <Outlet />
      </div>
      <footer className="py-4 bg-white border-t border-gray-200 text-center">
        <p className="text-gray-900 font-bold text-sm">JENNYFER DIAZ PEREZ</p>
        <p className="text-gray-500 text-xs uppercase">
          TICES — UNIVERSIDAD PEDAGÓGICA Y TECNOLÓGICA DE COLOMBIA (UPTC) 2026
        </p>
      </footer>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { path: '/', Component: WelcomeScreen },
      { path: '/avatar-select', Component: AvatarSelection },
      { path: '/intro', Component: IntroAnimation },
      { path: '/tutorial', Component: Tutorial },
      { path: '/missions', Component: MissionMap },
      { path: '/game', Component: GameScene },
      { path: '/completion', Component: CompletionScreen },
    ],
  },
]);