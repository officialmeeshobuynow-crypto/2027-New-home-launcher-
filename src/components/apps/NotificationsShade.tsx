import React, { useState } from 'react';
import {
  X,
  Plane,
  Wifi,
  Bluetooth,
  Signal,
  BatteryCharging,
  Lock,
  Disc,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Headphones,
  Printer,
  Flashlight,
  Mic,
  QrCode,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Ear,
  Wallet,
  RotateCcw,
  BellOff,
  Timer,
  Calculator,
  Camera,
  Settings,
  Scissors,
  Radio,
  Globe,
  Link2,
  Check,
  MessageCircle,
  Heart,
  Sparkles,
  Bell,
} from 'lucide-react';
import { IMAGES } from '../../assets/images';
import { PlushBannerTheme, BannerAlert } from '../PlushNotificationBanner';
import {
  playPlushPop,
  triggerHaptic,
  startAmbientMusic,
  stopAmbientMusic,
} from '../../utils/audio';

interface NotificationsShadeProps {
  isOpen: boolean;
  onClose: () => void;
  bannerTheme: PlushBannerTheme;
  onChangeBannerTheme: (t: PlushBannerTheme) => void;
  notifications: BannerAlert[];
  onClearNotifications: () => void;
  onDismissNotification: (id: string) => void;
  onTriggerTestBanner: () => void;
  onLaunchTool?: (tool: 'camera' | 'calculator' | 'clock' | 'notes' | 'music' | 'settings' | 'voicememo') => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

const PlushCircleBtn: React.FC<{
  texture: string;
  active?: boolean;
  onClick?: () => void;
  size?: string;
  title?: string;
  children: React.ReactNode;
}> = ({ texture, active, onClick, size = 'w-14 h-14', title, children }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    className={`${size} relative rounded-full flex items-center justify-center overflow-hidden active:scale-90 transition-transform ${
      active ? 'ring-2 ring-white/90 scale-[1.03]' : ''
    }`}
    style={{
      backgroundImage: `url(${texture})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      boxShadow:
        '0 9px 18px -4px rgba(10,20,40,0.42), inset 0 4px 7px rgba(255,255,255,0.48), inset 0 -5px 9px rgba(0,0,0,0.28)',
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-b from-white/15 to-black/15 pointer-events-none" />
    <span className="relative z-10 flex items-center justify-center">{children}</span>
  </button>
);

export const NotificationsShade: React.FC<NotificationsShadeProps> = ({
  isOpen,
  onClose,
  bannerTheme,
  onChangeBannerTheme,
  notifications,
  onClearNotifications,
  onDismissNotification,
  onTriggerTestBanner,
  onLaunchTool,
  soundEffects,
  hapticFeedback,
}) => {
  const [wifiOn, setWifiOn] = useState(true);
  const [airplaneOn, setAirplaneOn] = useState(false);
  const [hotspotOn, setHotspotOn] = useState(false);
  const [btOn, setBtOn] = useState(true);
  const [dndOn, setDndOn] = useState(true);
  const [flashOn, setFlashOn] = useState(false);
  const [rotLockOn, setRotLockOn] = useState(false);
  const [silentOn, setSilentOn] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [brightness, setBrightness] = useState(72);
  const [volume, setVolume] = useState(64);
  const [trackProgress, setTrackProgress] = useState(42);

  if (!isOpen) return null;

  const isSky = bannerTheme === 'sky';

  const tap = (cb: () => void) => {
    playPlushPop(soundEffects);
    triggerHaptic(22, hapticFeedback);
    cb();
  };

  const togglePlay = () => {
    tap(() => {
      if (isPlaying) {
        stopAmbientMusic();
        setIsPlaying(false);
      } else {
        startAmbientMusic(1);
        setIsPlaying(true);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-60 flex justify-center bg-black/60 backdrop-blur-sm select-none font-['Fredoka',sans-serif]">
      <div
        className="relative w-full max-w-[430px] h-full overflow-y-auto no-scrollbar flex flex-col px-3.5 pt-3 pb-6"
        style={{
          backgroundColor: isSky ? '#9FD3F7' : '#0A1611',
          backgroundImage: isSky
            ? `url(${IMAGES.plushSkyDoodleBg})`
            : `radial-gradient(circle at 30% 15%, #1E2E26 0%, #0A110E 55%, #050807 100%)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Soft vignette for depth */}
        <div
          className={`pointer-events-none fixed inset-0 max-w-[430px] mx-auto ${
            isSky
              ? 'bg-gradient-to-b from-sky-200/10 via-transparent to-sky-400/20'
              : 'bg-gradient-to-b from-emerald-950/30 via-transparent to-black/50'
          }`}
        />

        {/* Top Header + Reference Theme Switcher */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1 p-1 rounded-full bg-black/30 backdrop-blur-md border border-white/30">
            <button
              onClick={() => tap(() => onChangeBannerTheme('sky'))}
              className={`px-3 py-1 rounded-full text-[11px] font-black transition-all ${
                isSky
                  ? 'bg-white text-[#1E3A6D] shadow'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              ☁️ Sky Plush
            </button>
            <button
              onClick={() => tap(() => onChangeBannerTheme('emerald'))}
              className={`px-3 py-1 rounded-full text-[11px] font-black transition-all ${
                !isSky
                  ? 'bg-[#2CF271] text-[#052414] shadow'
                  : 'text-white/95 hover:text-white'
              }`}
            >
              🍀 Emerald Fur
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() =>
                tap(() => {
                  onTriggerTestBanner();
                  onClose();
                })
              }
              className={`px-2.5 py-1.5 rounded-full text-[10px] font-black shadow active:scale-95 ${
                isSky
                  ? 'bg-white/90 text-[#1E3A6D] border border-white'
                  : 'bg-[#123826] text-[#5BF28D] border border-emerald-400/40'
              }`}
            >
              Preview Banner
            </button>
            <button
              onClick={() => tap(onClose)}
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow active:scale-90 ${
                isSky
                  ? 'bg-white/90 text-[#1E3A6D]'
                  : 'bg-black/45 text-white border border-white/20'
              }`}
            >
              <X className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* THEME A: CUTE SKY BLUE, CREAM & NAVY PLUSH (Reference Image 3) */}
        {/* ============================================================ */}
        {isSky ? (
          <div className="relative z-10 space-y-3.5">
            {/* Row 1: Navy 2x2 Connectivity Fur Card + 4 Circular Plush Toggles */}
            <div className="grid grid-cols-4 gap-2.5 items-center">
              {/* Deep Navy 2x2 Card */}
              <div
                className="col-span-2 p-2.5 rounded-[30px] grid grid-cols-2 gap-2.5 plush-puff-shadow border border-white/20"
                style={{
                  backgroundImage: `url(${IMAGES.plushNavyFur})`,
                  backgroundSize: 'cover',
                }}
              >
                <PlushCircleBtn
                  texture={IMAGES.plushNavyFur}
                  active={airplaneOn}
                  size="w-full aspect-square"
                  onClick={() => tap(() => setAirplaneOn((v) => !v))}
                >
                  <Plane className={`w-6 h-6 ${airplaneOn ? 'text-amber-300' : 'text-white'} drop-shadow`} />
                </PlushCircleBtn>
                <PlushCircleBtn
                  texture={IMAGES.plushNavyFur}
                  active={hotspotOn}
                  size="w-full aspect-square"
                  onClick={() => tap(() => setHotspotOn((v) => !v))}
                >
                  <Radio className={`w-6 h-6 ${hotspotOn ? 'text-emerald-300' : 'text-white'} drop-shadow`} />
                </PlushCircleBtn>
                <PlushCircleBtn
                  texture={wifiOn ? IMAGES.plushBlueFur : IMAGES.plushNavyFur}
                  active={wifiOn}
                  size="w-full aspect-square"
                  onClick={() => tap(() => setWifiOn((v) => !v))}
                >
                  <Wifi className={`w-6 h-6 ${wifiOn ? 'text-white' : 'text-white/55'} drop-shadow`} />
                </PlushCircleBtn>
                {/* Mini 2x2 cluster matching Reference Image 3 */}
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => tap(() => {})}
                    className="rounded-full bg-[#1C3861] flex items-center justify-center shadow-inner active:scale-90 border border-white/20"
                  >
                    <Signal className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                  </button>
                  <button
                    onClick={() => tap(() => setBtOn((v) => !v))}
                    className={`rounded-full flex items-center justify-center shadow-inner active:scale-90 border border-white/25 ${
                      btOn ? 'bg-emerald-500' : 'bg-[#1C3861]'
                    }`}
                  >
                    <Bluetooth className="w-3.5 h-3.5 text-white stroke-[2.8]" />
                  </button>
                  <button
                    onClick={() => tap(() => {})}
                    className="rounded-full bg-[#2B4E80] flex items-center justify-center shadow-inner active:scale-90 border border-white/20"
                  >
                    <Link2 className="w-3 h-3 text-sky-200" />
                  </button>
                  <button
                    onClick={() => tap(() => {})}
                    className="rounded-full bg-[#3A6FB8] flex items-center justify-center shadow-inner active:scale-90 border border-white/20"
                  >
                    <Globe className="w-3 h-3 text-white" />
                  </button>
                </div>
              </div>

              {/* Right 2x2 cute round buttons */}
              <div className="col-span-2 grid grid-cols-2 gap-2.5 justify-items-center">
                <PlushCircleBtn texture={IMAGES.plushCreamFur} size="w-16 h-16" onClick={() => tap(() => {})}>
                  <BatteryCharging className="w-7 h-7 text-emerald-500 stroke-[2.5]" />
                </PlushCircleBtn>
                <PlushCircleBtn
                  texture={IMAGES.plushCreamFur}
                  active={rotLockOn}
                  size="w-16 h-16"
                  onClick={() => tap(() => setRotLockOn((v) => !v))}
                >
                  <Lock className="w-7 h-7 text-rose-500 stroke-[2.5]" />
                </PlushCircleBtn>
                <PlushCircleBtn texture={IMAGES.plushBlueFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('music'))}>
                  <Sparkles className="w-7 h-7 text-white stroke-[2.5]" />
                </PlushCircleBtn>
                <PlushCircleBtn texture={IMAGES.plushCreamFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('voicememo'))}>
                  <Disc className="w-7 h-7 text-rose-500 stroke-[2.5]" />
                </PlushCircleBtn>
              </div>
            </div>

            {/* Row 2: Wide Fluffy Cream Music Banner ("TWS 24/7 WITH US" — Reference Image 3!) */}
            <div
              className="w-full rounded-[32px] p-4 flex items-center justify-between gap-3 plush-puff-shadow border-2 border-white/90 relative overflow-hidden"
              style={{
                backgroundImage: `url(${IMAGES.plushCreamFur})`,
                backgroundSize: 'cover',
              }}
            >
              <div className="flex flex-col">
                <span className="text-2xl font-black text-[#1E2E5C] tracking-tight leading-none plush-embroidered-text">
                  TWS
                </span>
                <span className="text-[11px] font-black text-[#263B70] tracking-wide mt-1">
                  24/7 WITH US
                </span>
              </div>

              <div className="flex-1 flex flex-col items-end gap-2">
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-sm font-black text-[#1E2E5C] leading-none">
                      {isPlaying ? 'Now Playing' : 'Plush Radio'}
                    </div>
                    <div className="text-[9.5px] font-bold text-[#37518F]">
                      24/7 WITH US
                    </div>
                  </div>
                  <Radio className="w-4 h-4 text-[#263B70]" />
                </div>

                {/* Stitched Playback Controls */}
                <div className="flex items-center gap-4 text-[#1E2E5C]">
                  <button onClick={() => tap(() => setTrackProgress(12))} className="active:scale-85">
                    <SkipBack className="w-5 h-5 fill-[#1E2E5C]" />
                  </button>
                  <button onClick={togglePlay} className="active:scale-85">
                    {isPlaying ? (
                      <Pause className="w-7 h-7 fill-[#1E2E5C]" />
                    ) : (
                      <Play className="w-7 h-7 fill-[#1E2E5C]" />
                    )}
                  </button>
                  <button onClick={() => tap(() => setTrackProgress(82))} className="active:scale-85">
                    <SkipForward className="w-5 h-5 fill-[#1E2E5C]" />
                  </button>
                </div>

                {/* Stitched Yarn Slider */}
                <div className="w-full flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={trackProgress}
                    onChange={(e) => setTrackProgress(Number(e.target.value))}
                    className="w-full h-1.5 accent-[#1E2E5C] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Row 3: Headphone Pill + Utility Vertical Pills & Circles */}
            <div className="grid grid-cols-4 gap-3 items-stretch">
              {/* Left Half: Headphone Pill + Earbuds & Brightness */}
              <div className="col-span-2 flex flex-col gap-3">
                <div
                  className="h-14 rounded-full px-4 flex items-center justify-around plush-puff-shadow border border-white/25"
                  style={{
                    backgroundImage: `url(${IMAGES.plushNavyFur})`,
                    backgroundSize: 'cover',
                  }}
                >
                  <div className="w-9 h-9 rounded-full bg-indigo-400/35 flex items-center justify-center border border-indigo-200/40">
                    <Headphones className="w-5 h-5 text-indigo-100" />
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center border border-white/30">
                    <Headphones className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 flex-1">
                  {/* Volume Capsule */}
                  <div
                    className="relative rounded-[30px] p-2 flex flex-col items-center justify-end overflow-hidden plush-puff-shadow border border-white/80 min-h-[145px]"
                    style={{
                      backgroundImage: `url(${IMAGES.plushBlueFur})`,
                      backgroundSize: 'cover',
                    }}
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 rounded-t-[26px] transition-all"
                      style={{
                        height: `${volume}%`,
                        backgroundImage: `url(${IMAGES.plushCreamFur})`,
                        backgroundSize: 'cover',
                        boxShadow: 'inset 0 3px 6px rgba(255,255,255,0.8)',
                      }}
                    />
                    <Volume2 className="relative z-10 w-6 h-6 text-[#1E3A6D] mb-2" />
                    <input
                      type="range"
                      min={15}
                      max={100}
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-label="Volume"
                    />
                  </div>

                  {/* Brightness Capsule */}
                  <div
                    className="relative rounded-[30px] p-2 flex flex-col items-center justify-end overflow-hidden plush-puff-shadow border border-white/90 min-h-[145px]"
                    style={{
                      backgroundImage: `url(${IMAGES.plushCreamFur})`,
                      backgroundSize: 'cover',
                    }}
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 rounded-t-[26px] transition-all opacity-35 bg-amber-200"
                      style={{ height: `${brightness}%` }}
                    />
                    <Sun className="relative z-10 w-7 h-7 text-amber-400 fill-amber-400 drop-shadow mb-2" />
                    <input
                      type="range"
                      min={20}
                      max={100}
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-label="Brightness"
                    />
                  </div>
                </div>
              </div>

              {/* Column 3: Printer, Flashlight, Contrast */}
              <div className="flex flex-col items-center justify-between gap-2.5">
                <PlushCircleBtn texture={IMAGES.plushBlueFur} size="w-16 h-16" onClick={() => tap(() => {})}>
                  <Printer className="w-6 h-6 text-white drop-shadow" />
                </PlushCircleBtn>
                <PlushCircleBtn
                  texture={flashOn ? IMAGES.plushCreamFur : IMAGES.plushBlueFur}
                  active={flashOn}
                  size="w-16 h-16"
                  onClick={() => tap(() => setFlashOn((v) => !v))}
                >
                  <Flashlight className={`w-6 h-6 ${flashOn ? 'text-amber-500' : 'text-white'} drop-shadow`} />
                </PlushCircleBtn>
                <PlushCircleBtn texture={IMAGES.plushCreamFur} size="w-16 h-16" onClick={() => tap(() => setDndOn((v) => !v))}>
                  <Moon className="w-6 h-6 text-[#1E2E5C] fill-[#1E2E5C]/25" />
                </PlushCircleBtn>
              </div>

              {/* Column 4: Tall Sky-Blue Vertical Plush Pill (Mic / QR / Earbuds) */}
              <div
                className="rounded-full py-4 flex flex-col items-center justify-between plush-puff-shadow border border-white/80"
                style={{
                  backgroundImage: `url(${IMAGES.plushBlueFur})`,
                  backgroundSize: 'cover',
                }}
              >
                <button
                  onClick={() => tap(() => onLaunchTool?.('voicememo'))}
                  className="p-2 rounded-full active:scale-90 text-white drop-shadow"
                >
                  <Mic className="w-7 h-7 stroke-[2.2]" />
                </button>
                <button
                  onClick={() => tap(() => onLaunchTool?.('camera'))}
                  className="p-2 rounded-full active:scale-90 text-white drop-shadow"
                >
                  <QrCode className="w-7 h-7 stroke-[2.2]" />
                </button>
                <button
                  onClick={() => tap(() => onLaunchTool?.('music'))}
                  className="p-2 rounded-full active:scale-90 text-white drop-shadow"
                >
                  <Headphones className="w-7 h-7 stroke-[2.2]" />
                </button>
              </div>
            </div>

            {/* Row 4: 4 Circular Bottom Quick Controls */}
            <div className="flex items-center justify-around pt-1">
              <PlushCircleBtn texture={IMAGES.plushBlueFur} size="w-16 h-16" onClick={() => tap(() => setBrightness((b) => (b > 60 ? 40 : 90)))}>
                <Sun className="w-7 h-7 text-white drop-shadow" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushBlueFur} size="w-16 h-16" onClick={() => tap(() => setSilentOn((v) => !v))}>
                {silentOn ? (
                  <VolumeX className="w-7 h-7 text-white drop-shadow" />
                ) : (
                  <BellOff className="w-7 h-7 text-white drop-shadow" />
                )}
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushBlueFur} size="w-16 h-16" onClick={() => tap(() => {})}>
                <Ear className="w-7 h-7 text-white drop-shadow" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushBlueFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('settings'))}>
                <Wallet className="w-7 h-7 text-white drop-shadow" />
              </PlushCircleBtn>
            </div>
          </div>
        ) : (
          /* ================================================================ */
          /* THEME B: EMERALD FOREST & CREAM PLUSH (Reference Image 2)        */
          /* ================================================================ */
          <div className="relative z-10 space-y-3.5">
            {/* Row 1: Emerald 2x2 Connectivity + Media Card */}
            <div className="grid grid-cols-2 gap-3">
              {/* Connectivity Card */}
              <div
                className="p-3 rounded-[30px] grid grid-cols-2 gap-2.5 plush-puff-dark border border-emerald-400/20"
                style={{
                  backgroundImage: `url(${IMAGES.plushEmeraldFur})`,
                  backgroundSize: 'cover',
                }}
              >
                <PlushCircleBtn
                  texture={IMAGES.plushEmeraldFur}
                  active={airplaneOn}
                  size="w-full aspect-square"
                  onClick={() => tap(() => setAirplaneOn((v) => !v))}
                >
                  <Plane className="w-6 h-6 text-[#39FF6E] drop-shadow-[0_0_6px_rgba(57,255,110,0.65)]" />
                </PlushCircleBtn>
                <PlushCircleBtn
                  texture={IMAGES.plushCreamFur}
                  size="w-full aspect-square"
                  onClick={() => tap(() => setHotspotOn((v) => !v))}
                >
                  <Signal className="w-6 h-6 text-[#0C2618] stroke-[2.6]" />
                </PlushCircleBtn>
                <PlushCircleBtn
                  texture={IMAGES.plushCreamFur}
                  active={wifiOn}
                  size="w-full aspect-square"
                  onClick={() => tap(() => setWifiOn((v) => !v))}
                >
                  <Wifi className={`w-6 h-6 ${wifiOn ? 'text-[#0C2618]' : 'text-neutral-400'} stroke-[2.6]`} />
                </PlushCircleBtn>
                <PlushCircleBtn
                  texture={IMAGES.plushCreamFur}
                  active={btOn}
                  size="w-full aspect-square"
                  onClick={() => tap(() => setBtOn((v) => !v))}
                >
                  <Bluetooth className={`w-6 h-6 ${btOn ? 'text-[#0C2618]' : 'text-neutral-400'} stroke-[2.6]`} />
                </PlushCircleBtn>
              </div>

              {/* Emerald + Cream Wave Media Card */}
              <div
                className="p-3.5 rounded-[30px] flex flex-col justify-between plush-puff-dark border border-emerald-400/20 relative overflow-hidden"
                style={{
                  backgroundColor: '#0E2D1E',
                  backgroundImage: `url(${IMAGES.plushEmeraldFur})`,
                  backgroundSize: 'cover',
                }}
              >
                <div
                  className="absolute -right-8 -bottom-4 w-32 h-10 rounded-full opacity-90 pointer-events-none"
                  style={{
                    backgroundImage: `url(${IMAGES.plushCreamFur})`,
                    backgroundSize: 'cover',
                    transform: 'rotate(-14deg)',
                    boxShadow: 'inset 0 2px 5px rgba(255,255,255,0.65)',
                  }}
                />
                <div className="relative z-10">
                  <div className="text-[11px] font-black text-white drop-shadow">
                    {isPlaying ? 'Playing Vibes' : 'Plush Beats'}
                  </div>
                  <div className="text-[9.5px] font-bold text-emerald-100/90">
                    Ambient Audio
                  </div>
                  <div className="flex items-center gap-2.5 mt-2 text-white">
                    <button onClick={() => tap(() => {})}><SkipBack className="w-4 h-4 fill-white" /></button>
                    <button onClick={togglePlay}>
                      {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                    </button>
                    <button onClick={() => tap(() => {})}><SkipForward className="w-4 h-4 fill-white" /></button>
                  </div>
                </div>
                <div className="relative z-10 text-[10px] font-black text-[#39FF6E] tracking-widest uppercase drop-shadow-[0_0_8px_rgba(57,255,110,0.65)]">
                  ● PLUSH 3D
                </div>
              </div>
            </div>

            {/* Row 2: Left Toggles + DND Pill | Right Vertical Brightness & Volume */}
            <div className="grid grid-cols-4 gap-3 items-stretch">
              <div className="col-span-2 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-around">
                  <PlushCircleBtn
                    texture={IMAGES.plushCreamFur}
                    active={rotLockOn}
                    size="w-16 h-16"
                    onClick={() => tap(() => setRotLockOn((v) => !v))}
                  >
                    <RotateCcw className="w-7 h-7 text-[#13A647] stroke-[2.6]" />
                  </PlushCircleBtn>
                  <PlushCircleBtn
                    texture={IMAGES.plushCreamFur}
                    active={silentOn}
                    size="w-16 h-16"
                    onClick={() => tap(() => setSilentOn((v) => !v))}
                  >
                    <BellOff className="w-7 h-7 text-[#13A647] stroke-[2.6]" />
                  </PlushCircleBtn>
                </div>

                {/* Horizontal Do Not Disturb Plush Pill */}
                <button
                  onClick={() => tap(() => setDndOn((v) => !v))}
                  className="relative h-18 rounded-full px-3 flex items-center gap-3 plush-puff-dark border border-emerald-400/20 overflow-hidden active:scale-96 transition-transform"
                  style={{
                    backgroundColor: '#0E2D1E',
                    backgroundImage: `url(${IMAGES.plushEmeraldFur})`,
                    backgroundSize: 'cover',
                  }}
                >
                  <div
                    className="absolute right-0 -bottom-2 w-24 h-4 rounded-tl-full opacity-90 pointer-events-none"
                    style={{
                      backgroundImage: `url(${IMAGES.plushCreamFur})`,
                      backgroundSize: 'cover',
                    }}
                  />
                  <div
                    className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-md"
                    style={{
                      backgroundImage: `url(${IMAGES.plushCreamFur})`,
                      backgroundSize: 'cover',
                    }}
                  >
                    <Moon className="w-6 h-6 text-[#0C2618] fill-[#0C2618]" />
                  </div>
                  <div className="relative z-10 text-left leading-tight">
                    <div className="text-xs font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">Do Not</div>
                    <div className="text-xs font-black text-[#5BF28D] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                      Disturb {dndOn ? 'On' : 'Off'}
                    </div>
                  </div>
                </button>
              </div>

              {/* Split Vertical Brightness Slider */}
              <div
                className="relative rounded-[32px] flex flex-col items-center justify-end overflow-hidden plush-puff-dark border border-emerald-400/20 min-h-[152px]"
                style={{
                  backgroundColor: '#0E2D1E',
                  backgroundImage: `url(${IMAGES.plushEmeraldFur})`,
                  backgroundSize: 'cover',
                }}
              >
                <div
                  className="absolute bottom-0 left-0 right-0 transition-all"
                  style={{
                    height: `${brightness}%`,
                    backgroundImage: `url(${IMAGES.plushCreamFur})`,
                    backgroundSize: 'cover',
                  }}
                />
                <Sun className="relative z-10 w-7 h-7 text-[#0C2618] mb-3" />
                <input
                  type="range"
                  min={20}
                  max={100}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  aria-label="Brightness"
                />
              </div>

              {/* Emerald Volume Slider */}
              <div
                className="relative rounded-[32px] flex flex-col items-center justify-between py-4 overflow-hidden plush-puff-dark border border-emerald-400/20 min-h-[152px]"
                style={{
                  backgroundColor: '#0E2D1E',
                  backgroundImage: `url(${IMAGES.plushEmeraldFur})`,
                  backgroundSize: 'cover',
                }}
              >
                <span className="relative z-10 text-[10px] font-black text-white/95 tracking-wider -rotate-6 mt-2 drop-shadow">
                  AUDIO<br />{volume}%
                </span>
                <Volume2 className="relative z-10 w-7 h-7 text-white drop-shadow" />
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  aria-label="Volume"
                />
              </div>
            </div>

            {/* Row 3 & 4: Symmetrical 4x2 Circular Cream & Emerald Quick Tools Grid */}
            <div className="grid grid-cols-4 gap-3 justify-items-center pt-1">
              <PlushCircleBtn texture={IMAGES.plushCreamFur} active={flashOn} size="w-16 h-16" onClick={() => tap(() => setFlashOn((v) => !v))}>
                <Flashlight className="w-7 h-7 text-[#13A647] stroke-[2.5]" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushEmeraldFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('clock'))}>
                <Timer className="w-7 h-7 text-[#39FF6E] drop-shadow-[0_0_5px_rgba(57,255,110,0.6)]" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushEmeraldFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('calculator'))}>
                <Calculator className="w-7 h-7 text-[#39FF6E] drop-shadow-[0_0_5px_rgba(57,255,110,0.6)]" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushCreamFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('camera'))}>
                <Camera className="w-7 h-7 text-[#0C2618] stroke-[2.5]" />
              </PlushCircleBtn>

              <PlushCircleBtn texture={IMAGES.plushEmeraldFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('voicememo'))}>
                <Mic className="w-7 h-7 text-[#39FF6E] drop-shadow-[0_0_5px_rgba(57,255,110,0.6)]" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushCreamFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('music'))}>
                <Disc className="w-7 h-7 text-[#13A647] stroke-[2.5]" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushEmeraldFur} size="w-16 h-16" onClick={() => tap(() => {})}>
                <BatteryCharging className="w-7 h-7 text-[#39FF6E] drop-shadow-[0_0_5px_rgba(57,255,110,0.6)]" />
              </PlushCircleBtn>
              <PlushCircleBtn texture={IMAGES.plushEmeraldFur} size="w-16 h-16" onClick={() => tap(() => onLaunchTool?.('notes'))}>
                <Scissors className="w-6 h-6 text-[#39FF6E] drop-shadow-[0_0_5px_rgba(57,255,110,0.6)]" />
              </PlushCircleBtn>
            </div>

            {/* Full-Width Balanced Plush Settings Bar */}
            <button
              onClick={() => tap(() => onLaunchTool?.('settings'))}
              className="w-full h-13 rounded-full px-4 flex items-center justify-between plush-puff-dark border border-emerald-400/25 active:scale-97 transition-transform"
              style={{
                backgroundColor: '#0E2D1E',
                backgroundImage: `url(${IMAGES.plushEmeraldFur})`,
                backgroundSize: 'cover',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shadow"
                  style={{ backgroundImage: `url(${IMAGES.plushCreamFur})`, backgroundSize: 'cover' }}
                >
                  <Settings className="w-5 h-5 text-[#13A647] stroke-[2.6]" />
                </div>
                <span className="text-xs font-black text-white tracking-wide">
                  Launcher Settings &amp; 17 Plush Colors
                </span>
              </div>
              <span className="text-[10px] font-black text-[#39FF6E]">OPEN →</span>
            </button>
          </div>
        )}

        {/* ============================================================ */}
        {/* CUTE PLUSH NOTIFICATION BANNERS LIST (Matches Active Theme!) */}
        {/* ============================================================ */}
        <div className="relative z-10 mt-5 space-y-2.5 flex-1">
          <div className="flex items-center justify-between px-1">
            <span
              className={`text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${
                isSky ? 'text-[#1E3A6D]' : 'text-[#5BF28D]'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              Cute Notifications ({notifications.length})
            </span>
            {notifications.length > 0 && (
              <button
                onClick={() => tap(onClearNotifications)}
                className={`px-3 py-1 rounded-full text-[10px] font-black shadow active:scale-95 flex items-center gap-1 ${
                  isSky ? 'bg-white text-[#1E3A6D]' : 'bg-[#174830] text-[#5BF28D]'
                }`}
              >
                <Check className="w-3 h-3 stroke-[3]" /> Clear All
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div
              className={`rounded-[26px] p-4 text-center text-xs font-bold ${
                isSky
                  ? 'bg-white/65 text-[#2D4F85] border border-white'
                  : 'bg-[#123021]/70 text-emerald-100/80 border border-emerald-400/20'
              }`}
            >
              Sab clean hai! Koi new notification nahi ✨
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`relative rounded-[26px] p-3 flex items-center gap-3 overflow-hidden ${
                  isSky ? 'plush-puff-shadow border-2 border-white/85' : 'plush-puff-dark border border-emerald-400/25'
                }`}
                style={{
                  backgroundImage: `url(${isSky ? IMAGES.plushCreamFur : IMAGES.plushEmeraldFur})`,
                  backgroundSize: 'cover',
                }}
              >
                <div
                  className={`absolute inset-0 pointer-events-none ${
                    isSky ? 'bg-white/45' : 'bg-[#082417]/55'
                  }`}
                />
                <div
                  className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border border-white/80"
                  style={{
                    backgroundImage: `url(${isSky ? IMAGES.plushBlueFur : IMAGES.plushCreamFur})`,
                    backgroundSize: 'cover',
                  }}
                >
                  {n.kind === 'message' ? (
                    <MessageCircle className={`w-4.5 h-4.5 ${isSky ? 'text-[#1E3A6D]' : 'text-[#0C2618]'}`} />
                  ) : n.kind === 'reminder' ? (
                    <Heart className={`w-4.5 h-4.5 ${isSky ? 'text-rose-500 fill-rose-500' : 'text-[#13A647]'}`} />
                  ) : (
                    <Sparkles className={`w-4.5 h-4.5 ${isSky ? 'text-[#1E3A6D]' : 'text-[#13A647]'}`} />
                  )}
                </div>
                <div className="relative z-10 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className={`text-[9.5px] font-black uppercase ${isSky ? 'text-[#2D4F85]' : 'text-[#5BF28D]'}`}>
                      {n.app}
                    </span>
                    <span className={`text-[9px] font-bold ${isSky ? 'text-[#4C6899]' : 'text-emerald-100/75'}`}>
                      {n.time}
                    </span>
                  </div>
                  <div className={`text-xs font-black truncate ${isSky ? 'text-[#1B2E52]' : 'text-white'}`}>
                    {n.title}
                  </div>
                  <div className={`text-[10.5px] font-semibold leading-snug ${isSky ? 'text-[#314A75]' : 'text-emerald-50/90'}`}>
                    {n.message}
                  </div>
                </div>
                <button
                  onClick={() => tap(() => onDismissNotification(n.id))}
                  className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isSky ? 'bg-[#1E3A6D]/10 text-[#1E3A6D]' : 'bg-black/35 text-white'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
