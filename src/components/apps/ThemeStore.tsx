import React, { useState } from 'react';
import { X, Check, Palette, Sparkles, Sliders } from 'lucide-react';
import { THEMES } from '../../constants/themes';
import { ThemeConfig, ThemeId } from '../../types';
import { playPlushPop, triggerHaptic } from '../../utils/audio';
import confetti from 'canvas-confetti';

interface ThemeStoreProps {
  currentThemeId: ThemeId;
  onSelectTheme: (themeId: ThemeId, customOverrides?: Partial<ThemeConfig>) => void;
  onClose: () => void;
  language: 'en' | 'hi';
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const ThemeStore: React.FC<ThemeStoreProps> = ({
  currentThemeId,
  onSelectTheme,
  onClose,
  language,
  soundEffects,
  hapticFeedback,
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  const [customBg, setCustomBg] = useState('#D81B60');
  const [customCard, setCustomCard] = useState('#F06292');
  const [customCornerRadius, setCustomCornerRadius] = useState(28);

  const handleApply = (id: ThemeId) => {
    playPlushPop(soundEffects);
    triggerHaptic(50, hapticFeedback);
    onSelectTheme(id);
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  const handleApplyCustom = () => {
    playPlushPop(soundEffects);
    triggerHaptic(50, hapticFeedback);
    onSelectTheme('custom', {
      bgGradient: `from-[${customBg}] via-[${customBg}] to-[${customBg}]`,
      cardBg: `bg-[${customCard}]/90`,
      cornerRadius: customCornerRadius,
    });
    confetti({
      particleCount: 35,
      spread: 70,
      origin: { y: 0.7 },
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#172E21] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Palette className="w-6 h-6 text-amber-300" />
          <h2 className="text-xl font-black plush-text-3d">
            {language === 'hi' ? 'थीम स्टोर' : 'Plush Theme Store'}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 my-2 bg-black/20 p-1 rounded-2xl">
        <button
          onClick={() => setActiveTab('presets')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'presets' ? 'bg-white text-emerald-950 shadow' : 'text-white/70'
          }`}
        >
          {language === 'hi' ? 'शानदार थीम्स' : 'Curated Themes'}
        </button>
        <button
          onClick={() => setActiveTab('custom')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'custom' ? 'bg-white text-emerald-950 shadow' : 'text-white/70'
          }`}
        >
          {language === 'hi' ? 'कस्टम डिज़ाइनर' : 'Custom Palette'}
        </button>
      </div>

      {/* Presets List */}
      {activeTab === 'presets' ? (
        <div className="flex-1 space-y-4 my-2">
          {Object.values(THEMES).map((th) => {
            const isSelected = th.id === currentThemeId;
            return (
              <div
                key={th.id}
                className={`plush-card p-4 bg-gradient-to-r ${th.bgGradient} border-2 ${
                  isSelected ? 'border-amber-300 shadow-2xl scale-[1.01]' : 'border-white/20'
                } relative overflow-hidden transition-all`}
              >
                {isSelected && (
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-amber-300 text-amber-950 font-black text-[10px] flex items-center gap-1 shadow">
                    <Check className="w-3 h-3" />
                    <span>ACTIVE</span>
                  </span>
                )}

                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/50 shadow flex items-center justify-center bg-white/20">
                    {th.wallpaperUrl ? (
                      <img
                        src={th.wallpaperUrl}
                        alt={th.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-300" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-black plush-text-3d text-white truncate">
                      {language === 'hi' ? th.hindiName : th.name}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-2 mt-0.5">
                      {th.description}
                    </p>
                  </div>
                </div>

                {/* Color swatches peek */}
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/15">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold text-white/70">Palette:</span>
                    <span className="w-4 h-4 rounded-full bg-emerald-400 border border-white" />
                    <span className="w-4 h-4 rounded-full bg-white border border-white" />
                    <span className="w-4 h-4 rounded-full bg-amber-200 border border-white" />
                  </div>

                  <button
                    onClick={() => handleApply(th.id)}
                    disabled={isSelected}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-transform active:scale-95 shadow ${
                      isSelected
                        ? 'bg-white/30 text-white/60 cursor-default'
                        : 'bg-white text-emerald-950 hover:bg-white/95'
                    }`}
                  >
                    {isSelected ? 'Applied' : 'Apply Theme'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Custom Palette Tab */
        <div className="flex-1 space-y-4 my-3 p-4 rounded-3xl bg-black/20 border border-white/15">
          <div className="flex items-center gap-2 text-amber-200">
            <Sliders className="w-5 h-5" />
            <h3 className="font-bold text-base">Custom Plush Styling</h3>
          </div>

          <div>
            <label className="block text-xs font-bold text-white/80 mb-1">
              Background Hue:
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customBg}
                onChange={(e) => setCustomBg(e.target.value)}
                className="w-12 h-10 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <span className="text-xs font-mono">{customBg}</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-white/80 mb-1">
              Widget Plush Tint:
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customCard}
                onChange={(e) => setCustomCard(e.target.value)}
                className="w-12 h-10 rounded-xl cursor-pointer bg-transparent border-0"
              />
              <span className="text-xs font-mono">{customCard}</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-white/80 mb-1">
              Plush Corner Radius: {customCornerRadius}px
            </label>
            <input
              type="range"
              min="16"
              max="40"
              value={customCornerRadius}
              onChange={(e) => setCustomCornerRadius(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
          </div>

          <button
            onClick={handleApplyCustom}
            className="w-full mt-4 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-sm shadow-xl active:scale-95 transition-transform"
          >
            Save & Apply Custom Theme
          </button>
        </div>
      )}
    </div>
  );
};
