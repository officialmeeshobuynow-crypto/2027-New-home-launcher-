import React, { useState, useEffect } from 'react';
import { Wifi, Battery, BatteryCharging, Signal } from 'lucide-react';
import { ThemeConfig } from '../types';

interface StatusBarProps {
  theme: ThemeConfig;
  darkText?: boolean;
  onOpenQuickToggles?: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({ theme, darkText = false, onOpenQuickToggles }) => {
  const [time, setTime] = useState('');
  const [batteryLevel, setBatteryLevel] = useState(88);
  const [isCharging, setIsCharging] = useState(false);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const nav = navigator as any;
    if (nav && typeof nav.getBattery === 'function') {
      nav.getBattery().then((b: { level: number; charging: boolean }) => {
        setBatteryLevel(Math.round(b.level * 100));
        setIsCharging(b.charging);
      }).catch(() => {});
    }
  }, []);

  return (
    <div
      onClick={onOpenQuickToggles}
      className="w-full h-8 px-5 flex items-center justify-between text-xs font-bold select-none cursor-pointer z-30 transition-colors"
      style={{
        color: darkText ? '#0F172A' : '#FFFFFF',
        textShadow: darkText ? '0 1px 0 rgba(255,255,255,0.65)' : '0 1px 2px rgba(0,0,0,0.35)',
      }}
    >
      {/* Time */}
      <span className="tracking-tight text-sm font-black">{time || '10:00'}</span>

      {/* Notch / Swipe-down pill indicator */}
      <div className={`w-12 h-1.5 rounded-full ${darkText ? 'bg-slate-900/20' : 'bg-white/35'} flex items-center justify-center`} />

      {/* System Icons */}
      <div className="flex items-center gap-2">
        <Signal className="w-3.5 h-3.5 stroke-[2.5]" />
        <Wifi className="w-3.5 h-3.5 stroke-[2.5]" />
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-bold">{batteryLevel}%</span>
          {isCharging ? (
            <BatteryCharging className="w-4 h-4 text-amber-300" />
          ) : (
            <Battery className="w-4 h-4 stroke-[2.5]" />
          )}
        </div>
      </div>
    </div>
  );
};
