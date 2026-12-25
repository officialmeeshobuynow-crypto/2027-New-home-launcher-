import React from 'react';
import { Square, Circle, Triangle } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../utils/audio';

interface NavBarProps {
  onBack: () => void;
  onHome: () => void;
  onRecents: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const NavBar: React.FC<NavBarProps> = ({
  onBack,
  onHome,
  onRecents,
  soundEffects,
  hapticFeedback,
}) => {
  const handleClick = (action: () => void) => {
    playPlushPop(soundEffects);
    triggerHaptic(25, hapticFeedback);
    action();
  };

  return (
    <div className="w-full h-10 flex items-center justify-around px-8 select-none z-30">
      {/* Back Button (Triangle pointing left) */}
      <button
        onClick={() => handleClick(onBack)}
        title="Back"
        className="w-10 h-8 flex items-center justify-center text-white/80 hover:text-white active:scale-75 transition-transform"
      >
        <Triangle className="w-4 h-4 -rotate-90 fill-current opacity-80" />
      </button>

      {/* Home Button (Circle) */}
      <button
        onClick={() => handleClick(onHome)}
        title="Home"
        className="w-10 h-8 flex items-center justify-center text-white/80 hover:text-white active:scale-75 transition-transform"
      >
        <Circle className="w-4 h-4 fill-current opacity-80" />
      </button>

      {/* Recents Button (Square) */}
      <button
        onClick={() => handleClick(onRecents)}
        title="Overview / Recents"
        className="w-10 h-8 flex items-center justify-center text-white/80 hover:text-white active:scale-75 transition-transform"
      >
        <Square className="w-3.5 h-3.5 fill-current opacity-80" />
      </button>
    </div>
  );
};
