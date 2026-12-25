import React, { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';
import { AppItem } from '../../types';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface AddCustomAppModalProps {
  onAddApp: (app: AppItem) => void;
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const AddCustomAppModal: React.FC<AddCustomAppModalProps> = ({
  onAddApp,
  onClose,
  soundEffects,
  hapticFeedback,
}) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<'social' | 'tools' | 'media' | 'productivity'>('tools');
  const [selectedColor, setSelectedColor] = useState('from-emerald-400 to-emerald-600');
  const [selectedIcon, setSelectedIcon] = useState('Globe');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);

    const newApp: AppItem = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      hindiName: name.trim(),
      icon: selectedIcon,
      category,
      action: 'url',
      url: url.trim() || undefined,
      customColor: selectedColor,
      isSystem: false,
    };

    onAddApp(newApp);
    onClose();
  };

  const COLOR_CHOICES = [
    'from-emerald-400 to-emerald-600',
    'from-pink-400 to-rose-500',
    'from-blue-400 to-cyan-600',
    'from-amber-300 to-orange-500',
    'from-purple-400 to-indigo-600',
  ];

  const ICON_CHOICES = ['Globe', 'Heart', 'Sparkles', 'Star', 'Bookmark', 'Compass', 'BookOpen'];

  return (
    <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-sm rounded-3xl bg-[#1E4532] border border-white/20 text-[#FFF9EE] p-5 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <h3 className="font-black text-lg plush-text-3d">Add Custom App</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs text-white/70 mb-1">App or Web Tool Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Spotify, Notion, Reddit"
              className="w-full px-3 py-2 rounded-xl bg-white/15 border border-white/20 text-white text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-white/70 mb-1">Web URL / Destination</label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 rounded-xl bg-white/15 border border-white/20 text-white text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-white/70 mb-1">Color Palette</label>
            <div className="flex gap-2">
              {COLOR_CHOICES.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setSelectedColor(col)}
                  className={`w-7 h-7 rounded-full bg-gradient-to-br ${col} border-2 ${
                    selectedColor === col ? 'border-white scale-110' : 'border-transparent'
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-white/70 mb-1">Icon Style</label>
            <div className="flex gap-2">
              {ICON_CHOICES.map((ic) => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => setSelectedIcon(ic)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                    selectedIcon === ic ? 'bg-white text-emerald-950 shadow' : 'bg-white/15 text-white'
                  }`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 py-2.5 rounded-2xl bg-emerald-400 text-emerald-950 font-black text-sm shadow active:scale-95 flex items-center justify-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Launcher</span>
          </button>
        </form>
      </div>
    </div>
  );
};
