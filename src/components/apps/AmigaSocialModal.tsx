import React from 'react';
import { X, MessageCircle, Phone, Heart, Users, Share2, Sparkles, Send } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface AmigaSocialModalProps {
  isOpen: boolean;
  onClose: () => void;
  userPhoto: string;
  userName: string;
  onLaunchApp: (appId: string) => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const AmigaSocialModal: React.FC<AmigaSocialModalProps> = ({
  isOpen,
  onClose,
  userPhoto,
  userName,
  onLaunchApp,
  soundEffects,
  hapticFeedback,
}) => {
  if (!isOpen) return null;

  const socialApps = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      subtitle: 'Chat with friends',
      color: 'from-emerald-500 to-green-600',
      action: () => window.open('https://web.whatsapp.com', '_blank'),
    },
    {
      id: 'instagram',
      name: 'Instagram',
      subtitle: 'Stories & Reels',
      color: 'from-rose-500 via-pink-600 to-amber-500',
      action: () => window.open('https://instagram.com', '_blank'),
    },
    {
      id: 'telegram',
      name: 'Telegram',
      subtitle: 'Fast messaging',
      color: 'from-sky-400 to-blue-600',
      action: () => window.open('https://t.me', '_blank'),
    },
    {
      id: 'messages',
      name: 'SMS Messages',
      subtitle: 'Direct texts',
      color: 'from-blue-500 to-indigo-600',
      action: () => onLaunchApp('notes'),
    },
  ];

  return (
    <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-sm plush-fur-card p-5 border-2 border-white/40 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 plush-fur-socket flex items-center justify-center text-2xl">
              🐶
            </div>
            <div>
              <h3 className="font-black text-base plush-text-3d text-white uppercase tracking-wider">
                AMIGA • Friends
              </h3>
              <p className="text-[11px] text-white/90">Your favorite circles & chats</p>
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

        {/* User Card with custom photo */}
        <div className="my-3 p-3 rounded-2xl bg-black/20 border border-white/25 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full border-2 border-white/70 overflow-hidden shadow">
            <img src={userPhoto} alt={userName} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-black text-sm plush-text-3d">{userName}&apos;s Circle</h4>
            <p className="text-white/80 text-[11px]">Online • Ready to chat</p>
          </div>
          <div className="w-8 h-8 plush-fur-socket flex items-center justify-center text-amber-300">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        {/* Social App Tiles with User Photo attached */}
        <div className="space-y-2.5 overflow-y-auto no-scrollbar flex-1 pr-1">
          {socialApps.map((app) => (
            <div
              key={app.id}
              onClick={() => {
                playPlushPop(soundEffects);
                triggerHaptic(30, hapticFeedback);
                app.action();
              }}
              className="p-3 rounded-2xl bg-black/25 hover:bg-black/35 border border-white/20 flex items-center gap-3 cursor-pointer shadow active:scale-98 transition-all"
            >
              {/* App Icon badge with photo thumbnail */}
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center shadow-md overflow-hidden">
                <img
                  src={userPhoto}
                  alt="App tile"
                  className="w-full h-full object-cover opacity-85 hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-0.5">
                  <span className="text-[9px] font-black text-white">{app.name[0]}</span>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-black text-white">{app.name}</h4>
                <p className="text-xs text-white/80">{app.subtitle}</p>
              </div>

              <Send className="w-4 h-4 text-white/80" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
