import React, { useState } from 'react';
import { X, Check, Coffee, Plus, Trash2, Clock, Sparkles } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface MeriendaRemindersModalProps {
  isOpen: boolean;
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const MeriendaRemindersModal: React.FC<MeriendaRemindersModalProps> = ({
  isOpen,
  onClose,
  soundEffects,
  hapticFeedback,
}) => {
  const [items, setItems] = useState([
    { id: '1', text: 'Afternoon Chamomile Tea & Honey 🍯', done: true },
    { id: '2', text: 'Fresh Chocolate Swirl Cupcake 🧁', done: false },
    { id: '3', text: 'Give Puppy afternoon treat 🐶', done: false },
    { id: '4', text: 'Take 5-minute deep breathing break ✨', done: false },
  ]);
  const [newText, setNewText] = useState('');

  if (!isOpen) return null;

  const toggleDone = (id: string) => {
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it))
    );
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), text: newText.trim(), done: false },
    ]);
    setNewText('');
  };

  const deleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playPlushPop(soundEffects);
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return (
    <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-sm plush-fur-card p-5 border-2 border-white/40 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 plush-fur-socket flex items-center justify-center text-2xl">
              🧁
            </div>
            <div>
              <h3 className="font-black text-base plush-text-3d text-white uppercase tracking-wider">
                MERIENDA • Snack & Tasks
              </h3>
              <p className="text-[11px] text-white/90">Cozy teatime reminders</p>
            </div>
          </div>
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(20, hapticFeedback);
              onClose();
            }}
            className="w-8 h-8 plush-fur-socket flex items-center justify-center text-white active:scale-90"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input */}
        <form onSubmit={addItem} className="my-3 flex gap-2">
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Add snack, reminder or task..."
            className="flex-1 px-3.5 py-2 rounded-xl bg-black/30 border border-white/25 text-white placeholder:text-white/60 text-xs focus:outline-none focus:border-white"
          />
          <button
            type="submit"
            className="w-9 h-9 plush-fur-socket flex items-center justify-center text-white active:scale-90"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
          </button>
        </form>

        {/* List */}
        <div className="space-y-2 overflow-y-auto no-scrollbar flex-1 pr-1">
          {items.map((it) => (
            <div
              key={it.id}
              onClick={() => toggleDone(it.id)}
              className="p-3 rounded-2xl bg-black/25 hover:bg-black/35 border border-white/20 flex items-center justify-between cursor-pointer shadow active:scale-98 transition-all"
            >
              <div className="flex items-center gap-2.5 flex-1 min-w-0 mr-2">
                <div
                  className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-colors ${
                    it.done
                      ? 'bg-amber-400 border-amber-400 text-black'
                      : 'border-white/60 bg-white/10'
                  }`}
                >
                  {it.done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
                <span
                  className={`text-xs font-bold text-white leading-snug break-words ${
                    it.done ? 'line-through opacity-60' : ''
                  }`}
                >
                  {it.text}
                </span>
              </div>
              <button
                onClick={(e) => deleteItem(it.id, e)}
                className="text-white/60 hover:text-rose-300 p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
