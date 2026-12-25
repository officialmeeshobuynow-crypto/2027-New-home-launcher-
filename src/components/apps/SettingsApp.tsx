import React from 'react';
import { X, Settings, Download, RotateCcw, Home, Smartphone, Info, Shield, Sparkles, Check } from 'lucide-react';
import { LauncherSettings, ThemeConfig } from '../../types';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { playPlushPop, triggerHaptic } from '../../utils/audio';
import { FUR_THEMES_17, FurTheme17 } from '../../constants/furThemes17';

interface SettingsAppProps {
  settings: LauncherSettings;
  onUpdateSettings: (updated: Partial<LauncherSettings>) => void;
  onOpenDefaultLauncherGuide: () => void;
  onResetLayout: () => void;
  onClose: () => void;
  theme: ThemeConfig;
  activeFurThemeId?: string;
  onSelectFurTheme?: (theme: FurTheme17) => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const SettingsApp: React.FC<SettingsAppProps> = ({
  settings,
  onUpdateSettings,
  onOpenDefaultLauncherGuide,
  onResetLayout,
  onClose,
  theme,
  activeFurThemeId = 'lime_mint',
  onSelectFurTheme,
  soundEffects,
  hapticFeedback,
}) => {
  const { isInstallable, isInstalled, install, isIOS } = usePWAInstall();

  const handleExportBackup = () => {
    playPlushPop(soundEffects);
    const data = {
      settings,
      timestamp: Date.now(),
      version: '1.0.0',
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'plushhome-backup.json';
    a.click();
  };

  const handleSelectTheme = (t: FurTheme17) => {
    playPlushPop(soundEffects);
    triggerHaptic(25, hapticFeedback);
    if (onSelectFurTheme) {
      onSelectFurTheme(t);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#163523] text-[#FFF9EE] flex flex-col justify-between p-4 sm:p-5 select-none font-['Fredoka',sans-serif] overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/15">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-amber-200">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black plush-text-3d leading-tight">Launcher Settings</h2>
            <p className="text-[11px] text-white/70">17 Different Plush Colors & Themes</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4 flex-1 pb-6">
        {/* --- 17 DIFFERENT PLUSH COLORS & THEMES SECTION --- */}
        <div className="plush-card p-4 bg-white/10 border border-white/20 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">🎨</span>
              <div>
                <h3 className="font-black text-sm text-white">17 Plush Fur Colors (17 मखमली रंग)</h3>
                <p className="text-[11px] text-white/70">Tap any color to transform your entire launcher</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-emerald-950 font-black text-[10px]">
              17 Styles
            </span>
          </div>

          {/* 17 Theme Grid */}
          <div className="grid grid-cols-2 gap-2 max-h-[290px] overflow-y-auto pr-1 no-scrollbar">
            {FUR_THEMES_17.map((t, idx) => {
              const isSelected = t.id === activeFurThemeId;
              return (
                <button
                  key={t.id}
                  onClick={() => handleSelectTheme(t)}
                  className={`p-2.5 rounded-2xl border text-left flex items-center gap-2.5 transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-white/25 border-white ring-2 ring-white/50 shadow-md'
                      : 'bg-white/5 border-white/15 hover:bg-white/15'
                  }`}
                >
                  <div
                    className="w-8 h-8 rounded-full border-2 border-white shadow-inner flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ backgroundColor: t.hex }}
                  >
                    {t.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-white truncate block">
                        {t.name}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-emerald-300 stroke-[3]" />}
                    </div>
                    <span className="text-[9px] text-white/70 block truncate">
                      {t.hindiName}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Default Launcher Banner */}
        <div className="plush-card p-4 bg-gradient-to-r from-emerald-600 to-teal-700 border border-white/20 shadow-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Default Home App</h3>
              <p className="text-xs text-white/80">Set as your phone's main launcher</p>
            </div>
          </div>
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              onOpenDefaultLauncherGuide();
            }}
            className="px-3.5 py-1.5 rounded-full bg-white text-emerald-950 font-bold text-xs shadow active:scale-95"
          >
            Guide
          </button>
        </div>

        {/* PWA Install Button */}
        {isInstallable && (
          <div className="plush-card p-4 bg-gradient-to-r from-blue-600 to-indigo-700 border border-white/20 shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-white">Install PlushHome</h3>
                <p className="text-xs text-white/80">Add icon to Android Home Screen</p>
              </div>
            </div>
            <button
              onClick={() => {
                playPlushPop(soundEffects);
                install();
              }}
              className="px-4 py-1.5 rounded-full bg-white text-blue-950 font-bold text-xs shadow active:scale-95"
            >
              Install
            </button>
          </div>
        )}

        {/* Display & Gestures */}
        <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-3">
          <h4 className="font-bold text-sm text-emerald-200">Display & Behavior</h4>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-semibold block">Show App Labels</span>
              <span className="text-[11px] text-white/60">Display app text under icons</span>
            </div>
            <input
              type="checkbox"
              checked={settings.showLabels}
              onChange={(e) => onUpdateSettings({ showLabels: e.target.checked })}
              className="w-5 h-5 accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-semibold block">Reduced Motion</span>
              <span className="text-[11px] text-white/60">Limit continuous plush bobbing</span>
            </div>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(e) => onUpdateSettings({ reducedMotion: e.target.checked })}
              className="w-5 h-5 accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-semibold block">Tactile Plush Shadows</span>
              <span className="text-[11px] text-white/60">Deep inflated 3D rim shadows</span>
            </div>
            <input
              type="checkbox"
              checked={settings.plushShadows}
              onChange={(e) => onUpdateSettings({ plushShadows: e.target.checked })}
              className="w-5 h-5 accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Data & Backup */}
        <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-2.5">
          <h4 className="font-bold text-sm text-emerald-200">Layout & Data Management</h4>

          <button
            onClick={handleExportBackup}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-xs font-semibold"
          >
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4 text-emerald-300" />
              <span>Export Layout Backup (.json)</span>
            </div>
            <span className="text-white/60">Save</span>
          </button>

          <button
            onClick={() => {
              if (confirm('Reset home layout to theme default?')) {
                onResetLayout();
                playPlushPop(soundEffects);
              }
            }}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-xs font-semibold text-rose-300"
          >
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>Reset Home Screen Layout</span>
            </div>
            <span className="text-rose-400">Reset</span>
          </button>
        </div>

        {/* About Info */}
        <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-1 text-center">
          <Sparkles className="w-6 h-6 text-amber-300 mx-auto" />
          <h5 className="font-black text-sm text-white">PlushHome 3D Furry Launcher</h5>
          <p className="text-xs text-white/70">Version 1.2.0 • 17 Furry Colors Edition</p>
          <p className="text-[11px] text-white/50 pt-1">
            Inspired by soft 3D plush, velvet fleece, and lovable companions.
          </p>
        </div>
      </div>
    </div>
  );
};
