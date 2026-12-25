import React, { useState, useEffect } from 'react';
import { X, Play, Pause, SkipBack, SkipForward, Disc3, Volume2, Heart, ListMusic } from 'lucide-react';
import { startAmbientMusic, stopAmbientMusic, isMusicPlaying, playPlushPop, triggerHaptic } from '../../utils/audio';

interface MusicAppProps {
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

const TRACKS = [
  { id: 1, title: 'Mint Breeze Lofi', artist: 'Cozy Fluff Beats', album: 'Plush World Vol. 1', duration: 160 },
  { id: 2, title: 'Cotton Cloud Slumber', artist: 'Plush Lounge', album: 'Marshmallow Dreams', duration: 195 },
  { id: 3, title: 'Emerald Velvet Rain', artist: 'Sleepy Bear', album: 'Furry Afternoon', duration: 170 },
  { id: 4, title: 'Marshmallow Morning', artist: 'Sweet Whiskers', album: 'Toy Kingdom', duration: 145 },
];

export const MusicApp: React.FC<MusicAppProps> = ({ onClose, soundEffects, hapticFeedback }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);
  const [liked, setLiked] = useState(true);

  const track = TRACKS[currentIdx];

  useEffect(() => {
    setIsPlaying(isMusicPlaying());
  }, []);

  const togglePlay = () => {
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    if (isPlaying) {
      stopAmbientMusic();
      setIsPlaying(false);
    } else {
      startAmbientMusic(track.id, (sec) => {
        setProgressSec(sec % track.duration);
      });
      setIsPlaying(true);
    }
  };

  const nextTrack = () => {
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    const n = (currentIdx + 1) % TRACKS.length;
    setCurrentIdx(n);
    setProgressSec(0);
    if (isPlaying) {
      startAmbientMusic(TRACKS[n].id, (sec) => {
        setProgressSec(sec % TRACKS[n].duration);
      });
    }
  };

  const prevTrack = () => {
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    const p = (currentIdx - 1 + TRACKS.length) % TRACKS.length;
    setCurrentIdx(p);
    setProgressSec(0);
    if (isPlaying) {
      startAmbientMusic(TRACKS[p].id, (sec) => {
        setProgressSec(sec % TRACKS[p].duration);
      });
    }
  };

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${mins}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#163826] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListMusic className="w-5 h-5 text-emerald-300" />
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-200">
            Now Playing
          </span>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Vinyl Art Display */}
      <div className="flex flex-col items-center justify-center my-4">
        <div
          className={`w-64 h-64 rounded-full p-3 bg-gradient-to-tr from-black/60 to-white/20 shadow-2xl relative flex items-center justify-center border-4 border-white/20 ${
            isPlaying ? 'animate-spin-slow' : ''
          }`}
        >
          {/* Vinyl grooves */}
          <div className="w-full h-full rounded-full border border-white/10 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full border border-white/10 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-white/10 flex items-center justify-center bg-emerald-700 shadow-inner">
                <Disc3 className="w-16 h-16 text-white/90 drop-shadow" />
              </div>
            </div>
          </div>
          {/* Center spindle */}
          <div className="absolute w-6 h-6 rounded-full bg-white shadow-md border-2 border-emerald-950" />
        </div>

        <div className="text-center mt-6 w-full max-w-xs">
          <div className="flex items-center justify-between">
            <div className="text-left">
              <h2 className="text-2xl font-black plush-text-3d truncate text-white">{track.title}</h2>
              <p className="text-sm font-semibold text-emerald-200 truncate">{track.artist}</p>
            </div>
            <button
              onClick={() => setLiked(!liked)}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-90"
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-rose-400 text-rose-400' : 'text-white/60'}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-sm mx-auto space-y-2">
        <div className="w-full bg-black/30 h-2.5 rounded-full overflow-hidden p-0.5 border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-amber-300 rounded-full transition-all duration-300"
            style={{ width: `${(progressSec / track.duration) * 100}%` }}
          />
        </div>
        <div className="flex justify-between text-xs font-mono text-emerald-200/80">
          <span>{formatTime(progressSec)}</span>
          <span>{formatTime(track.duration)}</span>
        </div>
      </div>

      {/* Main Controls Deck */}
      <div className="flex items-center justify-center gap-6 my-4">
        <button
          onClick={prevTrack}
          className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/30 active:scale-90 flex items-center justify-center text-white transition-transform"
        >
          <SkipBack className="w-6 h-6 fill-white" />
        </button>

        <button
          onClick={togglePlay}
          className="w-20 h-20 rounded-full bg-white text-emerald-900 hover:bg-emerald-50 active:scale-90 flex items-center justify-center shadow-xl transition-transform"
        >
          {isPlaying ? (
            <Pause className="w-9 h-9 fill-emerald-900" />
          ) : (
            <Play className="w-9 h-9 fill-emerald-900 translate-x-1" />
          )}
        </button>

        <button
          onClick={nextTrack}
          className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/30 active:scale-90 flex items-center justify-center text-white transition-transform"
        >
          <SkipForward className="w-6 h-6 fill-white" />
        </button>
      </div>

      {/* Bottom Track List Peek */}
      <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-black/20 border border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-emerald-300" />
          <span className="text-white/80">Plush Synthesizer (Active)</span>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 font-bold">
          Lo-Fi 44.1kHz
        </span>
      </div>
    </div>
  );
};
