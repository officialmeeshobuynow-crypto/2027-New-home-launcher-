import React, { useState, useRef } from 'react';
import { X, Upload, Camera, Image as ImageIcon, Check, Sparkles, RefreshCw, Trash2, Smile } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';
import confetti from 'canvas-confetti';

interface GalleryPhotoUploaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  userCustomPhoto: string | null;
  onSavePhoto: (photoDataUrl: string) => void;
  onRemovePhoto: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

const PRESET_PHOTOS = [
  {
    id: 'ref-man',
    name: 'Reference Guy (Image 2)',
    url: '/src/assets/images/user_photo_pose_1789232563362.jpg',
    tag: 'Image 2 Model',
  },
  {
    id: 'ref-jazmin',
    name: 'Jazmin (Image 1)',
    url: '/src/assets/images/jazmin_avatar_pic_1789232578186.jpg',
    tag: 'Image 1 Model',
  },
  {
    id: 'plush-girl',
    name: 'Plush Hoodie Girl',
    url: '/src/assets/images/plush_girl_hoodie_1789232550787.jpg',
    tag: 'Furry 3D',
  },
  {
    id: 'bear',
    name: 'Moss Bear',
    url: '/src/assets/images/plush_avatar_bear_1789230963775.jpg',
    tag: 'Velvet Toy',
  },
  {
    id: 'bunny',
    name: 'Fluffy Bunny',
    url: '/src/assets/images/plush_pet_bunny_1789230976354.jpg',
    tag: 'Marshmallow',
  },
];

export const GalleryPhotoUploaderModal: React.FC<GalleryPhotoUploaderModalProps> = ({
  isOpen,
  onClose,
  userCustomPhoto,
  onSavePhoto,
  onRemovePhoto,
  soundEffects,
  hapticFeedback,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string>(
    userCustomPhoto || PRESET_PHOTOS[0].url
  );
  const [previewApp, setPreviewApp] = useState<'whatsapp' | 'instagram' | 'chrome'>('whatsapp');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedPhoto(reader.result);
        playPlushPop(soundEffects);
        triggerHaptic(40, hapticFeedback);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApply = () => {
    playPlushPop(soundEffects);
    triggerHaptic(50, hapticFeedback);
    onSavePhoto(selectedPhoto);
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.6 },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-60 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-md rounded-[36px] bg-[#1C3B29] border-2 border-[#7FD4A7]/40 text-[#FFF9EE] p-5 shadow-2xl flex flex-col max-h-[92vh] overflow-y-auto no-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-2xl bg-emerald-400 text-emerald-950 shadow">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-lg plush-text-3d text-white">Gallery Photo Studio</h3>
              <p className="text-[11px] text-emerald-200">Set your photo on Apps & Widgets</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white active:scale-95"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Preview Card */}
        <div className="my-4 p-4 rounded-3xl bg-black/30 border border-white/10 flex flex-col items-center">
          <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-widest mb-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Live App Icon Preview (Image 2 Style)
          </span>

          {/* Sample 3D App Tile using the selected photo */}
          <div className="flex items-center gap-4 my-2">
            {/* WhatsApp Tile */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-b from-[#4CAF50] to-[#2E7D32] shadow-xl relative overflow-hidden flex items-center justify-between p-1.5 border border-white/25">
                {/* 3D App Logo Left */}
                <div className="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner z-10">
                  <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-white text-xs font-bold">W</span>
                  </div>
                </div>
                {/* User's Photo Right */}
                <div className="w-11 h-16 absolute -bottom-1 -right-1 overflow-hidden z-20">
                  <img
                    src={selectedPhoto}
                    alt="User"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top rounded-bl-xl drop-shadow-md"
                  />
                </div>
              </div>
              <span className="text-[11px] font-bold mt-1 text-white">WhatsApp</span>
            </div>

            {/* Instagram Tile */}
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] shadow-xl relative overflow-hidden flex items-center justify-between p-1.5 border border-white/25">
                {/* 3D App Logo Left */}
                <div className="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center shadow-inner z-10">
                  <Camera className="w-5 h-5 text-white" />
                </div>
                {/* User's Photo Right */}
                <div className="w-11 h-16 absolute -bottom-1 -right-1 overflow-hidden z-20">
                  <img
                    src={selectedPhoto}
                    alt="User"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top rounded-bl-xl drop-shadow-md"
                  />
                </div>
              </div>
              <span className="text-[11px] font-bold mt-1 text-white">Instagram</span>
            </div>

            {/* Circular Avatar Widget Preview */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full p-1 bg-white/40 shadow-xl overflow-hidden border-2 border-white">
                <img
                  src={selectedPhoto}
                  alt="User"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="text-[11px] font-bold mt-1 text-emerald-200">Jazmin Card</span>
            </div>
          </div>
        </div>

        {/* Upload Button Section */}
        <div className="space-y-3 mb-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <button
            onClick={() => {
              playPlushPop(soundEffects);
              fileInputRef.current?.click();
            }}
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-emerald-950 font-black text-sm flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-transform"
          >
            <Upload className="w-5 h-5 stroke-[2.5]" />
            <span>Select Picture from Your Phone Gallery</span>
          </button>
        </div>

        {/* Preset Reference Avatars */}
        <div className="space-y-2 mb-4">
          <h4 className="text-xs font-bold text-white/80 uppercase tracking-wider">
            Or Choose from Preset Characters:
          </h4>
          <div className="grid grid-cols-5 gap-2">
            {PRESET_PHOTOS.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  playPlushPop(soundEffects);
                  setSelectedPhoto(p.url);
                }}
                className={`flex flex-col items-center p-1 rounded-2xl cursor-pointer border-2 transition-all ${
                  selectedPhoto === p.url
                    ? 'border-amber-300 bg-white/20 scale-105 shadow-md'
                    : 'border-transparent bg-white/5 hover:bg-white/10'
                }`}
              >
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/40">
                  <img
                    src={p.url}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[9px] font-bold text-white/80 mt-1 truncate max-w-[50px] text-center">
                  {p.name.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Apply / Reset Actions */}
        <div className="flex gap-2 pt-2 border-t border-white/10">
          {userCustomPhoto && (
            <button
              onClick={() => {
                onRemovePhoto();
                setSelectedPhoto(PRESET_PHOTOS[0].url);
                playPlushPop(soundEffects);
              }}
              className="py-3 px-4 rounded-2xl bg-white/15 hover:bg-white/25 text-rose-300 font-bold text-xs flex items-center justify-center gap-1 active:scale-95"
            >
              <Trash2 className="w-4 h-4" />
              <span>Reset</span>
            </button>
          )}

          <button
            onClick={handleApply}
            className="flex-1 py-3 px-4 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-950 font-black text-sm shadow-xl active:scale-95 flex items-center justify-center gap-1.5 transition-transform"
          >
            <Check className="w-5 h-5 stroke-[2.5]" />
            <span>Apply Photo to Apps & Launcher</span>
          </button>
        </div>
      </div>
    </div>
  );
};
