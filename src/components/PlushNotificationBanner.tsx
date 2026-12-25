import React from 'react';
import { X, MessageCircle, Bell, Sparkles } from 'lucide-react';
import { IMAGES } from '../assets/images';
import { playPlushPop, triggerHaptic } from '../utils/audio';

export type PlushBannerTheme = 'sky' | 'emerald';

export interface BannerAlert {
  id: string;
  app: string;
  title: string;
  message: string;
  time: string;
  kind?: 'message' | 'reminder' | 'music' | 'system';
}

interface PlushNotificationBannerProps {
  alert: BannerAlert | null;
  theme: PlushBannerTheme;
  onOpenShade: () => void;
  onDismiss: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const PlushNotificationBanner: React.FC<PlushNotificationBannerProps> = ({
  alert,
  theme,
  onOpenShade,
  onDismiss,
  soundEffects,
  hapticFeedback,
}) => {
  if (!alert) return null;

  const isSky = theme === 'sky';

  return (
    <div className="relative z-40 px-2.5 pt-0.5 pb-1 animate-banner-drop select-none font-['Fredoka',sans-serif]">
      <div
        onClick={() => {
          playPlushPop(soundEffects);
          triggerHaptic(25, hapticFeedback);
          onOpenShade();
        }}
        className={`relative rounded-[28px] p-2.5 flex items-center gap-3 cursor-pointer overflow-hidden active:scale-97 transition-transform ${
          isSky ? 'plush-puff-shadow border-2 border-white/90' : 'plush-puff-dark border border-emerald-400/35'
        }`}
        style={{
          backgroundImage: `url(${isSky ? IMAGES.plushCreamFur : IMAGES.plushEmeraldFur})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Soft plush overlay for crisp readability */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isSky
              ? 'bg-gradient-to-r from-white/55 via-sky-50/35 to-white/55'
              : 'bg-gradient-to-r from-[#072619]/65 via-[#0b3322]/45 to-[#072619]/70'
          }`}
        />

        {/* Cute cream stripe wave accent on Emerald theme (matches Reference Image 2) */}
        {!isSky && (
          <div
            className="absolute -right-6 -bottom-6 w-28 h-16 rounded-full opacity-90 pointer-events-none"
            style={{
              backgroundImage: `url(${IMAGES.plushCreamFur})`,
              backgroundSize: 'cover',
              transform: 'rotate(-14deg)',
              boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.65), 0 -3px 8px rgba(0,0,0,0.28)',
            }}
          />
        )}

        {/* Tiny embroidered sparkles on Sky theme */}
        {isSky && (
          <Sparkles className="absolute top-1.5 right-10 w-3 h-3 text-sky-400/70 pointer-events-none" />
        )}

        {/* Circular Plush Icon Socket */}
        <div
          className="relative z-10 w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 border"
          style={{
            backgroundImage: `url(${isSky ? IMAGES.plushBlueFur : IMAGES.plushCreamFur})`,
            backgroundSize: 'cover',
            borderColor: isSky ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.7)',
            boxShadow: isSky
              ? 'inset 0 3px 6px rgba(255,255,255,0.65), 0 4px 10px rgba(24,58,108,0.28)'
              : 'inset 0 3px 6px rgba(255,255,255,0.7), 0 4px 10px rgba(0,0,0,0.35)',
          }}
        >
          {alert.kind === 'message' ? (
            <MessageCircle className={`w-5 h-5 ${isSky ? 'text-[#1E3A6D] fill-[#1E3A6D]/15' : 'text-[#0B2D1E]'}`} />
          ) : (
            <Bell className={`w-5 h-5 ${isSky ? 'text-[#1E3A6D]' : 'text-[#13B85A]'} stroke-[2.5]`} />
          )}
        </div>

        {/* Embroidered Banner Text */}
        <div className="relative z-10 flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[9.5px] font-black uppercase tracking-wider truncate ${
                isSky ? 'text-[#2D4F85]' : 'text-[#5BF28D]'
              }`}
            >
              {alert.app}
            </span>
            <span
              className={`text-[9px] font-bold flex-shrink-0 ${
                isSky ? 'text-[#4C6899]' : 'text-emerald-100/80'
              }`}
            >
              {alert.time}
            </span>
          </div>
          <h4
            className={`text-xs font-black truncate leading-tight ${
              isSky ? 'text-[#1B2E52]' : 'text-[#FFFDF5]'
            }`}
          >
            {alert.title}
          </h4>
          <p
            className={`text-[10.5px] font-semibold truncate leading-snug ${
              isSky ? 'text-[#314A75]' : 'text-emerald-50/90'
            }`}
          >
            {alert.message}
          </p>
        </div>

        {/* Dismiss button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            playPlushPop(soundEffects);
            triggerHaptic(15, hapticFeedback);
            onDismiss();
          }}
          className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 active:scale-90 transition-transform ${
            isSky
              ? 'bg-[#1E3A6D]/12 text-[#1E3A6D] hover:bg-[#1E3A6D]/20'
              : 'bg-black/35 text-[#FFFDF5] hover:bg-black/50'
          }`}
          title="Dismiss"
        >
          <X className="w-3.5 h-3.5 stroke-[2.8]" />
        </button>
      </div>
    </div>
  );
};
