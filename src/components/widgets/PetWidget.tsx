import React, { useState } from 'react';
import { UserProfile, ThemeConfig } from '../../types';
import { Heart, Sparkles, Smile } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playPetChirp, triggerHaptic } from '../../utils/audio';

interface PetWidgetProps {
  profile: UserProfile;
  theme: ThemeConfig;
  language: 'en' | 'hi';
  onUpdateHappiness: (newLevel: number) => void;
  onPressFeedback: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const PetWidget: React.FC<PetWidgetProps> = ({
  profile,
  theme,
  language,
  onUpdateHappiness,
  onPressFeedback,
  soundEffects,
  hapticFeedback,
}) => {
  const [wiggling, setWiggling] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  const handlePet = (e: React.MouseEvent) => {
    onPressFeedback();
    playPetChirp(soundEffects);
    triggerHaptic(40, hapticFeedback);
    setWiggling(true);
    setTimeout(() => setWiggling(false), 600);

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const newHeart = { id: Date.now(), x: clickX, y: clickY };
    setHearts((prev) => [...prev, newHeart]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1000);

    const nextHappy = Math.min(100, (profile.petHappiness || 80) + 5);
    onUpdateHappiness(nextHappy);

    if (nextHappy === 100) {
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.6 },
      });
    }
  };

  const getPetImage = () => {
    if (profile.petType === 'bunny') {
      return '/src/assets/images/plush_pet_bunny_1789230976354.jpg';
    }
    return theme.petDefault || '/src/assets/images/plush_pet_bunny_1789230976354.jpg';
  };

  return (
    <div
      onClick={handlePet}
      className={`plush-card h-full p-3.5 flex flex-col justify-between cursor-pointer border ${theme.cardBorder} ${theme.cardBg} select-none relative overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]`}
    >
      {/* Floating Hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{ left: h.x, top: h.y }}
          className="absolute pointer-events-none text-rose-300 animate-heart-float z-20 flex items-center gap-0.5 font-black text-xs drop-shadow"
        >
          <Heart className="w-4 h-4 fill-rose-300" />
          <span>+love</span>
        </span>
      ))}

      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/25 text-[10px] font-bold text-white shadow-inner">
          <Smile className="w-3 h-3 text-amber-200" />
          <span>{profile.petHappiness}%</span>
        </div>
        <span className="text-[11px] font-semibold text-white/80">
          {language === 'hi' ? 'दबाएं और सहलाएं' : 'Tap to pet'}
        </span>
      </div>

      {/* Pet Avatar Character */}
      <div className="flex flex-col items-center justify-center my-1 z-10">
        <div
          className={`w-16 h-16 rounded-full p-1 bg-white/30 backdrop-blur-sm shadow-lg overflow-hidden relative ${
            wiggling ? 'animate-pet-wiggle' : 'animate-gentle-bob'
          }`}
        >
          <img
            src={getPetImage()}
            alt={profile.petName || 'Plush Bunny'}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <h4 className={`text-xs font-bold mt-1.5 plush-text-3d ${theme.cardText} truncate max-w-[120px]`}>
          {profile.petName || (language === 'hi' ? 'ख़रगोश' : 'Fluffy Bunny')}
        </h4>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-black/20 h-1.5 rounded-full overflow-hidden z-10">
        <div
          className="bg-gradient-to-r from-amber-300 to-rose-400 h-full rounded-full transition-all duration-300"
          style={{ width: `${profile.petHappiness}%` }}
        />
      </div>
    </div>
  );
};
