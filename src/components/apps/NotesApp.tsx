import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, FileText, Search } from 'lucide-react';
import { NoteItem } from '../../types';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface NotesAppProps {
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

const DEFAULT_NOTES: NoteItem[] = [
  {
    id: '1',
    title: 'Plush World Wishlist',
    content: '1. Soft mint velvet pillow\n2. Fluffy bunny plush toy\n3. Pastel green tea mug\n4. Cozy socks',
    color: 'bg-[#E8F5E9] text-[#1B5E20]',
    updatedAt: Date.now() - 3600000,
  },
  {
    id: '2',
    title: 'Cozy Morning Routine',
    content: 'Wake up with gentle alarm, pet the fluffy bunny, listen to lo-fi beats, check weather forecast.',
    color: 'bg-[#FFF3E0] text-[#E65100]',
    updatedAt: Date.now() - 7200000,
  },
];

export const NotesApp: React.FC<NotesAppProps> = ({ onClose, soundEffects, hapticFeedback }) => {
  const [notes, setNotes] = useState<NoteItem[]>(() => {
    try {
      const saved = localStorage.getItem('plush_notes');
      return saved ? JSON.parse(saved) : DEFAULT_NOTES;
    } catch {
      return DEFAULT_NOTES;
    }
  });

  const [search, setSearch] = useState('');
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('plush_notes', JSON.stringify(notes));
    } catch {
      // Ignore
    }
  }, [notes]);

  const handleCreate = () => {
    if (!newTitle.trim() && !newContent.trim()) {
      setIsCreating(false);
      return;
    }
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);

    const colors = [
      'bg-[#E8F5E9] text-[#1B5E20]',
      'bg-[#FFF3E0] text-[#E65100]',
      'bg-[#EDE7F6] text-[#4A148C]',
      'bg-[#E1F5FE] text-[#01579B]',
      'bg-[#FCE4EC] text-[#880E4F]',
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];

    const note: NoteItem = {
      id: Date.now().toString(),
      title: newTitle || 'Untitled Note',
      content: newContent,
      color,
      updatedAt: Date.now(),
    };

    setNotes([note, ...notes]);
    setNewTitle('');
    setNewContent('');
    setIsCreating(false);
  };

  const handleDelete = (id: string) => {
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    setNotes(notes.filter((n) => n.id !== id));
    if (selectedNote?.id === id) setSelectedNote(null);
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#1F4A34] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-amber-300" />
          <h2 className="text-xl font-black plush-text-3d">Plush Notes</h2>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Search & Add Bar */}
      <div className="flex items-center gap-2 my-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full py-2.5 pl-9 pr-3 rounded-2xl bg-white/15 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none"
          />
          <Search className="w-4 h-4 text-white/50 absolute left-3 top-3" />
        </div>
        <button
          onClick={() => {
            playPlushPop(soundEffects);
            setIsCreating(true);
          }}
          className="px-4 py-2.5 rounded-2xl bg-emerald-300 text-emerald-950 font-bold text-sm flex items-center gap-1.5 shadow active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New</span>
        </button>
      </div>

      {/* Note Creation Modal */}
      {isCreating && (
        <div className="my-2 p-4 rounded-3xl bg-white/95 text-neutral-900 shadow-2xl border border-white flex flex-col gap-2">
          <input
            type="text"
            placeholder="Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full text-base font-bold border-b border-neutral-200 pb-1 focus:outline-none"
          />
          <textarea
            placeholder="Type your cozy note here..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            rows={3}
            className="w-full text-sm resize-none focus:outline-none"
          />
          <div className="flex justify-end gap-2 mt-1">
            <button
              onClick={() => setIsCreating(false)}
              className="px-3 py-1.5 rounded-xl bg-neutral-200 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold shadow"
            >
              Save Note
            </button>
          </div>
        </div>
      )}

      {/* Notes Grid */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-16 text-white/60">
            <p>No notes found. Tap + to write one!</p>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div
              key={note.id}
              className={`p-4 rounded-3xl shadow-md border border-black/5 transition-transform hover:scale-[1.01] ${note.color}`}
            >
              <div className="flex items-start justify-between">
                <h4 className="text-base font-black truncate">{note.title}</h4>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="p-1 rounded-full hover:bg-black/10 active:scale-90 text-neutral-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs mt-1.5 whitespace-pre-wrap leading-relaxed opacity-90">
                {note.content}
              </p>
              <span className="text-[10px] opacity-60 block mt-2">
                {new Date(note.updatedAt).toLocaleDateString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
