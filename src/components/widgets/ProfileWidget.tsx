import React from 'react';
import { UserProfile, ThemeConfig } from '../../types';
import { Sparkles } from 'lucide-react';

interface ProfileWidgetProps {
  profile: UserProfile;
  theme: ThemeConfig;
  language: 'en' | 'hi';
  onOpenCustomizer: () => void;
  onPressFeedback: () => void;
}

export const ProfileWidget: React.FC<ProfileWidgetProps> = ({
  profile,
  theme,
  language,
  onOpenCustomizer,
  onPressFeedback,
}) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (language === 'hi') {
      if (hour < 12) return 'शुभ प्रभात';
      if (hour < 17) return 'शुभ दोपहर';
      return 'शुभ संध्या';
    }
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div
      onClick={() => {
        onPressFeedback();
        onOpenCustomizer();
      }}
      className={`plush-card h-full p-4 flex flex-col justify-between cursor-pointer border ${theme.cardBorder} ${theme.cardBg} select-none transition-transform hover:scale-[1.02] active:scale-[0.98]`}
    >
      <div className="flex items-center justify-between">
        <div className="relative">
          <div className="w-13 h-13 rounded-full overflow-hidden border-2 border-white/50 shadow-md bg-white/20 flex items-center justify-center">
            <img
              src={profile.avatarUrl || theme.avatarDefault}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-white shadow flex items-center justify-center text-[10px] text-white">
            ★
          </span>
        </div>
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold text-white shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>LVL 5</span>
        </div>
      </div>

      <div className="mt-2">
        <p className={`text-xs font-medium ${theme.cardSubtext} opacity-90`}>
          {getGreeting()},
        </p>
        <h3 className={`text-lg font-bold truncate plush-text-3d ${theme.cardText}`}>
          {profile.name || 'Friend'}
        </h3>
        <p className="text-[11px] text-white/75 truncate mt-0.5">
          {profile.greeting || (language === 'hi' ? 'आपका स्वागत है' : 'Welcome to your soft world')}
        </p>
      </div>
    </div>
  );
};
