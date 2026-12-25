import React, { useState } from 'react';
import { Search, X, Plus, Info, Pin, ExternalLink } from 'lucide-react';
import { AppItem, AppCategory, ThemeConfig } from '../../types';
import { AppIcon } from '../AppIcon';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface AppDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  apps: AppItem[];
  theme: ThemeConfig;
  language: 'en' | 'hi';
  onLaunchApp: (app: AppItem) => void;
  onAddToHomeScreen: (app: AppItem) => void;
  onOpenAddCustomApp: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const AppDrawer: React.FC<AppDrawerProps> = ({
  isOpen,
  onClose,
  apps,
  theme,
  language,
  onLaunchApp,
  onAddToHomeScreen,
  onOpenAddCustomApp,
  soundEffects,
  hapticFeedback,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AppCategory | 'all'>('all');
  const [contextApp, setContextApp] = useState<AppItem | null>(null);

  if (!isOpen) return null;

  const filteredApps = apps
    .filter((app) => {
      const matchSearch =
        app.name.toLowerCase().includes(search.toLowerCase()) ||
        app.hindiName.includes(search);
      const matchCat = selectedCategory === 'all' || app.category === selectedCategory;
      return matchSearch && matchCat;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const handleAppClick = (app: AppItem) => {
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    onLaunchApp(app);
  };

  const handleAppContextMenu = (e: React.MouseEvent | React.TouchEvent, app: AppItem) => {
    e.preventDefault();
    triggerHaptic(40, hapticFeedback);
    setContextApp(app);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xl flex flex-col justify-end select-none font-['Fredoka',sans-serif]">
      {/* Background tap to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Card */}
      <div
        style={{
          borderRadius: `${theme.cornerRadius + 8}px ${theme.cornerRadius + 8}px 0 0`,
        }}
        className="relative z-10 w-full max-h-[92vh] h-[90vh] plush-fur-bg p-5 flex flex-col shadow-2xl border-t-2 border-white/40"
      >
        {/* Drag Handle */}
        <div className="w-12 h-1.5 bg-white/40 rounded-full mx-auto mb-3 cursor-pointer" onClick={onClose} />

        {/* Top Header & Search */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-black text-white plush-text-3d">
            {language === 'hi' ? 'सभी ऐप्स' : 'App Drawer'}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                playPlushPop(soundEffects);
                onOpenAddCustomApp();
              }}
              className="px-3 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-bold flex items-center gap-1 shadow-inner active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'ऐप जोड़ें' : 'Add App'}</span>
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center active:scale-95"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={language === 'hi' ? 'ऐप खोजें...' : 'Search apps...'}
            className="w-full py-2.5 pl-10 pr-4 rounded-2xl bg-white/20 border border-white/25 text-white placeholder-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 shadow-inner"
          />
          <Search className="w-4 h-4 text-white/60 absolute left-3.5 top-3" />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-2.5 text-white/70 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar">
          {[
            { id: 'all', label: 'All', hi: 'सभी' },
            { id: 'system', label: 'System', hi: 'सिस्टम' },
            { id: 'social', label: 'Social', hi: 'सोशल' },
            { id: 'media', label: 'Media', hi: 'मीडिया' },
            { id: 'tools', label: 'Tools', hi: 'उपकरण' },
            { id: 'productivity', label: 'Work', hi: 'कार्य' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                playPlushPop(soundEffects);
                setSelectedCategory(cat.id as typeof selectedCategory);
              }}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-white text-emerald-950 shadow-md scale-105'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
            >
              {language === 'hi' ? cat.hi : cat.label}
            </button>
          ))}
        </div>

        {/* App Grid */}
        <div className="flex-1 overflow-y-auto pr-1">
          {filteredApps.length === 0 ? (
            <div className="text-center py-20 text-white/70">
              <p>No apps found for "{search}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-y-5 gap-x-3 pb-8">
              {filteredApps.map((app) => (
                <div
                  key={app.id}
                  onClick={() => handleAppClick(app)}
                  onContextMenu={(e) => handleAppContextMenu(e, app)}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  <div
                    className={`w-15 h-15 rounded-3xl plush-icon flex items-center justify-center text-white bg-gradient-to-b ${
                      app.customColor || 'from-emerald-400 to-emerald-600'
                    } shadow-lg relative group-active:scale-95 transition-transform`}
                  >
                    <AppIcon name={app.icon} className="w-7 h-7 drop-shadow" />
                  </div>
                  <span className="text-[11px] font-bold text-white text-center mt-1.5 line-clamp-1 max-w-[68px] plush-text-3d">
                    {language === 'hi' ? app.hindiName : app.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Context Menu Modal */}
      {contextApp && (
        <div className="fixed inset-0 z-60 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-xs rounded-3xl bg-white text-neutral-900 p-5 shadow-2xl animate-scale-up">
            <div className="flex items-center gap-3 pb-3 border-b border-neutral-100">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-b ${
                  contextApp.customColor || 'from-emerald-400 to-emerald-600'
                } shadow`}
              >
                <AppIcon name={contextApp.icon} className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base">{contextApp.name}</h3>
                <span className="text-xs text-neutral-500 uppercase tracking-wide">
                  {contextApp.category} app
                </span>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              <button
                onClick={() => {
                  onAddToHomeScreen(contextApp);
                  setContextApp(null);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl hover:bg-neutral-100 font-semibold text-sm text-emerald-800 active:bg-neutral-200"
              >
                <Pin className="w-4 h-4" />
                <span>Add to Home Screen</span>
              </button>

              <button
                onClick={() => {
                  onLaunchApp(contextApp);
                  setContextApp(null);
                  onClose();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl hover:bg-neutral-100 font-semibold text-sm text-neutral-800 active:bg-neutral-200"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch App</span>
              </button>

              <button
                onClick={() => {
                  alert(
                    `App Info: ${contextApp.name}\nPackage: com.plushhome.${contextApp.id}\nType: ${
                      contextApp.isSystem ? 'Built-in 3D Plush Tool' : 'Web Integration'
                    }`
                  );
                  setContextApp(null);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-2xl hover:bg-neutral-100 font-semibold text-sm text-neutral-600 active:bg-neutral-200"
              >
                <Info className="w-4 h-4" />
                <span>App Info</span>
              </button>
            </div>

            <button
              onClick={() => setContextApp(null)}
              className="w-full mt-4 py-2 rounded-xl bg-neutral-100 font-bold text-xs text-neutral-700 hover:bg-neutral-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
