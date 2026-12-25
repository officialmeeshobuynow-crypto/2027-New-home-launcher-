import React, { useState } from 'react';
import { IMAGES } from '../../assets/images';
import { Play, Pause, SkipBack, SkipForward, Star, Bell, Sun, Cloud, Sparkles, Coffee, Edit2, Settings } from 'lucide-react';
import { playPlushPop, playPetChirp, triggerHaptic, startAmbientMusic, stopAmbientMusic } from '../../utils/audio';
import confetti from 'canvas-confetti';

interface ReferenceFurryHomeProps {
  userPhoto: string;
  userName: string;
  filterStyle?: string;
  onOpenWeather: () => void;
  onOpenPhotoStudio: () => void;
  onOpenMusic: () => void;
  onOpenAmiga: () => void;
  onOpenMerienda: () => void;
  onOpenNotifications: () => void;
  onOpenFavorites: () => void;
  onOpenQuickToggles: () => void;
  onOpenClock: () => void;
  onOpenSettings?: () => void;
  onUpdateName?: (newName: string) => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const ReferenceFurryHome: React.FC<ReferenceFurryHomeProps> = ({
  userPhoto,
  userName,
  filterStyle,
  onOpenWeather,
  onOpenPhotoStudio,
  onOpenMusic,
  onOpenAmiga,
  onOpenMerienda,
  onOpenNotifications,
  onOpenFavorites,
  onOpenQuickToggles,
  onOpenClock,
  onOpenSettings,
  onUpdateName,
  soundEffects,
  hapticFeedback,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [flowerPuffed, setFlowerPuffed] = useState(false);
  const [teaSipped, setTeaSipped] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editNameValue, setEditNameValue] = useState(userName);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    if (isPlaying) {
      stopAmbientMusic();
      setIsPlaying(false);
    } else {
      startAmbientMusic(1);
      setIsPlaying(true);
    }
  };

  const handleNextTrack = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    startAmbientMusic(2);
    setIsPlaying(true);
  };

  const handlePrevTrack = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    startAmbientMusic(3);
    setIsPlaying(true);
  };

  const handleStarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPetChirp(soundEffects);
    triggerHaptic(40, hapticFeedback);
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.4 },
      colors: ['#FFD700', '#FFA500', '#FFF'],
    });
    onOpenFavorites();
  };

  const handleBellClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    onOpenNotifications();
  };

  const handleFlowerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPetChirp(soundEffects);
    triggerHaptic(35, hapticFeedback);
    setFlowerPuffed(true);
    setTimeout(() => setFlowerPuffed(false), 500);
    confetti({
      particleCount: 20,
      spread: 50,
      origin: { x: 0.25, y: 0.72 },
      colors: ['#FFFFFF', '#FFEB3B', '#C8E6C9', '#81C784'],
    });
    onOpenQuickToggles();
  };

  const handleTeaClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    setTeaSipped(true);
    setTimeout(() => setTeaSipped(false), 800);
    onOpenClock();
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (editNameValue.trim() && onUpdateName) {
      onUpdateName(editNameValue.trim().toUpperCase());
    }
    setIsEditingName(false);
  };

  return (
    <div className="w-full flex flex-col items-center select-none py-1 space-y-2.5 font-['Fredoka',sans-serif]">
      {/* --- TOP QUICK BAR: Theme Status & Settings (17 Themes) Button --- */}
      <div className="w-full px-1.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 border border-white/20 text-white shadow-sm">
          <span className="text-xs">🌿</span>
          <span className="text-[10px] font-black tracking-wide text-white uppercase plush-text-3d">
            3D Furry World
          </span>
        </div>

        {onOpenSettings && (
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(25, hapticFeedback);
              onOpenSettings();
            }}
            title="Open Settings & 17 Themes"
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/35 hover:bg-black/50 border border-white/35 text-white active:scale-95 transition-all shadow-md cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-amber-300 stroke-[2.5]" />
            <span className="text-[10px] font-black tracking-wide uppercase text-white plush-text-3d">
              Settings (17 Themes)
            </span>
          </button>
        )}
      </div>

      {/* --- TOP ROW: 2 SQUIRCLE FURRY CARDS (Exact Reference Image 1) --- */}
      <div className="w-full grid grid-cols-2 gap-3 px-1">
        {/* Top Left: 3D Weather Fur Card */}
        <div
          onClick={() => {
            playPlushPop(soundEffects);
            triggerHaptic(20, hapticFeedback);
            onOpenWeather();
          }}
          className="relative h-42 p-3 rounded-[36px] flex flex-col items-center justify-between cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-xl overflow-hidden border border-white/30"
        >
          {/* Fur Texture Background Layer */}
          <div
            className="absolute inset-0 plush-fur-card pointer-events-none -z-10 rounded-[36px]"
            style={{ filter: filterStyle || 'none' }}
          />

          <div className="relative w-28 h-24 flex items-center justify-center">
            {/* 3D Yellow Clay Sun with Ray Bulbs */}
            <div className="absolute top-1 right-3 w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-200 shadow-[0_6px_16px_rgba(245,158,11,0.55)] flex items-center justify-center border-2 border-yellow-200/60 animate-gentle-bob">
              <Sun className="w-8 h-8 text-amber-900/35" />
            </div>
            {/* 3D Puffy Clay White Cloud */}
            <div className="absolute bottom-2 left-1 w-26 h-15 bg-gradient-to-b from-white to-gray-100 rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.18)] flex items-center justify-center border-2 border-white/80">
              <Cloud className="w-12 h-12 text-emerald-600/25" />
            </div>
          </div>
          <span className="text-white text-xs font-black plush-text-3d uppercase tracking-wider pb-1">
            24° Sunny Fluff
          </span>
        </div>

        {/* Top Right: Furry Music & User Profile Card (Reference Image 1) */}
        <div className="relative h-42 p-2.5 rounded-[36px] flex flex-col items-center justify-between hover:scale-[1.02] transition-transform shadow-xl overflow-hidden border border-white/30">
          {/* Fur Texture Background Layer */}
          <div
            className="absolute inset-0 plush-fur-card pointer-events-none -z-10 rounded-[36px]"
            style={{ filter: filterStyle || 'none' }}
          />

          {/* Circular User Avatar Frame (Click to pick photo from gallery!) */}
          <div
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(25, hapticFeedback);
              onOpenPhotoStudio();
            }}
            title="Click to change your photo from Gallery"
            className="relative w-16 h-16 rounded-full p-1 bg-white/70 shadow-[0_6px_14px_rgba(0,0,0,0.25)] border-2 border-white overflow-hidden flex-shrink-0 cursor-pointer group"
          >
            <img
              src={userPhoto}
              alt="User Avatar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-full transition-opacity">
              <Sparkles className="w-4 h-4 text-white drop-shadow" />
            </div>
          </div>

          {/* User Name Tag (Editable) */}
          {isEditingName ? (
            <form onSubmit={handleSaveName} className="w-full px-1">
              <input
                type="text"
                autoFocus
                value={editNameValue}
                onChange={(e) => setEditNameValue(e.target.value)}
                onBlur={() => setIsEditingName(false)}
                className="w-full text-center text-xs font-black bg-black/40 text-white rounded px-1 py-0.5 outline-none border border-white/40"
              />
            </form>
          ) : (
            <div
              onClick={() => setIsEditingName(true)}
              title="Click to edit name"
              className="flex items-center gap-1 cursor-pointer group"
            >
              <span className="text-white font-black text-sm tracking-wider uppercase plush-text-3d truncate max-w-[110px]">
                {userName}
              </span>
              <Edit2 className="w-3 h-3 text-white/60 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          )}

          {/* 3 Embossed Fur Audio Buttons (⏮ ▷ ⏭) */}
          <div className="flex items-center gap-2 pb-0.5">
            <button
              onClick={handlePrevTrack}
              title="Previous Track"
              className="w-7 h-7 plush-fur-socket flex items-center justify-center text-white/90 active:scale-85 transition-transform"
              style={{ filter: filterStyle || 'none' }}
            >
              <SkipBack className="w-3.5 h-3.5 fill-white" />
            </button>

            <button
              onClick={handleTogglePlay}
              title={isPlaying ? 'Pause' : 'Play Music'}
              className="w-8 h-8 plush-fur-socket flex items-center justify-center text-white active:scale-85 transition-transform"
              style={{ filter: filterStyle || 'none' }}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-white" />
              ) : (
                <Play className="w-4 h-4 fill-white translate-x-0.5" />
              )}
            </button>

            <button
              onClick={handleNextTrack}
              title="Next Track"
              className="w-7 h-7 plush-fur-socket flex items-center justify-center text-white/90 active:scale-85 transition-transform"
              style={{ filter: filterStyle || 'none' }}
            >
              <SkipForward className="w-3.5 h-3.5 fill-white" />
            </button>
          </div>
        </div>
      </div>

      {/* --- MIDDLE ROW 1: LONG FURRY PILL CAPSULE ("AMIGA") (Reference Image 1) --- */}
      <div className="w-full px-1">
        <div
          onClick={() => {
            playPlushPop(soundEffects);
            triggerHaptic(20, hapticFeedback);
            onOpenAmiga();
          }}
          className="relative w-full h-15 px-4 rounded-full flex items-center justify-between cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-transform shadow-xl overflow-hidden border border-white/28"
        >
          {/* Fur Texture Background Layer */}
          <div
            className="absolute inset-0 plush-fur-capsule pointer-events-none -z-10 rounded-full"
            style={{ filter: filterStyle || 'none' }}
          />

          {/* Left: 3D Cute Puppy Doll */}
          <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center animate-gentle-bob">
            <span className="text-2xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">🐶</span>
          </div>

          {/* Center: White Plush Text "AMIGA" */}
          <span className="text-white font-black text-xl tracking-widest uppercase plush-text-3d">
            AMIGA
          </span>

          {/* Right: Round Furry Socket with 3D Yellow Star ⭐ */}
          <div
            onClick={handleStarClick}
            title="Starred Apps"
            className="w-11 h-11 plush-fur-socket flex items-center justify-center cursor-pointer active:scale-85 transition-transform"
            style={{ filter: filterStyle || 'none' }}
          >
            <Star className="w-6 h-6 text-amber-300 fill-amber-300 drop-shadow animate-pulse" />
          </div>
        </div>
      </div>

      {/* --- MIDDLE ROW 2: LONG FURRY PILL CAPSULE ("MERIENDA") (Reference Image 1) --- */}
      <div className="w-full px-1">
        <div
          onClick={() => {
            playPlushPop(soundEffects);
            triggerHaptic(20, hapticFeedback);
            onOpenMerienda();
          }}
          className="relative w-full h-15 px-4 rounded-full flex items-center justify-between cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-transform shadow-xl overflow-hidden border border-white/28"
        >
          {/* Fur Texture Background Layer */}
          <div
            className="absolute inset-0 plush-fur-capsule pointer-events-none -z-10 rounded-full"
            style={{ filter: filterStyle || 'none' }}
          />

          {/* Left: 3D Chocolate Swirl Cupcake */}
          <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center animate-gentle-bob">
            <span className="text-2xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]">🧁</span>
          </div>

          {/* Center: White Plush Text "MERIENDA" */}
          <span className="text-white font-black text-xl tracking-widest uppercase plush-text-3d">
            MERIENDA
          </span>

          {/* Right: Round Furry Socket with 3D Bell 🔔 */}
          <div
            onClick={handleBellClick}
            title="Notification Shade"
            className="w-11 h-11 plush-fur-socket flex items-center justify-center cursor-pointer active:scale-85 transition-transform"
            style={{ filter: filterStyle || 'none' }}
          >
            <Bell className="w-5 h-5 text-white/90 drop-shadow" />
          </div>
        </div>
      </div>

      {/* --- BOTTOM CENTRAL STAGE: 3D PLUSH HOODIE CHARACTER (Reference Image 1) --- */}
      <div className="w-full relative flex items-center justify-center pt-2 pb-1">
        {/* Left Circular Fur Button: 3D Daisy Flower 🌼 */}
        <div
          onClick={handleFlowerClick}
          title="Quick Toggles & Flashlight"
          className={`absolute left-2 top-14 w-15 h-15 rounded-full flex items-center justify-center cursor-pointer active:scale-85 transition-transform shadow-lg ${
            flowerPuffed ? 'scale-110' : ''
          }`}
          style={{ filter: filterStyle || 'none' }}
        >
          <div className="absolute inset-0 plush-fur-card rounded-full -z-10" />
          <span className="text-3xl drop-shadow">🌼</span>
        </div>

        {/* Central 3D Sitting Plush Character in Green Fleece Hoodie & Puppy */}
        <div
          onClick={() => {
            playPetChirp(soundEffects);
            triggerHaptic(30, hapticFeedback);
            onOpenPhotoStudio();
          }}
          title="Click to customize your character & photo"
          className="relative w-52 h-52 cursor-pointer flex items-center justify-center group"
        >
          <img
            src={IMAGES.plushGirlHoodie}
            alt="Plush Girl with Puppy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain drop-shadow-[0_16px_28px_rgba(20,45,10,0.5)] group-hover:scale-105 transition-transform animate-gentle-bob"
            style={{ filter: filterStyle || 'none' }}
          />
          <div className="absolute -top-1 px-3 py-0.5 rounded-full bg-white/85 text-emerald-950 text-[10px] font-black shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
            Tap to customize
          </div>
        </div>

        {/* Right Circular Fur Button: 3D Tea Cup 🍵 */}
        <div
          onClick={handleTeaClick}
          title="Tea Timer & Clock"
          className={`absolute right-2 top-14 w-15 h-15 rounded-full flex items-center justify-center cursor-pointer active:scale-85 transition-transform shadow-lg ${
            teaSipped ? 'scale-110' : ''
          }`}
          style={{ filter: filterStyle || 'none' }}
        >
          <div className="absolute inset-0 plush-fur-card rounded-full -z-10" />
          <span className="text-3xl drop-shadow">☕</span>
        </div>

        {/* Cozy Coffee Mug sitting on the grass floor (Exact as Reference Image 1) */}
        <div className="absolute right-7 bottom-0 w-8 h-8 flex items-center justify-center drop-shadow-md">
          <span className="text-xl">🍵</span>
        </div>
      </div>
    </div>
  );
};

