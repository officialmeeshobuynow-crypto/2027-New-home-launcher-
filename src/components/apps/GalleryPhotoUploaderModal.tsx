import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Upload,
  Image as ImageIcon,
  Check,
  Sparkles,
  Trash2,
  Scissors,
  FlipHorizontal,
  ZoomIn,
  RotateCcw,
  Loader2,
} from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';
import { IMAGES } from '../../assets/images';
import { removePhotoBackground, compressImageForStorage } from '../../utils/bgRemove';
import { PerAppPhotoConfig, PhotoIconFrameStyle, REFERENCE_3D_APPS } from './PhotoAppsGrid';
import confetti from 'canvas-confetti';

interface GalleryPhotoUploaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  userCustomPhoto: string;
  targetAppId?: string | null;
  initialAppConfig?: PerAppPhotoConfig;
  frameStyle: PhotoIconFrameStyle;
  onSaveGlobalPhoto: (photoDataUrl: string, newFrameStyle?: PhotoIconFrameStyle) => void;
  onSavePerAppPhoto: (appId: string, config: PerAppPhotoConfig | null) => void;
  onRemovePhoto: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

const PRESET_PHOTOS = [
  { id: 'ref-cutout', name: 'Cutout Guy', url: IMAGES.userPhotoCutout },
  { id: 'ref-man', name: 'Full Photo', url: IMAGES.userPhotoPose },
  { id: 'plush-girl', name: 'Hoodie Girl', url: IMAGES.plushGirlHoodie },
  { id: 'ref-jazmin', name: 'Jazmin', url: IMAGES.jazminAvatarPic },
  { id: 'bear', name: 'Moss Bear', url: IMAGES.plushAvatarBear },
  { id: 'bunny', name: 'Bunny', url: IMAGES.plushPetBunny },
];

export const GalleryPhotoUploaderModal: React.FC<GalleryPhotoUploaderModalProps> = ({
  isOpen,
  onClose,
  userCustomPhoto,
  targetAppId,
  initialAppConfig,
  frameStyle,
  onSaveGlobalPhoto,
  onSavePerAppPhoto,
  onRemovePhoto,
  soundEffects,
  hapticFeedback,
}) => {
  const [originalPhoto, setOriginalPhoto] = useState<string>(
    initialAppConfig?.photoUrl || userCustomPhoto || IMAGES.userPhotoCutout
  );
  const [selectedPhoto, setSelectedPhoto] = useState<string>(
    initialAppConfig?.photoUrl || userCustomPhoto || IMAGES.userPhotoCutout
  );
  const [previewFrameStyle, setPreviewFrameStyle] = useState<PhotoIconFrameStyle>(
    initialAppConfig?.frameStyle || frameStyle
  );
  const [scale, setScale] = useState<number>(initialAppConfig?.scale ?? 1.08);
  const [offsetX, setOffsetX] = useState<number>(initialAppConfig?.offsetX ?? 0);
  const [offsetY, setOffsetY] = useState<number>(initialAppConfig?.offsetY ?? 0);
  const [flipX, setFlipX] = useState<boolean>(initialAppConfig?.flipX ?? false);
  const [cutoutTol, setCutoutTol] = useState<number>(30);
  const [isCutting, setIsCutting] = useState<boolean>(false);
  const [cutoutApplied, setCutoutApplied] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      const startPhoto = initialAppConfig?.photoUrl || userCustomPhoto || IMAGES.userPhotoCutout;
      setOriginalPhoto(startPhoto);
      setSelectedPhoto(startPhoto);
      setPreviewFrameStyle(initialAppConfig?.frameStyle || frameStyle);
      setScale(initialAppConfig?.scale ?? 1.08);
      setOffsetX(initialAppConfig?.offsetX ?? 0);
      setOffsetY(initialAppConfig?.offsetY ?? 0);
      setFlipX(initialAppConfig?.flipX ?? false);
      setCutoutApplied(false);
    }
  }, [isOpen, targetAppId, initialAppConfig, userCustomPhoto, frameStyle]);

  if (!isOpen) return null;

  const targetAppDef = targetAppId
    ? REFERENCE_3D_APPS.find((a) => a.id === targetAppId)
    : null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const compressed = await compressImageForStorage(reader.result, 480, 0.88);
        setOriginalPhoto(compressed);
        setSelectedPhoto(compressed);
        setCutoutApplied(false);
        playPlushPop(soundEffects);
        triggerHaptic(35, hapticFeedback);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAutoCutout = async () => {
    setIsCutting(true);
    playPlushPop(soundEffects);
    try {
      const cutoutPng = await removePhotoBackground(originalPhoto, cutoutTol, true);
      setSelectedPhoto(cutoutPng);
      setCutoutApplied(true);
      triggerHaptic(40, hapticFeedback);
    } catch {
      // Fallback safely to original
    } finally {
      setIsCutting(false);
    }
  };

  const handleRestoreOriginal = () => {
    playPlushPop(soundEffects);
    setSelectedPhoto(originalPhoto);
    setCutoutApplied(false);
  };

  const handleApply = () => {
    playPlushPop(soundEffects);
    triggerHaptic(45, hapticFeedback);
    if (targetAppId) {
      onSavePerAppPhoto(targetAppId, {
        photoUrl: selectedPhoto,
        scale,
        offsetX,
        offsetY,
        flipX,
        frameStyle: previewFrameStyle,
      });
    } else {
      onSaveGlobalPhoto(selectedPhoto, previewFrameStyle);
    }
    confetti({ particleCount: 38, spread: 65, origin: { y: 0.55 } });
    onClose();
  };

  const previewApps = targetAppDef
    ? [targetAppDef]
    : [
        REFERENCE_3D_APPS.find((a) => a.id === 'spotify')!,
        REFERENCE_3D_APPS.find((a) => a.id === 'instagram')!,
        REFERENCE_3D_APPS.find((a) => a.id === 'chrome')!,
      ];

  return (
    <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-md rounded-[34px] bg-gradient-to-b from-[#EFF7FF] to-[#DBEAFE] border-2 border-white text-slate-900 p-4 shadow-2xl flex flex-col max-h-[92vh] overflow-y-auto no-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-blue-200/70">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-base text-slate-900 leading-tight">
                {targetAppDef ? `${targetAppDef.name} Photo Icon` : '3D Photo Icon Studio'}
              </h3>
              <p className="text-[11px] font-semibold text-blue-700">
                {targetAppDef
                  ? `Sirf ${targetAppDef.name} ke liye alag photo lagayein`
                  : 'Apni gallery se photo chuno & cutout pop-out banao'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 flex items-center justify-center text-slate-700 shadow active:scale-90"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Live 3D Pop-Out Preview */}
        <div className="my-3 pt-3.5 pb-4 px-3 rounded-3xl bg-white/75 border border-white shadow-inner flex flex-col items-center">
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-8 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Live 3D Pop-Out Preview
          </span>
          <div className="flex items-center justify-center gap-4">
            {previewApps.map((app) => (
              <div key={app.id} className="flex flex-col items-center">
                <div
                  className="relative w-20 h-20 rounded-[22px] p-[5px]"
                  style={{
                    background: app.bezelGradient,
                    border: `1.5px solid ${app.bezelBorder}`,
                    boxShadow: `0 12px 20px -6px ${app.bezelShadow}, inset 0 2px 3px rgba(255,255,255,0.6)`,
                  }}
                >
                  <div
                    className="relative w-full h-full rounded-[17px] overflow-hidden"
                    style={{ background: app.innerBg }}
                  >
                    {previewFrameStyle === 'inside' && (
                      <img
                        src={selectedPhoto}
                        alt={app.name}
                        style={{
                          transform: `translate(${offsetX}%, ${offsetY}%) scale(${scale}) scaleX(${flipX ? -1 : 1})`,
                        }}
                        className="absolute inset-x-0 bottom-0 w-full h-[108%] object-contain object-bottom"
                      />
                    )}
                    {previewFrameStyle === 'circle' && (
                      <div className="absolute inset-1.5 rounded-full border-2 border-white overflow-hidden bg-white shadow">
                        <img
                          src={selectedPhoto}
                          alt={app.name}
                          style={{
                            transform: `translate(${offsetX}%, ${offsetY}%) scale(${Math.max(1, scale)}) scaleX(${flipX ? -1 : 1})`,
                          }}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}
                  </div>

                  {previewFrameStyle === 'popout' && (
                    <div
                      className="absolute left-[4px] right-[4px] bottom-[5px] h-[100px] flex items-end justify-center pointer-events-none overflow-hidden rounded-b-[16px]"
                      style={{ clipPath: 'inset(-34px -12px 0px -12px)' }}
                    >
                      <img
                        src={selectedPhoto}
                        alt={app.name}
                        style={{
                          transform: `translate(${offsetX}%, ${offsetY}%) scale(${scale}) scaleX(${flipX ? -1 : 1})`,
                          transformOrigin: 'bottom center',
                        }}
                        className="w-auto h-[95%] max-w-[115%] object-contain object-bottom drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
                      />
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-black text-slate-700 mt-1.5">{app.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upload Button */}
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
          className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:brightness-110 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
        >
          <Upload className="w-4.5 h-4.5 stroke-[2.5]" />
          <span>Phone Gallery se Photo Chuno</span>
        </button>

        {/* Smart Background Remover (Offline Cutout) */}
        <div className="mt-3 p-3 rounded-2xl bg-white/80 border border-blue-200/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-slate-800 flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-fuchsia-600" />
              Background Remove (Pop-Out Cutout)
            </span>
            {cutoutApplied && (
              <button
                onClick={handleRestoreOriginal}
                className="text-[10px] font-bold text-slate-500 hover:text-slate-800 flex items-center gap-0.5"
              >
                <RotateCcw className="w-3 h-3" /> Original
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={12}
              max={60}
              value={cutoutTol}
              onChange={(e) => setCutoutTol(Number(e.target.value))}
              className="flex-1 accent-fuchsia-600"
            />
            <span className="text-[10px] font-bold text-slate-600 w-7 text-right">{cutoutTol}</span>
            <button
              onClick={handleAutoCutout}
              disabled={isCutting}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white text-[11px] font-black shadow active:scale-95 flex items-center gap-1 disabled:opacity-60"
            >
              {isCutting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
              <span>{cutoutApplied ? 'Re-Cut' : 'Auto Cutout'}</span>
            </button>
          </div>
        </div>

        {/* Frame Style Selector */}
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[
            { id: 'popout' as const, label: '✨ Pop-Out' },
            { id: 'inside' as const, label: '🧊 Inside' },
            { id: 'circle' as const, label: '🫧 Circle' },
          ].map((s) => (
            <button
              key={s.id}
              onClick={() => {
                playPlushPop(soundEffects);
                setPreviewFrameStyle(s.id);
              }}
              className={`py-2 rounded-xl text-[11px] font-black border transition-all active:scale-95 ${
                previewFrameStyle === s.id
                  ? 'bg-blue-600 text-white border-blue-700 shadow'
                  : 'bg-white/80 text-slate-700 border-slate-200'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Position & Zoom Controls */}
        <div className="mt-3 p-3 rounded-2xl bg-white/70 border border-white space-y-2">
          <div className="flex items-center gap-2">
            <ZoomIn className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-[10px] font-bold text-slate-600 w-10">Zoom</span>
            <input
              type="range"
              min={0.75}
              max={1.7}
              step={0.02}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="flex-1 accent-blue-600"
            />
            <button
              onClick={() => {
                playPlushPop(soundEffects);
                setFlipX((f) => !f);
              }}
              className={`p-1.5 rounded-lg border text-xs ${
                flipX ? 'bg-blue-600 text-white border-blue-700' : 'bg-white text-slate-600 border-slate-200'
              }`}
              title="Flip photo"
            >
              <FlipHorizontal className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-600 w-14">Up/Down</span>
            <input
              type="range"
              min={-25}
              max={25}
              value={offsetY}
              onChange={(e) => setOffsetY(Number(e.target.value))}
              className="flex-1 accent-blue-600"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-600 w-14">Left/Right</span>
            <input
              type="range"
              min={-30}
              max={30}
              value={offsetX}
              onChange={(e) => setOffsetX(Number(e.target.value))}
              className="flex-1 accent-blue-600"
            />
          </div>
        </div>

        {/* Preset Avatars */}
        <div className="mt-3 space-y-1.5">
          <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-wider">
            Ya Preset Photo Chuno:
          </h4>
          <div className="grid grid-cols-6 gap-1.5">
            {PRESET_PHOTOS.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  playPlushPop(soundEffects);
                  setOriginalPhoto(p.url);
                  setSelectedPhoto(p.url);
                  setCutoutApplied(false);
                }}
                className={`flex flex-col items-center p-1 rounded-xl border-2 transition-all active:scale-95 ${
                  selectedPhoto === p.url
                    ? 'border-blue-500 bg-white shadow-md scale-105'
                    : 'border-transparent bg-white/50 hover:bg-white'
                }`}
              >
                <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                  <img src={p.url} alt={p.name} className="w-full h-full object-cover object-top" />
                </div>
                <span className="text-[8px] font-bold text-slate-700 mt-0.5 truncate max-w-[44px]">
                  {p.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-4 pt-3 border-t border-blue-200/70">
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              if (targetAppId) {
                onSavePerAppPhoto(targetAppId, null);
                onClose();
              } else {
                onRemovePhoto();
                setOriginalPhoto(IMAGES.userPhotoCutout);
                setSelectedPhoto(IMAGES.userPhotoCutout);
                setScale(1.08);
                setOffsetX(0);
                setOffsetY(0);
                setFlipX(false);
              }
            }}
            className="py-3 px-3.5 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-700 font-black text-xs flex items-center justify-center gap-1 active:scale-95"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset</span>
          </button>

          <button
            onClick={handleApply}
            className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:brightness-105 text-white font-black text-sm shadow-lg active:scale-95 flex items-center justify-center gap-1.5"
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>{targetAppDef ? `Apply to ${targetAppDef.name}` : 'Apply to All Apps'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
