import React, { useState } from 'react';
import { ThemeConfig } from '../../types';
import { Wifi, Bluetooth, Zap, Plane, Volume2, VolumeX, RotateCw, Moon } from 'lucide-react';

interface QuickTogglesWidgetProps {
  theme: ThemeConfig;
  onPressFeedback: () => void;
  onFlashlightToggle?: (active: boolean) => void;
}

export const QuickTogglesWidget: React.FC<QuickTogglesWidgetProps> = ({
  theme,
  onPressFeedback,
  onFlashlightToggle,
}) => {
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(true);
  const [flash, setFlash] = useState(false);
  const [airplane, setAirplane] = useState(false);
  const [muted, setMuted] = useState(false);
  const [dnd, setDnd] = useState(false);

  const toggle = (
    val: boolean,
    setter: React.Dispatch<React.SetStateAction<boolean>>,
    extra?: (v: boolean) => void
  ) => {
    onPressFeedback();
    setter(!val);
    if (extra) extra(!val);
  };

  return (
    <div
      className={`plush-card h-full p-3 flex flex-col justify-between border ${theme.cardBorder} ${theme.cardBg} select-none`}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-[11px] font-bold text-white/90 uppercase tracking-wider">
          Quick Tools
        </span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {/* Wi-Fi */}
        <button
          onClick={() => toggle(wifi, setWifi)}
          title="Wi-Fi"
          className={`plush-btn flex flex-col items-center justify-center p-2 rounded-2xl transition-all ${
            wifi
              ? 'bg-white text-emerald-800 shadow-md scale-[1.02]'
              : 'bg-black/25 text-white/60 hover:bg-black/35'
          }`}
        >
          <Wifi className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1">Wi-Fi</span>
        </button>

        {/* Bluetooth */}
        <button
          onClick={() => toggle(bt, setBt)}
          title="Bluetooth"
          className={`plush-btn flex flex-col items-center justify-center p-2 rounded-2xl transition-all ${
            bt
              ? 'bg-white text-emerald-800 shadow-md scale-[1.02]'
              : 'bg-black/25 text-white/60 hover:bg-black/35'
          }`}
        >
          <Bluetooth className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1">BT</span>
        </button>

        {/* Flashlight */}
        <button
          onClick={() =>
            toggle(flash, setFlash, (v) => {
              if (onFlashlightToggle) onFlashlightToggle(v);
            })
          }
          title="Flashlight"
          className={`plush-btn flex flex-col items-center justify-center p-2 rounded-2xl transition-all ${
            flash
              ? 'bg-amber-300 text-amber-950 shadow-md scale-[1.02]'
              : 'bg-black/25 text-white/60 hover:bg-black/35'
          }`}
        >
          <Zap className={`w-4 h-4 ${flash ? 'fill-amber-950' : ''}`} />
          <span className="text-[9px] font-bold mt-1">Torch</span>
        </button>

        {/* Airplane */}
        <button
          onClick={() => toggle(airplane, setAirplane)}
          title="Airplane Mode"
          className={`plush-btn flex flex-col items-center justify-center p-2 rounded-2xl transition-all ${
            airplane
              ? 'bg-orange-300 text-orange-950 shadow-md scale-[1.02]'
              : 'bg-black/25 text-white/60 hover:bg-black/35'
          }`}
        >
          <Plane className="w-4 h-4" />
          <span className="text-[9px] font-bold mt-1">Flight</span>
        </button>

        {/* Sound/Mute */}
        <button
          onClick={() => toggle(muted, setMuted)}
          title="Sound"
          className={`plush-btn flex flex-col items-center justify-center p-2 rounded-2xl transition-all ${
            !muted
              ? 'bg-white text-emerald-800 shadow-md scale-[1.02]'
              : 'bg-black/25 text-white/60 hover:bg-black/35'
          }`}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span className="text-[9px] font-bold mt-1">{muted ? 'Mute' : 'Ring'}</span>
        </button>

        {/* Do Not Disturb */}
        <button
          onClick={() => toggle(dnd, setDnd)}
          title="Do Not Disturb"
          className={`plush-btn flex flex-col items-center justify-center p-2 rounded-2xl transition-all ${
            dnd
              ? 'bg-indigo-300 text-indigo-950 shadow-md scale-[1.02]'
              : 'bg-black/25 text-white/60 hover:bg-black/35'
          }`}
        >
          <Moon className={`w-4 h-4 ${dnd ? 'fill-indigo-950' : ''}`} />
          <span className="text-[9px] font-bold mt-1">DND</span>
        </button>
      </div>
    </div>
  );
};
