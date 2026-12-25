import React, { useState } from 'react';
import { X, Check, Sparkles, Volume2, VolumeX, Smartphone, Image, RefreshCw, ChevronRight } from 'lucide-react';
import { FUR_THEMES_17, FurTheme17 } from '../../constants/furThemes17';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface PlushSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeThemeId: string;
  onSelectTheme: (theme: FurTheme17) => void;
  userName: string;
  onUpdateUserName: (name: string) => void;
  onOpenPhotoStudio: () => void;
  soundEffects: boolean;
  onToggleSound: (enabled: boolean) => void;
  hapticFeedback: boolean;
  onToggleHaptic: (enabled: boolean) => void;
  isDefaultHome?: boolean;
  onOpenDefaultLauncherGuide?: () => void;
}

export const PlushSettingsModal: React.FC<PlushSettingsModalProps> = ({
  isOpen,
  onClose,
  activeThemeId,
  onSelectTheme,
  userName,
  onUpdateUserName,
  onOpenPhotoStudio,
  soundEffects,
  onToggleSound,
  hapticFeedback,
  onToggleHaptic,
  isDefaultHome = false,
  onOpenDefaultLauncherGuide,
}) => {
  const [editingName, setEditingName] = useState(userName);
  const [activeTab, setActiveTab] = useState<'themes' | 'preferences'>('themes');

  if (!isOpen) return null;

  const currentTheme = FUR_THEMES_17.find((t) => t.id === activeThemeId) || FUR_THEMES_17[0];

  const handleSelect = (theme: FurTheme17) => {
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    onSelectTheme(theme);
  };

  const handleSaveName = () => {
    if (editingName.trim()) {
      onUpdateUserName(editingName.trim());
      playPlushPop(soundEffects);
    }
  };

  return (
    <div className="fixed inset-0 z-60 bg-black/65 backdrop-blur-sm flex flex-col justify-end select-none font-['Fredoka',sans-serif]">
      {/* Background backdrop dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Bottom Sheet / Modal */}
      <div className="relative z-10 w-full max-w-[430px] mx-auto max-h-[90vh] h-[88vh] bg-[#1a2d1d] text-white rounded-t-[38px] border-t-2 border-white/30 shadow-2xl flex flex-col overflow-hidden">
        {/* Soft Fur Texture Background Tint */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-screen"
          style={{
            backgroundColor: currentTheme.hex,
            backgroundImage: `radial-gradient(circle at 50% 20%, rgba(255,255,255,0.4) 0%, transparent 70%)`,
          }}
        />

        {/* Pull Handle */}
        <div className="w-12 h-1.5 bg-white/40 rounded-full mx-auto mt-3 cursor-pointer" onClick={onClose} />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 pt-3 pb-2 border-b border-white/15 relative z-10">
          <div className="flex items-center gap-2.5">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md border border-white/30"
              style={{ backgroundColor: currentTheme.hex }}
            >
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-black plush-text-3d leading-tight">
                Settings & 17 Themes
              </h2>
              <p className="text-[11px] text-white/70">17 मखमली रंग और कस्टमाइज़ेशन</p>
            </div>
          </div>
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              onClose();
            }}
            className="w-9 h-9 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-90 flex items-center justify-center text-white border border-white/20 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1-Tap Set as Default Home Launcher Banner */}
        <div className="px-4 pt-2.5 pb-1 relative z-10">
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(30, hapticFeedback);
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const native = (window as any).PlushNative;
              if (native && typeof native.openDefaultLauncherSettings === 'function') {
                native.openDefaultLauncherSettings();
              } else if (onOpenDefaultLauncherGuide) {
                onClose();
                onOpenDefaultLauncherGuide();
              }
            }}
            className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-[#32E675] to-[#10B981] text-[#052414] font-black text-xs shadow-lg active:scale-96 transition-transform flex items-center justify-between border border-white/50"
          >
            <span className="flex items-center gap-2">
              <span className="text-base">🏠</span>
              <span>{isDefaultHome ? 'PlushHome Default Launcher Active ✅' : 'Set as Default Home Launcher'}</span>
            </span>
            <span className="px-2 py-0.5 rounded-full bg-black/15 text-[10px] font-black">
              {isDefaultHome ? 'CHANGE' : 'SET →'}
            </span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center px-5 pt-2 pb-1 gap-2 relative z-10">
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              setActiveTab('themes');
            }}
            className={`flex-1 py-2 px-3 rounded-2xl text-xs font-black transition-all flex items-center justify-center gap-1.5 border ${
              activeTab === 'themes'
                ? 'bg-white text-emerald-950 shadow-md border-white scale-102'
                : 'bg-white/10 text-white/80 border-white/10 hover:bg-white/15'
            }`}
          >
            <span className="text-sm">🎨</span>
            <span>17 Plush Colors ({FUR_THEMES_17.length})</span>
          </button>
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              setActiveTab('preferences');
            }}
            className={`flex-1 py-2 px-3 rounded-2xl text-xs font-black transition-all flex items-center justify-center gap-1.5 border ${
              activeTab === 'preferences'
                ? 'bg-white text-emerald-950 shadow-md border-white scale-102'
                : 'bg-white/10 text-white/80 border-white/10 hover:bg-white/15'
            }`}
          >
            <span className="text-sm">⚙️</span>
            <span>Preferences & Sound</span>
          </button>
        </div>

        {/* Tab 1: 17 Plush Colors & Themes */}
        {activeTab === 'themes' && (
          <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3 no-scrollbar relative z-10">
            {/* Active Theme Highlight Banner */}
            <div
              className="p-3.5 rounded-3xl border-2 border-white/30 shadow-lg flex items-center justify-between relative overflow-hidden"
              style={{ backgroundColor: currentTheme.cardHex }}
            >
              <div className="flex items-center gap-3 relative z-10">
                <div
                  className="w-12 h-12 rounded-full border-2 border-white/80 shadow-md flex items-center justify-center text-xl"
                  style={{ backgroundColor: currentTheme.socketHex }}
                >
                  {currentTheme.emoji}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/25">
                      {currentTheme.tag}
                    </span>
                    <span className="text-[10px] text-emerald-200 font-bold">Active Theme</span>
                  </div>
                  <h3 className="font-black text-sm text-white drop-shadow leading-tight mt-0.5">
                    {currentTheme.name}
                  </h3>
                  <p className="text-[11px] text-white/90 font-medium">
                    {currentTheme.hindiName}
                  </p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-white text-emerald-900 flex items-center justify-center shadow-md">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
            </div>

            {/* Instruction / Note */}
            <div className="px-1 text-[11px] text-white/70 flex items-center justify-between">
              <span>Apna pasandeeda plush fur color chuniye:</span>
              <span className="text-white/50 text-[10px]">17 Colors Available</span>
            </div>

            {/* 17 Theme Cards Grid */}
            <div className="grid grid-cols-2 gap-2.5 pb-6">
              {FUR_THEMES_17.map((theme, index) => {
                const isSelected = theme.id === activeThemeId;
                return (
                  <button
                    key={theme.id}
                    onClick={() => handleSelect(theme)}
                    className={`relative p-3 rounded-2xl text-left transition-all border flex flex-col justify-between group active:scale-95 ${
                      isSelected
                        ? 'border-white bg-white/25 shadow-xl ring-2 ring-white/60 scale-101'
                        : 'border-white/15 bg-white/10 hover:bg-white/15 hover:border-white/30'
                    }`}
                  >
                    {/* Top Row: Color circle swatch + Number Badge + Check */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {/* Realistic Fur Swatch Bubble */}
                        <div
                          className="w-9 h-9 rounded-full border-2 border-white/60 shadow-md flex items-center justify-center text-base"
                          style={{
                            backgroundColor: theme.hex,
                            boxShadow: `inset 0 2px 4px rgba(255,255,255,0.4), 0 3px 6px rgba(0,0,0,0.3)`,
                          }}
                        >
                          {theme.emoji}
                        </div>
                        <span className="text-[10px] font-black text-white/60">
                          #{index + 1}
                        </span>
                      </div>

                      {isSelected ? (
                        <div className="w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center shadow">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      ) : (
                        <div
                          className="w-4 h-4 rounded-full border border-white/40 opacity-70"
                          style={{ backgroundColor: theme.hex }}
                        />
                      )}
                    </div>

                    {/* Titles */}
                    <div>
                      <h4 className="text-xs font-black text-white leading-tight line-clamp-1">
                        {theme.name}
                      </h4>
                      <p className="text-[10px] text-white/80 font-semibold line-clamp-1 mt-0.5">
                        {theme.hindiName}
                      </p>
                      <p className="text-[9px] text-white/60 line-clamp-1 mt-1">
                        {theme.description}
                      </p>
                    </div>

                    {/* Tag / Mood */}
                    <div className="mt-2 pt-1.5 border-t border-white/10 flex items-center justify-between text-[9px]">
                      <span className="text-white/70 font-bold">{theme.tag}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: theme.accentColor }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Preferences, Sounds, Profile */}
        {activeTab === 'preferences' && (
          <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4 no-scrollbar relative z-10">
            {/* User Name Setting */}
            <div className="p-4 rounded-3xl bg-white/10 border border-white/15 space-y-2">
              <label className="text-xs font-bold text-white/80 block">
                Launcher Name / Profile Name:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  placeholder="Enter your name (e.g. JAZMIN)"
                  maxLength={18}
                  className="flex-1 py-2 px-3 rounded-2xl bg-black/30 border border-white/20 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <button
                  onClick={handleSaveName}
                  className="py-2 px-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-xs active:scale-90 transition-transform"
                >
                  Save
                </button>
              </div>
              <p className="text-[10px] text-white/60">
                Yeh naam top-right music & photo card par show hota hai.
              </p>
            </div>

            {/* Gallery Photo Studio Shortcut */}
            <div className="p-4 rounded-3xl bg-white/10 border border-white/15 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/30 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                  <Image className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Gallery Photo Studio</h4>
                  <p className="text-[10px] text-white/70">Phone gallery se apni pic lagayein</p>
                </div>
              </div>
              <button
                onClick={() => {
                  playPlushPop(soundEffects);
                  onClose();
                  onOpenPhotoStudio();
                }}
                className="py-1.5 px-3 rounded-xl bg-white text-emerald-950 font-bold text-xs active:scale-90"
              >
                Open
              </button>
            </div>

            {/* Sound & Haptic Toggles */}
            <div className="p-4 rounded-3xl bg-white/10 border border-white/15 space-y-3">
              <h4 className="font-bold text-xs text-white/90">Audio & Haptic Feedback</h4>

              {/* Sound toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {soundEffects ? (
                    <Volume2 className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-white/50" />
                  )}
                  <div>
                    <span className="text-xs font-bold block">Plush Sound Effects</span>
                    <span className="text-[10px] text-white/60">Button taps pop sound</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={soundEffects}
                  onChange={(e) => {
                    onToggleSound(e.target.checked);
                    playPlushPop(e.target.checked);
                  }}
                  className="w-5 h-5 accent-emerald-400 cursor-pointer"
                />
              </div>

              {/* Haptic toggle */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="w-4 h-4 text-emerald-300" />
                  <div>
                    <span className="text-xs font-bold block">Haptic Vibration</span>
                    <span className="text-[10px] text-white/60">Gentle tactile feedback</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={hapticFeedback}
                  onChange={(e) => {
                    onToggleHaptic(e.target.checked);
                    triggerHaptic(25, e.target.checked);
                  }}
                  className="w-5 h-5 accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Reset to Classic Reference Mint */}
            <div className="pt-2">
              <button
                onClick={() => {
                  const classic = FUR_THEMES_17[0];
                  handleSelect(classic);
                }}
                className="w-full py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-white/15 active:scale-95 text-xs font-bold text-white/80 border border-white/15 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to Classic Lime Mint Theme (#1)</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer info bar */}
        <div className="p-3 bg-black/30 border-t border-white/10 flex items-center justify-between text-[10px] text-white/60 px-5">
          <span>Plush Launcher • 17 Furry Colors</span>
          <button
            onClick={onClose}
            className="font-bold text-emerald-300 hover:underline"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
