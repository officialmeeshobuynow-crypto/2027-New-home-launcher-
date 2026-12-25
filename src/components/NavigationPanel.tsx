import React from 'react';
import { Phone, MessageSquare, Grid, Image as ImageIcon, Camera, Settings, ArrowLeft, Circle, Square } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../utils/audio';

interface NavigationPanelProps {
  filterStyle?: string;
  onOpenPhone: () => void;
  onOpenMessages: () => void;
  onOpenAppDrawer: () => void;
  onOpenPhotoStudio: () => void;
  onOpenCamera: () => void;
  onOpenSettings: () => void;
  onBack: () => void;
  onHome: () => void;
  onRecents: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const NavigationPanel: React.FC<NavigationPanelProps> = ({
  filterStyle,
  onOpenPhone,
  onOpenMessages,
  onOpenAppDrawer,
  onOpenPhotoStudio,
  onOpenCamera,
  onOpenSettings,
  onBack,
  onHome,
  onRecents,
  soundEffects,
  hapticFeedback,
}) => {
  const handleAction = (cb: () => void) => {
    playPlushPop(soundEffects);
    triggerHaptic(25, hapticFeedback);
    cb();
  };

  return (
    <div className="w-full flex flex-col items-center px-3 pt-1 pb-2 z-30 select-none font-['Fredoka',sans-serif]">
      {/* --- PURE LUSH FLUFFY FUR DOCK (Zero 3D glass, pure plush capsule) --- */}
      <div
        className="plush-fur-capsule w-full max-w-[390px] h-16 px-2.5 flex items-center justify-between shadow-2xl relative"
        style={{ filter: filterStyle || 'none' }}
      >
        {/* 1. Phone / Calls */}
        <button
          onClick={() => handleAction(onOpenPhone)}
          title="Phone Calls"
          className="w-11 h-11 plush-fur-socket flex items-center justify-center text-white active:scale-85 transition-transform"
        >
          <Phone className="w-5 h-5 fill-white" />
        </button>

        {/* 2. Messages / Chat */}
        <button
          onClick={() => handleAction(onOpenMessages)}
          title="Messages"
          className="w-11 h-11 plush-fur-socket flex items-center justify-center text-white active:scale-85 transition-transform"
        >
          <MessageSquare className="w-5 h-5 fill-white" />
        </button>

        {/* 3. Central Launcher Button: App Drawer (All Apps) */}
        <button
          onClick={() => handleAction(onOpenAppDrawer)}
          title="All Apps Drawer"
          className="w-13 h-13 rounded-full bg-gradient-to-b from-white to-lime-100 border-2 border-white shadow-[0_6px_16px_rgba(25,50,10,0.4)] flex items-center justify-center text-emerald-900 active:scale-90 transition-transform"
        >
          <Grid className="w-7 h-7 stroke-[2.5]" />
        </button>

        {/* 4. Gallery Photo Studio (Upload User's Pic) */}
        <button
          onClick={() => handleAction(onOpenPhotoStudio)}
          title="Gallery Photo Studio"
          className="w-11 h-11 plush-fur-socket flex items-center justify-center text-amber-200 active:scale-85 transition-transform"
        >
          <ImageIcon className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* 5. Camera */}
        <button
          onClick={() => handleAction(onOpenCamera)}
          title="Camera"
          className="w-11 h-11 plush-fur-socket flex items-center justify-center text-white active:scale-85 transition-transform"
        >
          <Camera className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* 6. Settings & 17 Themes */}
        <button
          onClick={() => handleAction(onOpenSettings)}
          title="Settings & 17 Themes"
          className="w-11 h-11 plush-fur-socket flex items-center justify-center text-white active:scale-85 transition-transform"
        >
          <Settings className="w-5 h-5 text-amber-200 stroke-[2.5]" />
        </button>
      </div>

      {/* --- ANDROID 3-BUTTON SYSTEM KEYS IN SOFT FUR STYLE --- */}
      <div className="w-full max-w-[280px] flex items-center justify-around pt-2 text-white/90">
        {/* Back */}
        <button
          onClick={() => handleAction(onBack)}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/15 active:scale-90 transition-transform"
          title="Back"
        >
          <ArrowLeft className="w-5 h-5 stroke-[3] drop-shadow" />
        </button>

        {/* Home */}
        <button
          onClick={() => handleAction(onHome)}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/15 active:scale-90 transition-transform"
          title="Home"
        >
          <Circle className="w-5 h-5 stroke-[3] drop-shadow" />
        </button>

        {/* Recents */}
        <button
          onClick={() => handleAction(onRecents)}
          className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/15 active:scale-90 transition-transform"
          title="Recents"
        >
          <Square className="w-5 h-5 stroke-[3] drop-shadow" />
        </button>
      </div>
    </div>
  );
};
