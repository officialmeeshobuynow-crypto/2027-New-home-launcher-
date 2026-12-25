import React, { useState, useEffect } from 'react';
import { ThemeConfig } from '../../types';
import { Play, Pause, SkipBack, SkipForward, Disc3, Volume2 } from 'lucide-react';
import { startAmbientMusic, stopAmbientMusic, isMusicPlaying } from '../../utils/audio';

interface MusicWidgetProps {
  theme: ThemeConfig;
  onOpenMusicApp: () => void;
  onPressFeedback: () => void;
  soundEffects: boolean;
}

const PLAYLIST = [
  { id: 1, title: 'Mint Breeze Lofi', artist: 'Cozy Fluff Beats', duration: '2:40' },
  { id: 2, title: 'Cotton Cloud Slumber', artist: 'Plush Lounge', duration: '3:15' },
  { id: 3, title: 'Emerald Velvet Rain', artist: 'Sleepy Bear', duration: '2:50' },
  { id: 4, title: 'Marshmallow Morning', artist: 'Sweet Whiskers', duration: '2:25' },
];

export const MusicWidget: React.FC<MusicWidgetProps> = ({
  theme,
  onOpenMusicApp,
  onPressFeedback,
  soundEffects,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progressSec, setProgressSec] = useState(0);

  const currentTrack = PLAYLIST[currentIdx];

  useEffect(() => {
    setPlaying(isMusicPlaying());
  }, []);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPressFeedback();
    if (playing) {
      stopAmbientMusic();
      setPlaying(false);
    } else {
      startAmbientMusic(currentTrack.id, (sec) => {
        setProgressSec(sec % 160);
      });
      setPlaying(true);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPressFeedback();
    const nextIdx = (currentIdx + 1) % PLAYLIST.length;
    setCurrentIdx(nextIdx);
    setProgressSec(0);
    if (playing) {
      startAmbientMusic(PLAYLIST[nextIdx].id, (sec) => {
        setProgressSec(sec % 160);
      });
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPressFeedback();
    const prevIdx = (currentIdx - 1 + PLAYLIST.length) % PLAYLIST.length;
    setCurrentIdx(prevIdx);
    setProgressSec(0);
    if (playing) {
      startAmbientMusic(PLAYLIST[prevIdx].id, (sec) => {
        setProgressSec(sec % 160);
      });
    }
  };

  const progressPercent = Math.min(100, (progressSec / 160) * 100);

  return (
    <div
      onClick={() => {
        onPressFeedback();
        onOpenMusicApp();
      }}
      className={`plush-card p-3.5 flex items-center justify-between cursor-pointer border ${theme.cardBorder} ${theme.cardBg} select-none transition-transform hover:scale-[1.01] active:scale-[0.99]`}
    >
      {/* Vinyl / Cover */}
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br from-white/30 to-black/20 p-1 flex items-center justify-center shadow-md relative overflow-hidden flex-shrink-0 ${
            playing ? 'animate-spin-slow' : ''
          }`}
        >
          <Disc3 className="w-8 h-8 text-white drop-shadow" />
          {playing && (
            <span className="absolute w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/25 text-white">
              Music
            </span>
            {playing && <Volume2 className="w-3.5 h-3.5 text-white/90 animate-bounce" />}
          </div>
          <h4 className={`text-sm font-bold truncate mt-0.5 plush-text-3d ${theme.cardText}`}>
            {currentTrack.title}
          </h4>
          <p className="text-xs text-white/75 truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Media Controls */}
      <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
        <button
          onClick={handlePrev}
          title="Previous Track"
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 active:scale-90 flex items-center justify-center text-white transition-transform"
        >
          <SkipBack className="w-4 h-4 fill-white" />
        </button>

        <button
          onClick={togglePlay}
          title={playing ? 'Pause' : 'Play'}
          className="w-10 h-10 rounded-full bg-white text-emerald-800 hover:bg-white/95 active:scale-90 flex items-center justify-center shadow-md transition-transform"
        >
          {playing ? (
            <Pause className="w-4 h-4 fill-emerald-800" />
          ) : (
            <Play className="w-4 h-4 fill-emerald-800 translate-x-0.5" />
          )}
        </button>

        <button
          onClick={handleNext}
          title="Next Track"
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 active:scale-90 flex items-center justify-center text-white transition-transform"
        >
          <SkipForward className="w-4 h-4 fill-white" />
        </button>
      </div>
    </div>
  );
};
