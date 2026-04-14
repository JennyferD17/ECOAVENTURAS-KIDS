import { createBrowserRouter } from 'react-router';
import WelcomeScreen from './pages/WelcomeScreen';
import AvatarSelection from './pages/AvatarSelection';
import IntroAnimation from './pages/IntroAnimation';
import Tutorial from './pages/Tutorial';
import MissionMap from './pages/MissionMap';
import GameScene from './pages/GameScene';
import CompletionScreen from './pages/CompletionScreen';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: WelcomeScreen,
  },
  {
    path: '/avatar-select',
    Component: AvatarSelection,
  },
  {
    path: '/intro',
    Component: IntroAnimation,
  },
  {
    path: '/tutorial',
    Component: Tutorial,
  },
  {
    path: '/missions',
    Component: MissionMap,
  },
  {
    path: '/game',
    Component: GameScene,
  },
  {
    path: '/completion',
    Component: CompletionScreen,
  },
]);
