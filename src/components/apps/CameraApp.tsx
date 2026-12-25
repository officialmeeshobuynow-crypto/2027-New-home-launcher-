import React, { useState, useRef, useEffect } from 'react';
import { IMAGES } from '../../assets/images';
import { Camera, RefreshCw, X, Image as ImageIcon, Sparkles, Zap, Check } from 'lucide-react';
import { playCameraClick, triggerHaptic } from '../../utils/audio';

interface CameraAppProps {
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const CameraApp: React.FC<CameraAppProps> = ({ onClose, soundEffects, hapticFeedback }) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [filter, setFilter] = useState<'none' | 'plush' | 'warm' | 'pastel'>('plush');
  const [flashOn, setFlashOn] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [flashEffect, setFlashEffect] = useState(false);
  const [permissionError, setPermissionError] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let currentStream: MediaStream | null = null;
    const startCamera = async () => {
      try {
        setPermissionError(false);
        const s = await navigator.mediaDevices.getUserMedia({
          video: { facingMode },
          audio: false,
        });
        currentStream = s;
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      } catch {
        setPermissionError(true);
      }
    };

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      startCamera();
    } else {
      setPermissionError(true);
    }

    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  const snapPhoto = () => {
    playCameraClick(soundEffects);
    triggerHaptic(50, hapticFeedback);

    setFlashEffect(true);
    setTimeout(() => setFlashEffect(false), 200);

    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if (facingMode === 'user') {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setPhotos((prev) => [dataUrl, ...prev.slice(0, 5)]);
      }
    } else {
      // Simulate photo
      const samplePhoto = IMAGES.plushAvatarBear;
      setPhotos((prev) => [samplePhoto, ...prev]);
    }
  };

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  const getFilterStyle = () => {
    switch (filter) {
      case 'plush':
        return 'contrast(105%) saturate(120%) brightness(105%)';
      case 'warm':
        return 'sepia(30%) saturate(140%) brightness(105%)';
      case 'pastel':
        return 'saturate(85%) brightness(115%) contrast(90%)';
      default:
        return 'none';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between select-none">
      {/* Flash overlay */}
      {flashEffect && <div className="absolute inset-0 bg-white z-40 transition-opacity" />}

      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 z-20 bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center active:scale-95"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <button
            onClick={() => setFilter('none')}
            className={`px-2 py-0.5 rounded-full ${filter === 'none' ? 'bg-white text-black' : 'text-white/80'}`}
          >
            Normal
          </button>
          <button
            onClick={() => setFilter('plush')}
            className={`px-2 py-0.5 rounded-full ${filter === 'plush' ? 'bg-emerald-400 text-black font-bold' : 'text-white/80'}`}
          >
            Plush 3D
          </button>
          <button
            onClick={() => setFilter('pastel')}
            className={`px-2 py-0.5 rounded-full ${filter === 'pastel' ? 'bg-pink-300 text-black font-bold' : 'text-white/80'}`}
          >
            Pastel
          </button>
        </div>

        <button
          onClick={() => setFlashOn(!flashOn)}
          className={`w-10 h-10 rounded-full flex items-center justify-center active:scale-95 ${
            flashOn ? 'bg-amber-300 text-black' : 'bg-white/20 text-white'
          }`}
        >
          <Zap className="w-5 h-5" />
        </button>
      </div>

      {/* Viewport */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-neutral-900">
        {!permissionError ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{ filter: getFilterStyle() }}
            className={`w-full h-full object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 rounded-3xl bg-emerald-700/50 flex items-center justify-center mb-4 plush-card border border-emerald-500/30">
              <Camera className="w-10 h-10 text-emerald-300 animate-pulse" />
            </div>
            <h3 className="text-lg font-bold">Plush Camera Ready</h3>
            <p className="text-xs text-white/70 max-w-xs mt-1">
              Webcam preview active. Tap the shutter button below to snap your photo!
            </p>
          </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Bottom Control Deck */}
      <div className="p-6 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-around z-20">
        {/* Gallery Preview */}
        <div className="w-12 h-12 rounded-2xl overflow-hidden bg-neutral-800 border-2 border-white/40 flex items-center justify-center shadow">
          {photos.length > 0 ? (
            <img src={photos[0]} alt="Snap" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-6 h-6 text-white/40" />
          )}
        </div>

        {/* Big Shutter Button */}
        <button
          onClick={snapPhoto}
          title="Take Photo"
          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1.5 active:scale-90 transition-transform shadow-xl"
        >
          <div className="w-full h-full rounded-full bg-white active:bg-emerald-300 transition-colors shadow-inner" />
        </button>

        {/* Flip Camera */}
        <button
          onClick={toggleCamera}
          title="Switch Camera"
          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center active:rotate-180 transition-transform"
        >
          <RefreshCw className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};
