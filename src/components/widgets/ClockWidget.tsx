import React, { useState, useEffect } from 'react';
import { ThemeConfig } from '../../types';
import { Clock as ClockIcon, Calendar, Bell } from 'lucide-react';

interface ClockWidgetProps {
  theme: ThemeConfig;
  language: 'en' | 'hi';
  onOpenClockApp: () => void;
  onPressFeedback: () => void;
}

export const ClockWidget: React.FC<ClockWidgetProps> = ({
  theme,
  language,
  onOpenClockApp,
  onPressFeedback,
}) => {
  const [timeStr, setTimeStr] = useState('');
  const [secStr, setSecStr] = useState('');
  const [ampm, setAmpm] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      const ampmVal = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;

      setTimeStr(`${hours}:${minutes}`);
      setSecStr(seconds);
      setAmpm(ampmVal);

      const options: Intl.DateTimeFormatOptions = {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      };
      setDateStr(now.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [language]);

  return (
    <div
      onClick={() => {
        onPressFeedback();
        onOpenClockApp();
      }}
      className={`plush-card h-full p-4 flex items-center justify-between cursor-pointer border ${theme.cardBorder} ${theme.cardBg} select-none transition-transform hover:scale-[1.01] active:scale-[0.99]`}
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-white/20 p-2 flex items-center justify-center shadow-inner">
          <ClockIcon className="w-7 h-7 text-white" />
        </div>
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className={`text-3xl font-black plush-text-3d ${theme.cardText} tracking-tight`}>
              {timeStr}
            </span>
            <span className="text-xs font-bold text-white/80">{secStr}s</span>
            <span className="text-xs font-bold px-1.5 py-0.5 rounded-md bg-white/20 text-white">
              {ampm}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-white/80">
            <Calendar className="w-3.5 h-3.5 text-amber-200" />
            <span>{dateStr}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/20 text-xs font-bold text-white shadow-inner">
        <Bell className="w-3.5 h-3.5 text-amber-300" />
        <span>07:30 AM</span>
      </div>
    </div>
  );
};
