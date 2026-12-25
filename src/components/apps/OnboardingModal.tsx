import React from 'react';
import { Sparkles, Heart, Smartphone, ArrowRight } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';
import { IMAGES } from '../../assets/images';

interface OnboardingModalProps {
  onDismiss: () => void;
  language: 'en' | 'hi';
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  onDismiss,
  language,
  soundEffects,
  hapticFeedback,
}) => {
  const handleStart = () => {
    playPlushPop(soundEffects);
    triggerHaptic(50, hapticFeedback);
    onDismiss();
  };

  return (
    <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-sm rounded-[36px] bg-[#1E4C35] border-2 border-[#7FD4A7]/50 text-[#FFF9EE] p-6 shadow-2xl text-center relative overflow-hidden animate-scale-up">
        {/* Soft background glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl" />

        {/* Character Illustration */}
        <div className="relative mx-auto w-24 h-24 rounded-full p-1.5 bg-white/25 shadow-xl mb-4 animate-gentle-bob">
          <img
            src={IMAGES.plushPetBunny}
            alt="Welcome Bunny"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
          <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-rose-400 text-white shadow">
            <Heart className="w-4 h-4 fill-white" />
          </div>
        </div>

        <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-200 px-3 py-1 rounded-full bg-white/15">
          {language === 'hi' ? 'स्वागत है' : 'Welcome to PlushHome'}
        </span>

        <h2 className="text-2xl font-black plush-text-3d mt-2 text-white">
          {language === 'hi' ? 'आपका कोमल 3D फोन संसार' : 'Your Soft 3D Phone World'}
        </h2>

        <p className="text-xs text-white/80 leading-relaxed mt-2 px-2">
          {language === 'hi'
            ? 'मखमली और फूला हुआ इंटरफेस, 3D बटन, सहलाने योग्य पालतू खरगोश, संगीत और वास्तविक मौसम विजेट के साथ।'
            : 'Experience inflated 3D buttons, velvety plush textures, an interactive companion pet, soothing music, and a customizable Android home screen.'}
        </p>

        {/* Feature Highlights */}
        <div className="grid grid-cols-3 gap-2 my-4 text-[11px] font-bold">
          <div className="p-2 rounded-2xl bg-white/10 border border-white/10">
            <Sparkles className="w-4 h-4 text-amber-300 mx-auto mb-1" />
            <span>Tactile 3D</span>
          </div>
          <div className="p-2 rounded-2xl bg-white/10 border border-white/10">
            <Heart className="w-4 h-4 text-rose-300 mx-auto mb-1" />
            <span>Pet Bunny</span>
          </div>
          <div className="p-2 rounded-2xl bg-white/10 border border-white/10">
            <Smartphone className="w-4 h-4 text-emerald-300 mx-auto mb-1" />
            <span>Real PWA</span>
          </div>
        </div>

        <button
          onClick={handleStart}
          className="w-full py-3.5 rounded-2xl bg-emerald-300 hover:bg-emerald-200 text-emerald-950 font-black text-sm shadow-xl active:scale-95 flex items-center justify-center gap-2 transition-transform"
        >
          <span>{language === 'hi' ? 'शुरू करें' : 'Explore PlushHome'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
