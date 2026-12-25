import React, { useState, useEffect } from 'react';
import { ThemeConfig } from '../../types';
import { BatteryCharging, Battery, Zap, ShieldCheck } from 'lucide-react';

interface BatteryWidgetProps {
  theme: ThemeConfig;
  language: 'en' | 'hi';
  onPressFeedback: () => void;
}

export const BatteryWidget: React.FC<BatteryWidgetProps> = ({
  theme,
  language,
  onPressFeedback,
}) => {
  const [level, setLevel] = useState<number>(85);
  const [charging, setCharging] = useState<boolean>(false);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const nav = navigator as any;
    if (nav && typeof nav.getBattery === 'function') {
      nav.getBattery().then((battery: { level: number; charging: boolean; addEventListener: (type: string, listener: () => void) => void }) => {
        setLevel(Math.round(battery.level * 100));
        setCharging(battery.charging);

        battery.addEventListener('levelchange', () => {
          setLevel(Math.round(battery.level * 100));
        });
        battery.addEventListener('chargingchange', () => {
          setCharging(battery.charging);
        });
      }).catch(() => {});
    }
  }, []);

  return (
    <div
      onClick={onPressFeedback}
      className={`plush-card h-full p-3.5 flex flex-col justify-between border ${theme.cardBorder} ${theme.cardBg} select-none`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-white/80 uppercase">
          {language === 'hi' ? 'बैटरी स्थिति' : 'Battery'}
        </span>
        {charging ? (
          <span className="flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-900/30 px-2 py-0.5 rounded-full border border-amber-300/30">
            <Zap className="w-3 h-3 fill-amber-300" />
            <span>Fast Charge</span>
          </span>
        ) : (
          <ShieldCheck className="w-4 h-4 text-emerald-300" />
        )}
      </div>

      <div className="flex items-center gap-3 my-1">
        <div className="p-2.5 rounded-2xl bg-white/20 shadow-inner">
          {charging ? (
            <BatteryCharging className="w-6 h-6 text-amber-300 animate-pulse" />
          ) : (
            <Battery className="w-6 h-6 text-white" />
          )}
        </div>
        <div>
          <span className={`text-2xl font-black plush-text-3d ${theme.cardText}`}>
            {level}%
          </span>
          <p className="text-[11px] text-white/75">
            {charging
              ? (language === 'hi' ? 'चार्ज हो रहा है' : 'Charging rapidly')
              : (language === 'hi' ? '14 घंटे शेष' : '~14 hrs remaining')}
          </p>
        </div>
      </div>

      <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            level > 20 ? 'bg-gradient-to-r from-emerald-400 to-teal-300' : 'bg-red-400'
          }`}
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
};
