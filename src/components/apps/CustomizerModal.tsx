import React, { useState } from 'react';
import { X, Sliders, User, Heart, LayoutGrid, Check, Plus, Trash2, Globe } from 'lucide-react';
import { UserProfile, LauncherSettings, WidgetItem, ThemeConfig } from '../../types';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface CustomizerModalProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  settings: LauncherSettings;
  onUpdateSettings: (updated: Partial<LauncherSettings>) => void;
  widgets: WidgetItem[];
  onAddWidget: (type: WidgetItem['type']) => void;
  onRemoveWidget: (id: string) => void;
  theme: ThemeConfig;
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  profile,
  onUpdateProfile,
  settings,
  onUpdateSettings,
  widgets,
  onAddWidget,
  onRemoveWidget,
  theme,
  onClose,
  soundEffects,
  hapticFeedback,
}) => {
  const [tab, setTab] = useState<'profile' | 'appearance' | 'layout'>('profile');
  const [nameInput, setNameInput] = useState(profile.name);
  const [greetingInput, setGreetingInput] = useState(profile.greeting);
  const [petNameInput, setPetNameInput] = useState(profile.petName);

  const handleSaveProfile = () => {
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    onUpdateProfile({
      name: nameInput,
      greeting: greetingInput,
      petName: petNameInput,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#193A27] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Sliders className="w-6 h-6 text-amber-300" />
          <h2 className="text-xl font-black plush-text-3d">
            {settings.language === 'hi' ? 'कस्टमाइज़ेशन सेंटर' : 'Plush Customizer'}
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
        {[
          { id: 'profile', label: 'Avatar & Pet', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'appearance', label: 'Appearance', icon: <Sliders className="w-3.5 h-3.5" /> },
          { id: 'layout', label: 'Widgets', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => {
              playPlushPop(soundEffects);
              setTab(t.id as typeof tab);
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              tab === t.id ? 'bg-white text-emerald-950 shadow' : 'text-white/70'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Profile & Pet Tab */}
      {tab === 'profile' && (
        <div className="flex-1 space-y-4 my-2">
          {/* User Name & Greeting */}
          <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-3">
            <h3 className="font-bold text-sm text-emerald-200">User Identity</h3>
            <div>
              <label className="block text-xs text-white/70 mb-1">Your Name</label>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Alex"
                className="w-full px-3 py-2 rounded-xl bg-white/15 border border-white/20 text-white text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-white/70 mb-1">Welcome Greeting</label>
              <input
                type="text"
                value={greetingInput}
                onChange={(e) => setGreetingInput(e.target.value)}
                placeholder="Welcome to your soft world"
                className="w-full px-3 py-2 rounded-xl bg-white/15 border border-white/20 text-white text-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Avatar Choice */}
          <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-2">
            <h3 className="font-bold text-sm text-emerald-200">Avatar Character</h3>
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => {
                  onUpdateProfile({ avatarUrl: '/src/assets/images/plush_avatar_bear_1789230963775.jpg' });
                  playPlushPop(soundEffects);
                }}
                className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 cursor-pointer flex items-center gap-3 border border-white/20 active:scale-95"
              >
                <img
                  src="/src/assets/images/plush_avatar_bear_1789230963775.jpg"
                  alt="Bear"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-white"
                />
                <div>
                  <h4 className="font-bold text-xs">Moss Bear</h4>
                  <span className="text-[10px] text-white/60">Fluffy Velvet</span>
                </div>
              </div>

              <div
                onClick={() => {
                  onUpdateProfile({ avatarUrl: '/src/assets/images/plush_pet_bunny_1789230976354.jpg' });
                  playPlushPop(soundEffects);
                }}
                className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 cursor-pointer flex items-center gap-3 border border-white/20 active:scale-95"
              >
                <img
                  src="/src/assets/images/plush_pet_bunny_1789230976354.jpg"
                  alt="Bunny"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-white"
                />
                <div>
                  <h4 className="font-bold text-xs">Pastel Bunny</h4>
                  <span className="text-[10px] text-white/60">Marshmallow</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pet Companion */}
          <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-3">
            <h3 className="font-bold text-sm text-emerald-200">Pet Companion</h3>
            <div>
              <label className="block text-xs text-white/70 mb-1">Companion Name</label>
              <input
                type="text"
                value={petNameInput}
                onChange={(e) => setPetNameInput(e.target.value)}
                placeholder="Fluffy Bunny"
                className="w-full px-3 py-2 rounded-xl bg-white/15 border border-white/20 text-white text-sm focus:outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleSaveProfile}
            className="w-full py-3 rounded-2xl bg-emerald-400 text-emerald-950 font-bold text-sm active:scale-95 shadow"
          >
            Save Identity
          </button>
        </div>
      )}

      {/* Appearance Tab */}
      {tab === 'appearance' && (
        <div className="flex-1 space-y-4 my-2">
          {/* Language Toggle */}
          <div className="plush-card p-4 bg-black/20 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-emerald-300" />
              <div>
                <h4 className="font-bold text-sm">Language / भाषा</h4>
                <p className="text-xs text-white/70">English / हिन्दी</p>
              </div>
            </div>
            <div className="flex bg-black/30 p-1 rounded-xl">
              <button
                onClick={() => onUpdateSettings({ language: 'en' })}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  settings.language === 'en' ? 'bg-white text-emerald-950' : 'text-white'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onUpdateSettings({ language: 'hi' })}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  settings.language === 'hi' ? 'bg-white text-emerald-950' : 'text-white'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          {/* Icon Size */}
          <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-2">
            <h4 className="font-bold text-sm">Icon Size</h4>
            <div className="grid grid-cols-3 gap-2">
              {(['small', 'medium', 'large'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => onUpdateSettings({ iconSize: sz })}
                  className={`py-2 rounded-xl text-xs font-bold uppercase ${
                    settings.iconSize === sz ? 'bg-white text-emerald-950 shadow' : 'bg-white/15'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Sound & Haptic Toggles */}
          <div className="plush-card p-4 bg-black/20 border border-white/10 space-y-3">
            <h4 className="font-bold text-sm">Sensory & Feedback</h4>

            <div className="flex items-center justify-between">
              <span className="text-xs">Tactile Sound Effects</span>
              <input
                type="checkbox"
                checked={settings.soundEffects}
                onChange={(e) => onUpdateSettings({ soundEffects: e.target.checked })}
                className="w-5 h-5 accent-emerald-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs">Haptic Vibration</span>
              <input
                type="checkbox"
                checked={settings.hapticFeedback}
                onChange={(e) => onUpdateSettings({ hapticFeedback: e.target.checked })}
                className="w-5 h-5 accent-emerald-400 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs">Android Bezel Phone Frame</span>
              <input
                type="checkbox"
                checked={settings.deviceFrame}
                onChange={(e) => onUpdateSettings({ deviceFrame: e.target.checked })}
                className="w-5 h-5 accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Widgets & Layout Tab */}
      {tab === 'layout' && (
        <div className="flex-1 space-y-4 my-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-emerald-200">Active Home Widgets</h3>
            <span className="text-xs text-white/60">{widgets.length} active</span>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto">
            {widgets.map((w) => (
              <div
                key={w.id}
                className="flex items-center justify-between p-3 rounded-2xl bg-white/15 border border-white/10 text-xs font-semibold"
              >
                <span>{w.title}</span>
                <button
                  onClick={() => onRemoveWidget(w.id)}
                  className="p-1 rounded-full text-rose-300 hover:bg-white/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Widget Options */}
          <div className="pt-2 border-t border-white/15 space-y-2">
            <h4 className="font-bold text-xs text-white/80">Add Widget to Screen:</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              {[
                { type: 'weather' as const, label: '+ Weather Card' },
                { type: 'music' as const, label: '+ Music Bar' },
                { type: 'pet' as const, label: '+ Pet Companion' },
                { type: 'clock' as const, label: '+ 3D Clock' },
                { type: 'battery' as const, label: '+ Battery Info' },
                { type: 'quickToggles' as const, label: '+ Quick Controls' },
              ].map((btn) => (
                <button
                  key={btn.type}
                  onClick={() => {
                    playPlushPop(soundEffects);
                    onAddWidget(btn.type);
                  }}
                  className="py-2 px-3 rounded-xl bg-emerald-500/30 hover:bg-emerald-500/50 text-white active:scale-95"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
