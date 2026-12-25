import React, { useEffect, useState } from 'react';
import {
  Camera,
  Image as ImageIcon,
  Pencil,
  Search,
  Sparkles,
  Check,
  Music,
  Play,
  Compass,
  Mail,
  MessageCircle,
  Globe,
  Smartphone,
} from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

export type PhotoIconFrameStyle = 'popout' | 'inside' | 'circle';

export interface PerAppPhotoConfig {
  photoUrl?: string;
  scale?: number;
  offsetX?: number;
  offsetY?: number;
  flipX?: boolean;
  frameStyle?: PhotoIconFrameStyle;
}

export interface PhotoAppDef {
  id: string;
  name: string;
  bezelGradient: string;
  bezelBorder: string;
  bezelShadow: string;
  innerBg: string;
  badgeType:
    | 'spotify'
    | 'netflix'
    | 'tiktok'
    | 'gmail'
    | 'google'
    | 'maps'
    | 'facebook'
    | 'appstore'
    | 'chrome'
    | 'clock'
    | 'calendar'
    | 'instagram'
    | 'notes'
    | 'whatsapp'
    | 'youtube';
  systemAction?: string;
  packageName?: string;
  url?: string;
}

export const REFERENCE_3D_APPS: PhotoAppDef[] = [
  {
    id: 'spotify',
    name: 'Spotify',
    bezelGradient: 'linear-gradient(145deg, #32E675 0%, #1DB954 45%, #0B6B2E 100%)',
    bezelBorder: '#6DFF9E',
    bezelShadow: 'rgba(13, 128, 52, 0.55)',
    innerBg: 'radial-gradient(circle at 50% 35%, #1F3D29 0%, #09130D 100%)',
    badgeType: 'spotify',
    packageName: 'com.spotify.music',
    url: 'https://open.spotify.com',
  },
  {
    id: 'netflix',
    name: 'Netflix',
    bezelGradient: 'linear-gradient(145deg, #FF3B30 0%, #D90915 48%, #7C040B 100%)',
    bezelBorder: '#FF7C75',
    bezelShadow: 'rgba(180, 12, 22, 0.55)',
    innerBg: 'radial-gradient(circle at 50% 65%, #99131B 0%, #2B0306 100%)',
    badgeType: 'netflix',
    packageName: 'com.netflix.mediaclient',
    url: 'https://www.netflix.com',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    bezelGradient: 'linear-gradient(145deg, #43F1F5 0%, #16BAC5 50%, #0E6973 100%)',
    bezelBorder: '#8EFBFF',
    bezelShadow: 'rgba(14, 155, 168, 0.55)',
    innerBg: 'radial-gradient(circle at 50% 40%, #1E242B 0%, #090A0D 100%)',
    badgeType: 'tiktok',
    packageName: 'com.zhiliaoapp.musically',
    url: 'https://www.tiktok.com',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    bezelGradient: 'linear-gradient(145deg, #FFFFFF 0%, #ECEFF4 55%, #C9D2DE 100%)',
    bezelBorder: '#FFFFFF',
    bezelShadow: 'rgba(66, 84, 112, 0.4)',
    innerBg: 'linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)',
    badgeType: 'gmail',
    packageName: 'com.google.android.gm',
    url: 'mailto:',
  },
  {
    id: 'google',
    name: 'Google',
    bezelGradient: 'linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 55%, #CBD5E1 100%)',
    bezelBorder: '#FFFFFF',
    bezelShadow: 'rgba(59, 130, 246, 0.35)',
    innerBg: 'linear-gradient(180deg, #FFFFFF 0%, #EBF2FB 100%)',
    badgeType: 'google',
    packageName: 'com.google.android.googlequicksearchbox',
    url: 'https://www.google.com',
  },
  {
    id: 'maps',
    name: 'Maps',
    bezelGradient: 'linear-gradient(145deg, #4CA3FF 0%, #1E6BE0 48%, #0C3B87 100%)',
    bezelBorder: '#90C8FF',
    bezelShadow: 'rgba(20, 88, 196, 0.5)',
    innerBg: 'radial-gradient(circle at 35% 40%, #E3F2FF 0%, #7BB8F5 100%)',
    badgeType: 'maps',
    packageName: 'com.google.android.apps.maps',
    url: 'https://maps.google.com',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    bezelGradient: 'linear-gradient(145deg, #53A0FF 0%, #1877F2 48%, #0C3F8C 100%)',
    bezelBorder: '#97C5FF',
    bezelShadow: 'rgba(24, 119, 242, 0.52)',
    innerBg: 'radial-gradient(circle at 50% 35%, #5FB0FF 0%, #1565C0 100%)',
    badgeType: 'facebook',
    packageName: 'com.facebook.katana',
    url: 'https://www.facebook.com',
  },
  {
    id: 'appstore',
    name: 'Play Store',
    bezelGradient: 'linear-gradient(145deg, #49C5FF 0%, #0D8AF0 48%, #074C9C 100%)',
    bezelBorder: '#93DEFF',
    bezelShadow: 'rgba(13, 138, 240, 0.52)',
    innerBg: 'radial-gradient(circle at 50% 30%, #4DC3FF 0%, #0A6ED1 100%)',
    badgeType: 'appstore',
    packageName: 'com.android.vending',
    url: 'https://play.google.com',
  },
  {
    id: 'chrome',
    name: 'Chrome',
    bezelGradient: 'linear-gradient(145deg, #FF5547 0%, #DC2626 48%, #8C1313 100%)',
    bezelBorder: '#FF948A',
    bezelShadow: 'rgba(190, 28, 28, 0.5)',
    innerBg: 'radial-gradient(circle at 55% 40%, #C92A2A 0%, #6E0E0E 100%)',
    badgeType: 'chrome',
    packageName: 'com.android.chrome',
    url: 'https://www.google.com',
  },
  {
    id: 'clock',
    name: 'Clock',
    bezelGradient: 'linear-gradient(145deg, #4B5563 0%, #111827 50%, #030712 100%)',
    bezelBorder: '#6B7280',
    bezelShadow: 'rgba(0, 0, 0, 0.6)',
    innerBg: 'radial-gradient(circle at 50% 50%, #1F2937 0%, #090D16 100%)',
    badgeType: 'clock',
    packageName: 'com.google.android.deskclock',
    systemAction: 'clock',
  },
  {
    id: 'calendar',
    name: 'Calendar',
    bezelGradient: 'linear-gradient(145deg, #FFFFFF 0%, #E5E7EB 55%, #BCC5D1 100%)',
    bezelBorder: '#FFFFFF',
    bezelShadow: 'rgba(71, 85, 105, 0.42)',
    innerBg: 'linear-gradient(180deg, #F8FAFC 0%, #DDE5EE 100%)',
    badgeType: 'calendar',
    packageName: 'com.google.android.calendar',
    url: 'https://calendar.google.com',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    bezelGradient: 'linear-gradient(145deg, #FFDC80 0%, #F56040 28%, #E1306C 62%, #833AB4 100%)',
    bezelBorder: '#FFD1E0',
    bezelShadow: 'rgba(225, 48, 108, 0.48)',
    innerBg: 'linear-gradient(45deg, #FCB045 0%, #FD1D1D 48%, #833AB4 100%)',
    badgeType: 'instagram',
    packageName: 'com.instagram.android',
    url: 'https://www.instagram.com',
  },
  {
    id: 'notes',
    name: 'Notes',
    bezelGradient: 'linear-gradient(145deg, #FFE666 0%, #FBBF24 50%, #B47800 100%)',
    bezelBorder: '#FFF2A6',
    bezelShadow: 'rgba(217, 119, 6, 0.45)',
    innerBg: 'repeating-linear-gradient(180deg, #FFFDF2 0px, #FFFDF2 9px, #D6DFEB 9.5px, #FFFDF2 10px)',
    badgeType: 'notes',
    packageName: 'com.google.android.keep',
    systemAction: 'notes',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    bezelGradient: 'linear-gradient(145deg, #4CF28A 0%, #25D366 48%, #0E8040 100%)',
    bezelBorder: '#8CFFBA',
    bezelShadow: 'rgba(20, 168, 78, 0.5)',
    innerBg: 'radial-gradient(circle at 50% 45%, #2EE070 0%, #0C7A3D 100%)',
    badgeType: 'whatsapp',
    packageName: 'com.whatsapp',
    url: 'https://wa.me/',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    bezelGradient: 'linear-gradient(145deg, #FF5A52 0%, #E62117 48%, #8B0D07 100%)',
    bezelBorder: '#FF9E99',
    bezelShadow: 'rgba(200, 22, 14, 0.5)',
    innerBg: 'radial-gradient(circle at 50% 45%, #FF2A20 0%, #730A05 100%)',
    badgeType: 'youtube',
    packageName: 'com.google.android.youtube',
    url: 'https://www.youtube.com',
  },
];

interface PhotoAppsGridProps {
  userPhoto: string;
  perAppPhotos: Record<string, PerAppPhotoConfig>;
  frameStyle: PhotoIconFrameStyle;
  onLaunchApp: (app: PhotoAppDef) => void;
  onOpenPhotoStudio: (appId?: string) => void;
  onChangeFrameStyle?: (style: PhotoIconFrameStyle) => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

const EqualizerBars: React.FC = () => (
  <div className="absolute bottom-[5px] left-[6px] right-[6px] flex items-end justify-between h-5 gap-[2px] pointer-events-none z-30">
    {[45, 80, 35, 95, 65, 100, 50, 88, 42, 72, 92, 55, 78, 40].map((h, i) => (
      <span
        key={i}
        style={{
          height: `${h}%`,
          animationDelay: `${i * 90}ms`,
        }}
        className="flex-1 rounded-full bg-gradient-to-t from-[#0D7D36] via-[#2CF271] to-[#AEFFC9] shadow-[0_0_4px_rgba(44,242,113,0.85)] eq-bar-anim"
      />
    ))}
  </div>
);

const LiveMiniClock: React.FC = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const secDeg = now.getSeconds() * 6;
  const minDeg = now.getMinutes() * 6 + now.getSeconds() * 0.1;
  const hrDeg = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      <div className="relative w-[84%] h-[84%] rounded-full border border-white/25 bg-black/50">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            style={{ transform: `rotate(${i * 30}deg)` }}
            className="absolute left-1/2 top-0.5 -ml-[1px] w-[2px] h-1.5 bg-white/85 origin-[1px_26px] rounded-full"
          />
        ))}
        {/* Hour hand */}
        <span
          style={{ transform: `rotate(${hrDeg}deg)` }}
          className="absolute left-1/2 bottom-1/2 -ml-[1.5px] w-[3px] h-4 bg-white rounded-full origin-bottom"
        />
        {/* Minute hand */}
        <span
          style={{ transform: `rotate(${minDeg}deg)` }}
          className="absolute left-1/2 bottom-1/2 -ml-[1px] w-[2px] h-5 bg-white/95 rounded-full origin-bottom"
        />
        {/* Red Second hand */}
        <span
          style={{ transform: `rotate(${secDeg}deg)` }}
          className="absolute left-1/2 bottom-1/2 -ml-[0.75px] w-[1.5px] h-5.5 bg-red-500 rounded-full origin-bottom"
        />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow" />
      </div>
    </div>
  );
};

const GoogleGRing: React.FC<{ small?: boolean }> = ({ small }) => (
  <svg
    viewBox="0 0 100 100"
    className={`pointer-events-none select-none ${
      small ? 'w-14 h-14' : 'w-[60px] h-[60px]'
    } drop-shadow-[0_3px_6px_rgba(0,0,0,0.2)]`}
  >
    <path
      d="M50 12 A38 38 0 0 1 82 30 L68 41 A21 21 0 0 0 50 30 Z"
      fill="#EA4335"
    />
    <path
      d="M18 30 A38 38 0 0 1 50 12 L50 30 A21 21 0 0 0 32 41 Z"
      fill="#FBBC05"
    />
    <path
      d="M18 70 A38 38 0 0 1 18 30 L32 41 A21 21 0 0 0 32 59 Z"
      fill="#FBBC05"
    />
    <path
      d="M50 88 A38 38 0 0 1 18 70 L32 59 A21 21 0 0 0 50 70 Z"
      fill="#34A853"
    />
    <path
      d="M86 50 A38 38 0 0 1 50 88 L50 70 A21 21 0 0 0 69 57 L50 57 L50 43 L85 43 Z"
      fill="#4285F4"
    />
  </svg>
);

const ChromeOrb: React.FC = () => (
  <svg
    viewBox="0 0 100 100"
    className="w-11 h-11 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
  >
    <circle cx="50" cy="50" r="46" fill="#FFFFFF" />
    <path d="M50 4 A46 46 0 0 1 90 27 L50 27 Z" fill="#EA4335" />
    <path d="M10 27 A46 46 0 0 1 50 4 L50 27 L30 50 Z" fill="#EA4335" />
    <path d="M10 27 A46 46 0 0 0 50 96 L65 62 L30 50 Z" fill="#34A853" />
    <path d="M50 96 A46 46 0 0 0 90 27 L50 27 L70 50 Z" fill="#FBBC05" />
    <circle cx="50" cy="50" r="22" fill="#FFFFFF" />
    <circle cx="50" cy="50" r="17" fill="#4285F4" />
    <ellipse cx="44" cy="43" rx="6" ry="3.5" fill="rgba(255,255,255,0.45)" transform="rotate(-25 44 43)" />
  </svg>
);

export const PhotoAppsGrid: React.FC<PhotoAppsGridProps> = ({
  userPhoto,
  perAppPhotos,
  frameStyle,
  onLaunchApp,
  onOpenPhotoStudio,
  onChangeFrameStyle,
  soundEffects,
  hapticFeedback,
}) => {
  const [editMode, setEditMode] = useState(false);

  const now = new Date();
  const monthShort = now.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const todayNum = now.getDate();

  const handleTilePress = (app: PhotoAppDef) => {
    playPlushPop(soundEffects);
    triggerHaptic(22, hapticFeedback);
    if (editMode) {
      onOpenPhotoStudio(app.id);
    } else {
      onLaunchApp(app);
    }
  };

  const renderInnerProps = (app: PhotoAppDef) => {
    switch (app.badgeType) {
      case 'spotify':
        return (
          <>
            <div className="absolute top-1.5 left-1.5 w-5 h-5 rounded-full bg-[#1DB954] flex items-center justify-center shadow z-30 border border-white/50">
              <Music className="w-3 h-3 text-black stroke-[3]" />
            </div>
            <EqualizerBars />
          </>
        );
      case 'netflix':
        return (
          <>
            {/* Cozy red sofa silhouette */}
            <div className="absolute bottom-0 left-1 right-1 h-7 rounded-t-xl bg-gradient-to-t from-[#5C050A] to-[#A61119] border-t border-red-400/30 z-10 pointer-events-none" />
            <div className="absolute bottom-1.5 right-1.5 w-6 h-7 rounded-md bg-gradient-to-b from-amber-100 to-amber-300 border border-red-700/60 shadow-lg flex flex-col items-center justify-center z-30">
              <span className="text-[11px] font-black text-red-700 leading-none">N</span>
              <span className="text-[6px] font-black text-amber-900">POP</span>
            </div>
          </>
        );
      case 'tiktok':
        return (
          <div className="absolute top-1.5 right-1.5 w-6 h-6 rounded-lg bg-black border border-white/30 flex items-center justify-center shadow-[1.5px_0_0_#FF2C55,-1.5px_0_0_#25F4EE] z-30">
            <span className="text-white text-xs font-black">♪</span>
          </div>
        );
      case 'gmail':
        return (
          <>
            <div className="absolute inset-0 flex items-center justify-center opacity-95 z-10 pointer-events-none">
              <GoogleGRing />
            </div>
            {/* 3D Floating Gmail Envelope */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-9 rounded-lg bg-white border-2 border-red-500 shadow-[0_6px_12px_rgba(0,0,0,0.3)] flex items-center justify-center z-30 rotate-[-4deg]">
              <Mail className="w-6 h-6 text-red-500 stroke-[2.5]" />
              <span className="absolute -top-2 -left-2 w-4 h-4 rounded bg-blue-500 border border-white shadow text-[8px] flex items-center justify-center text-white font-black">
                G
              </span>
              <span className="absolute -top-2 -right-2 w-4 h-4 rounded bg-emerald-500 border border-white shadow text-[8px] flex items-center justify-center text-white font-black">
                +
              </span>
            </div>
          </>
        );
      case 'google':
        return (
          <>
            <div className="absolute inset-0 flex items-center justify-center -translate-y-1 z-10 pointer-events-none">
              <GoogleGRing />
            </div>
            {/* Crisp Floating Search Pill */}
            <div className="absolute bottom-2.5 left-1 right-1 h-5 rounded-full bg-white/95 border border-slate-200 shadow-[0_4px_10px_rgba(0,0,0,0.28)] flex items-center justify-between px-2 z-30">
              <span className="text-[7.5px] font-bold text-slate-600 tracking-tight">Search...</span>
              <Search className="w-2.5 h-2.5 text-slate-500 stroke-[2.5]" />
            </div>
          </>
        );
      case 'maps':
        return (
          <>
            <div className="absolute top-1 left-1 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 via-sky-400 to-blue-700 border border-white/60 shadow-lg opacity-90 z-10 pointer-events-none flex items-center justify-center">
              <Globe className="w-7 h-7 text-emerald-100/80" />
            </div>
            <div className="absolute bottom-1 left-1.5 w-7 h-7 rounded-full bg-white border-2 border-slate-200 shadow-lg flex items-center justify-center z-30">
              <Compass className="w-5 h-5 text-red-500" />
            </div>
          </>
        );
      case 'facebook':
        return (
          <div className="absolute bottom-1 left-1.5 w-7 h-7 rounded-xl bg-white shadow-lg flex items-center justify-center z-30 border border-blue-200">
            <span className="text-[#1877F2] font-black text-xl leading-none translate-y-0.5">f</span>
          </div>
        );
      case 'appstore':
        return (
          <>
            <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[42px] font-black text-white/90 leading-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] z-10 pointer-events-none">
              A
            </div>
            <div className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 rounded bg-emerald-400 border border-white/70 shadow z-30" />
            <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 rounded bg-pink-500 border border-white/70 shadow z-30" />
            <div className="absolute top-2 right-1.5 w-3.5 h-3.5 rounded bg-amber-300 border border-white/70 shadow z-30" />
          </>
        );
      case 'chrome':
        return (
          <div className="absolute -bottom-1 -left-1 z-30 pointer-events-none">
            <ChromeOrb />
          </div>
        );
      case 'clock':
        return <LiveMiniClock />;
      case 'calendar':
        return (
          <div className="absolute top-1.5 left-1.5 w-11 h-12 rounded-lg bg-white border border-slate-300 shadow-md overflow-hidden z-10 -rotate-3 pointer-events-none">
            <div className="bg-red-500 text-white text-[6.5px] font-black text-center py-0.5 tracking-wider">
              {monthShort}
            </div>
            <div className="flex flex-col items-center justify-center pt-0.5">
              <span className="text-lg font-black text-slate-800 leading-none">{todayNum}</span>
              <div className="grid grid-cols-4 gap-[2px] mt-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className={`w-1 h-1 rounded-full ${i === 3 ? 'bg-red-500' : 'bg-slate-300'}`} />
                ))}
              </div>
            </div>
          </div>
        );
      case 'instagram':
        return (
          <div className="absolute inset-0 flex items-center justify-center opacity-85 z-10 pointer-events-none">
            <div className="w-[78%] h-[78%] rounded-[16px] border-[4px] border-white/85 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full border-[4px] border-white/85" />
            </div>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-white" />
          </div>
        );
      case 'notes':
        return (
          <div className="absolute top-0 left-0 right-0 h-3.5 bg-gradient-to-b from-amber-300 to-amber-400 border-b border-amber-500/40 z-10 pointer-events-none" />
        );
      case 'whatsapp':
        return (
          <div className="absolute bottom-1 left-1.5 w-7 h-7 rounded-full bg-white shadow-lg flex items-center justify-center z-30">
            <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
          </div>
        );
      case 'youtube':
        return (
          <div className="absolute bottom-1.5 left-1.5 w-8 h-5.5 rounded-lg bg-white shadow-lg flex items-center justify-center z-30">
            <Play className="w-3.5 h-3.5 text-red-600 fill-red-600 translate-x-[0.5px]" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full flex flex-col select-none px-1.5 pb-8 space-y-3 font-['Fredoka',sans-serif]">
      {/* Top Studio Control Bar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-3xl bg-white/85 backdrop-blur-md border-2 border-white shadow-[0_8px_22px_rgba(30,64,120,0.2)]">
        <button
          onClick={() => {
            playPlushPop(soundEffects);
            triggerHaptic(25, hapticFeedback);
            onOpenPhotoStudio();
          }}
          className="flex items-center gap-2 min-w-0 flex-1 text-left active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 rounded-2xl p-0.5 bg-gradient-to-br from-sky-400 via-fuchsia-400 to-amber-300 shadow-md flex-shrink-0">
            <img
              src={userPhoto}
              alt="Your Photo"
              className="w-full h-full object-cover object-top rounded-[14px] bg-white"
            />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-black text-slate-900 truncate flex items-center gap-1">
              <span>3D Photo Icons</span>
              <Sparkles className="w-3 h-3 text-amber-500 flex-shrink-0" />
            </div>
            <div className="text-[10px] font-semibold text-slate-500 truncate">
              Apna photo lagayein & cutout karein
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(20, hapticFeedback);
              setEditMode((v) => !v);
            }}
            className={`px-2.5 py-1.5 rounded-full text-[10px] font-black flex items-center gap-1 shadow active:scale-95 transition-all ${
              editMode
                ? 'bg-emerald-500 text-white ring-2 ring-emerald-200'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {editMode ? <Check className="w-3 h-3 stroke-[3]" /> : <Pencil className="w-3 h-3" />}
            <span>{editMode ? 'Done' : 'Per App'}</span>
          </button>

          <button
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(25, hapticFeedback);
              onOpenPhotoStudio();
            }}
            className="px-2.5 py-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-black text-[10px] flex items-center gap-1 shadow-md active:scale-95 transition-transform"
          >
            <ImageIcon className="w-3 h-3" />
            <span>Photo</span>
          </button>
        </div>
      </div>

      {/* Frame Style Pills */}
      {onChangeFrameStyle && (
        <div className="flex items-center justify-center gap-1.5 px-1">
          {[
            { id: 'popout' as const, label: '✨ 3D Pop-Out' },
            { id: 'inside' as const, label: '🧊 Inside Frame' },
            { id: 'circle' as const, label: '🫧 Cute Badge' },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                playPlushPop(soundEffects);
                triggerHaptic(15, hapticFeedback);
                onChangeFrameStyle(opt.id);
              }}
              className={`px-3 py-1 rounded-full text-[10px] font-extrabold transition-all shadow-sm active:scale-95 ${
                frameStyle === opt.id
                  ? 'bg-white text-blue-700 border-2 border-blue-400 shadow-md scale-105'
                  : 'bg-white/55 text-slate-800 border border-white/80 hover:bg-white/80'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {editMode && (
        <div className="mx-1 px-3 py-1.5 rounded-2xl bg-emerald-500/90 text-white text-[10px] font-bold text-center shadow-md flex items-center justify-center gap-1.5">
          <Camera className="w-3.5 h-3.5" />
          <span>Kisi bhi app icon par tap karke uska alag photo lagayein!</span>
        </div>
      )}

      {/* 3-Column Reference-Exact Chunky 3D Pop-Out Photo Icon Grid */}
      <div className="grid grid-cols-3 gap-x-3 gap-y-6 pt-4 px-1">
        {REFERENCE_3D_APPS.map((app) => {
          const customCfg = perAppPhotos[app.id];
          const photoToShow = customCfg?.photoUrl || userPhoto;
          const styleToUse = customCfg?.frameStyle || frameStyle;
          const scale = customCfg?.scale ?? 1.08;
          const ox = customCfg?.offsetX ?? 0;
          const oy = customCfg?.offsetY ?? 0;
          const flipX = customCfg?.flipX ? -1 : 1;

          // Push photo slightly right on icons where the big badge sits on bottom-left
          const photoRightBias =
            app.badgeType === 'chrome' ||
            app.badgeType === 'clock' ||
            app.badgeType === 'calendar' ||
            app.badgeType === 'maps'
              ? 12
              : 0;

          return (
            <div
              key={app.id}
              onClick={() => handleTilePress(app)}
              className="flex flex-col items-center cursor-pointer group relative"
            >
              {/* Outer 3D Beveled Squircle Container (overflow-visible so portrait pops out!) */}
              <div
                className={`relative w-[92px] h-[92px] rounded-[26px] p-[6px] transition-transform duration-200 active:scale-92 group-hover:-translate-y-1 ${
                  editMode ? 'animate-pulse ring-2 ring-emerald-400 ring-offset-2 ring-offset-sky-100/50' : ''
                }`}
                style={{
                  background: app.bezelGradient,
                  border: `1.5px solid ${app.bezelBorder}`,
                  boxShadow: `0 14px 24px -6px ${app.bezelShadow}, 0 5px 10px -2px rgba(0,0,0,0.22), inset 0 3px 4px rgba(255,255,255,0.65), inset 0 -4px 7px rgba(0,0,0,0.32)`,
                }}
              >
                {/* Inner Recessed Display Window */}
                <div
                  className="relative w-full h-full rounded-[20px] overflow-hidden border border-black/25"
                  style={{
                    background: app.innerBg,
                    boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.42), inset 0 -2px 5px rgba(255,255,255,0.2)',
                  }}
                >
                  {/* Glossy diagonal glass sheen */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/15 pointer-events-none z-0" />

                  {/* Inside Frame Photo Mode */}
                  {styleToUse === 'inside' && (
                    <img
                      src={photoToShow}
                      alt={app.name}
                      style={{
                        transform: `translate(${ox + photoRightBias}%, ${oy}%) scale(${scale}) scaleX(${flipX})`,
                      }}
                      className="absolute inset-x-0 bottom-0 w-full h-[108%] object-contain object-bottom z-20 drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] pointer-events-none"
                    />
                  )}

                  {/* Circle Cute Badge Photo Mode */}
                  {styleToUse === 'circle' && (
                    <div className="absolute top-1.5 right-1.5 w-11 h-11 rounded-full border-2 border-white shadow-lg overflow-hidden z-20 bg-white">
                      <img
                        src={photoToShow}
                        alt={app.name}
                        style={{
                          transform: `translate(${ox}%, ${oy}%) scale(${Math.max(1, scale)}) scaleX(${flipX})`,
                        }}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}

                  {/* App-themed inner props/badges */}
                  {renderInnerProps(app)}
                </div>

                {/* POP-OUT 3D User Portrait overflowing above the glossy frame! */}
                {styleToUse === 'popout' && (
                  <div className="absolute left-[4px] right-[4px] bottom-[6px] h-[112px] pointer-events-none z-20 flex items-end justify-center overflow-visible">
                    <div
                      className="w-full h-full flex items-end justify-center overflow-hidden rounded-b-[19px]"
                      style={{
                        clipPath: 'inset(-36px -14px 0px -14px)',
                      }}
                    >
                      <img
                        src={photoToShow}
                        alt={app.name}
                        style={{
                          transform: `translate(${ox + photoRightBias}%, ${oy}%) scale(${scale}) scaleX(${flipX})`,
                          transformOrigin: 'bottom center',
                        }}
                        className="w-auto h-[96%] max-w-[110%] object-contain object-bottom drop-shadow-[0_6px_10px_rgba(0,0,0,0.42)]"
                      />
                    </div>
                  </div>
                )}

                {/* Top bezel specular rim shine */}
                <div className="absolute top-[2px] left-[16px] right-[16px] h-[5px] rounded-full bg-white/55 blur-[1px] pointer-events-none z-30" />

                {/* Per-app custom badge or edit pencil */}
                {(editMode || customCfg?.photoUrl) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playPlushPop(soundEffects);
                      triggerHaptic(20, hapticFeedback);
                      onOpenPhotoStudio(app.id);
                    }}
                    title={`Customize ${app.name} photo`}
                    className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-white z-40 active:scale-90 ${
                      editMode ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white'
                    }`}
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Clean App Label */}
              <span className="text-[11px] font-extrabold text-slate-900 bg-white/75 backdrop-blur-sm px-2.5 py-0.5 rounded-full mt-2 shadow-sm border border-white/80 truncate max-w-[94px]">
                {app.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Hint Footer */}
      <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-slate-700/80 pt-1">
        <Smartphone className="w-3 h-3" />
        <span>Tip: "Per App" dabakar har app pe alag photo lagayein!</span>
      </div>
    </div>
  );
};
