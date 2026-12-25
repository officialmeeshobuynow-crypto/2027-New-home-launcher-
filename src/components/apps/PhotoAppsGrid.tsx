import React from 'react';
import { Camera, Image as ImageIcon, Sparkles, MessageCircle, Send, Globe, FileText, Bot, Video, Mail, Search } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface PhotoAppsGridProps {
  userPhoto: string;
  onLaunchApp: (appId: string, appName: string) => void;
  onOpenPhotoStudio: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

interface PhotoAppDef {
  id: string;
  name: string;
  tileBg: string;
  logoType: 'threads' | 'alight' | 'gmail' | 'google' | 'whatsapp' | 'telegram' | 'chrome' | 'chatgpt' | 'capcut' | 'instagram' | 'facebook' | 'notes';
  systemAction?: string;
  url?: string;
}

const REFERENCE_APPS: PhotoAppDef[] = [
  {
    id: 'threads',
    name: 'Threads',
    tileBg: 'bg-[#121212] text-white',
    logoType: 'threads',
    url: 'https://threads.net',
  },
  {
    id: 'alight_motion',
    name: 'Alight Motion',
    tileBg: 'bg-[#101D38] text-cyan-300',
    logoType: 'alight',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    tileBg: 'bg-[#F5F5F5] text-red-500',
    logoType: 'gmail',
    url: 'mailto:',
  },
  {
    id: 'google',
    name: 'Google',
    tileBg: 'bg-[#F8F9FA] text-blue-600',
    logoType: 'google',
    url: 'https://google.com',
  },
  {
    id: 'whatsapp',
    name: 'Whatsapp',
    tileBg: 'bg-[#43A047] text-white',
    logoType: 'whatsapp',
    url: 'https://web.whatsapp.com',
  },
  {
    id: 'telegram',
    name: 'Telgrram',
    tileBg: 'bg-[#29B6F6] text-white',
    logoType: 'telegram',
    url: 'https://t.me',
  },
  {
    id: 'chrome',
    name: 'Chrome',
    tileBg: 'bg-[#FAFAFA] text-neutral-800',
    logoType: 'chrome',
    url: 'https://google.com',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    tileBg: 'bg-[#00A67E] text-white',
    logoType: 'chatgpt',
    url: 'https://chat.openai.com',
  },
  {
    id: 'capcut',
    name: 'Capcut',
    tileBg: 'bg-[#FFFFFF] text-black',
    logoType: 'capcut',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    tileBg: 'bg-gradient-to-tr from-[#FFB300] via-[#E91E63] to-[#9C27B0] text-white',
    logoType: 'instagram',
    url: 'https://instagram.com',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    tileBg: 'bg-[#1877F2] text-white',
    logoType: 'facebook',
    url: 'https://facebook.com',
  },
  {
    id: 'notes',
    name: 'Notes',
    tileBg: 'bg-[#FFF9C4] text-neutral-900',
    logoType: 'notes',
    systemAction: 'notes',
  },
];

export const PhotoAppsGrid: React.FC<PhotoAppsGridProps> = ({
  userPhoto,
  onLaunchApp,
  onOpenPhotoStudio,
  soundEffects,
  hapticFeedback,
}) => {
  const handleAppClick = (app: PhotoAppDef) => {
    playPlushPop(soundEffects);
    triggerHaptic(25, hapticFeedback);
    onLaunchApp(app.id, app.name);
  };

  const render3DLogo = (type: PhotoAppDef['logoType']) => {
    switch (type) {
      case 'threads':
        return (
          <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center font-black text-xl text-white shadow-md">
            @
          </div>
        );
      case 'alight':
        return (
          <div className="w-10 h-10 flex items-center justify-center drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            <span className="text-2xl font-bold text-cyan-400">༄</span>
          </div>
        );
      case 'gmail':
        return (
          <div className="w-10 h-10 rounded-xl bg-white shadow-md flex items-center justify-center p-1">
            <Mail className="w-7 h-7 text-red-500 drop-shadow" />
          </div>
        );
      case 'google':
        return (
          <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center font-black text-2xl text-blue-600">
            G
          </div>
        );
      case 'whatsapp':
        return (
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner">
            <MessageCircle className="w-7 h-7 text-white fill-white" />
          </div>
        );
      case 'telegram':
        return (
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner">
            <Send className="w-6 h-6 text-white fill-white -translate-y-0.5 translate-x-0.5" />
          </div>
        );
      case 'chrome':
        return (
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-green-500 via-yellow-400 to-red-500 p-1 flex items-center justify-center shadow-md">
            <div className="w-5 h-5 rounded-full bg-blue-500 border-2 border-white" />
          </div>
        );
      case 'chatgpt':
        return (
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner">
            <Bot className="w-7 h-7 text-white" />
          </div>
        );
      case 'capcut':
        return (
          <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center shadow-md">
            <span className="text-white font-black text-lg">✂</span>
          </div>
        );
      case 'instagram':
        return (
          <div className="w-10 h-10 rounded-2xl bg-white/25 flex items-center justify-center shadow-inner">
            <Camera className="w-7 h-7 text-white" />
          </div>
        );
      case 'facebook':
        return (
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner font-black text-3xl text-white">
            f
          </div>
        );
      case 'notes':
        return (
          <div className="w-10 h-10 rounded-xl bg-amber-200 border border-amber-300 shadow-inner flex flex-col justify-center px-1.5 gap-1">
            <div className="h-1 bg-amber-400/80 rounded" />
            <div className="h-1 bg-amber-400/80 rounded" />
            <div className="h-1 w-2/3 bg-amber-400/80 rounded" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full flex flex-col select-none px-2 py-1 space-y-3 font-['Fredoka',sans-serif]">
      {/* Top Bar for Gallery Photo Customization */}
      <div className="flex items-center justify-between px-2 py-1.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-emerald-400 shadow">
            <img src={userPhoto} alt="User" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="text-xs font-black text-white">3D Photo Apps (Reference 2)</span>
            <p className="text-[10px] text-emerald-300">Your photo combined with app logos</p>
          </div>
        </div>

        <button
          onClick={onOpenPhotoStudio}
          className="px-3 py-1 rounded-full bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-xs flex items-center gap-1 shadow active:scale-95 transition-transform"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Change Photo</span>
        </button>
      </div>

      {/* 4-Column Grid of the 12 Reference Apps */}
      <div className="grid grid-cols-4 gap-x-2.5 gap-y-4 pt-1">
        {REFERENCE_APPS.map((app) => (
          <div
            key={app.id}
            onClick={() => handleAppClick(app)}
            className="flex flex-col items-center cursor-pointer group"
          >
            {/* 3D App Squircle Tile containing 3D Logo + User Photo */}
            <div
              className={`w-[78px] h-[78px] app-photo-tile ${app.tileBg} p-2 flex items-center justify-between border border-white/25 shadow-xl relative overflow-hidden`}
            >
              {/* Left Side: 3D App Logo */}
              <div className="z-10 flex-shrink-0">{render3DLogo(app.logoType)}</div>

              {/* Right Side: User Photo Integrated on the Tile */}
              <div className="absolute -bottom-1 -right-0.5 w-11 h-16 overflow-hidden z-20 pointer-events-none">
                <img
                  src={userPhoto}
                  alt={app.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-tl-lg drop-shadow-[0_4px_6px_rgba(0,0,0,0.4)]"
                />
              </div>

              {/* Glossy top highlight */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent pointer-events-none rounded-t-[28px]" />
            </div>

            {/* App Label */}
            <span className="text-[11px] font-bold text-white text-center mt-1.5 truncate max-w-[76px] plush-text-3d">
              {app.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
