import React from 'react';
import { X, Star, Sparkles, ExternalLink } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  userPhoto: string;
  onLaunchApp: (appId: string) => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  userPhoto,
  onLaunchApp,
  soundEffects,
  hapticFeedback,
}) => {
  if (!isOpen) return null;

  const favorites = [
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', color: 'from-emerald-400 to-green-600' },
    { id: 'instagram', name: 'Instagram', icon: '📸', color: 'from-pink-500 to-rose-600' },
    { id: 'camera', name: 'Camera', icon: '📷', color: 'from-amber-400 to-orange-500' },
    { id: 'notes', name: 'Notes & Journal', icon: '📝', color: 'from-lime-400 to-emerald-600' },
    { id: 'music', name: 'Ambient Music', icon: '🎵', color: 'from-purple-400 to-indigo-600' },
    { id: 'weather', name: 'Weather', icon: '☀️', color: 'from-sky-400 to-blue-600' },
  ];

  return (
    <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-sm plush-fur-card p-5 border-2 border-white/40 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 plush-fur-socket flex items-center justify-center text-amber-300">
              <Star className="w-5 h-5 fill-amber-300" />
            </div>
            <div>
              <h3 className="font-black text-base plush-text-3d text-white uppercase tracking-wider">
                Starred Favorites
              </h3>
              <p className="text-[11px] text-white/90">Quick access to top apps</p>
            </div>
          </div>
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(20, hapticFeedback);
              onClose();
            }}
            className="w-8 h-8 plush-fur-socket flex items-center justify-center text-white active:scale-90"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Grid of favorite apps with custom photo attached */}
        <div className="my-4 grid grid-cols-3 gap-3 overflow-y-auto no-scrollbar flex-1 pr-1">
          {favorites.map((app) => (
            <div
              key={app.id}
              onClick={() => {
                playPlushPop(soundEffects);
                triggerHaptic(30, hapticFeedback);
                onClose();
                onLaunchApp(app.id);
              }}
              className="p-2.5 rounded-2xl bg-black/25 hover:bg-black/35 border border-white/20 flex flex-col items-center cursor-pointer shadow active:scale-95 transition-all text-center group"
            >
              <div className="relative w-12 h-12 rounded-2xl overflow-hidden shadow-md mb-1.5 border border-white/30">
                <img src={userPhoto} alt={app.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="text-xl drop-shadow">{app.icon}</span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-white leading-tight truncate max-w-full">
                {app.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
