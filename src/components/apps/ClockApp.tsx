import React, { useState, useEffect } from 'react';
import { X, Clock, Bell, Timer, Play, Pause, RotateCcw, Plus, Flag, Globe } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface ClockAppProps {
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const ClockApp: React.FC<ClockAppProps> = ({ onClose, soundEffects, hapticFeedback }) => {
  const [activeTab, setActiveTab] = useState<'alarm' | 'clock' | 'stopwatch' | 'timer'>('stopwatch');

  // Stopwatch state
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  // Timer state
  const [timerSeconds, setTimerSeconds] = useState(180); // 3 mins default
  const [initialTimer, setInitialTimer] = useState(180);
  const [timerRunning, setTimerRunning] = useState(false);

  // Alarms
  const [alarms, setAlarms] = useState([
    { id: 1, time: '07:00 AM', label: 'Morning Wakeup', enabled: true },
    { id: 2, time: '08:30 AM', label: 'Work Focus', enabled: true },
    { id: 3, time: '10:30 PM', label: 'Sleepy Bear Time', enabled: false },
  ]);

  // Stopwatch effect
  useEffect(() => {
    let interval: number | null = null;
    if (stopwatchRunning) {
      interval = window.setInterval(() => {
        setStopwatchTime((t) => t + 10);
      }, 10);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [stopwatchRunning]);

  // Timer effect
  useEffect(() => {
    let interval: number | null = null;
    if (timerRunning && timerSeconds > 0) {
      interval = window.setInterval(() => {
        setTimerSeconds((t) => {
          if (t <= 1) {
            setTimerRunning(false);
            playPlushPop(soundEffects);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, timerSeconds, soundEffects]);

  const formatStopwatch = (ms: number) => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 1000) / 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${centis.toString().padStart(2, '0')}`;
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1E4330] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-6 h-6 text-amber-300" />
          <h2 className="text-xl font-black plush-text-3d">Plush Clock</h2>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="grid grid-cols-4 gap-2 my-4 bg-black/25 p-1.5 rounded-2xl border border-white/10">
        {[
          { id: 'stopwatch', label: 'Stopwatch', icon: <Timer className="w-4 h-4" /> },
          { id: 'timer', label: 'Timer', icon: <Clock className="w-4 h-4" /> },
          { id: 'alarm', label: 'Alarm', icon: <Bell className="w-4 h-4" /> },
          { id: 'clock', label: 'World', icon: <Globe className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              playPlushPop(soundEffects);
              setActiveTab(tab.id as typeof activeTab);
            }}
            className={`flex flex-col items-center py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-white text-emerald-900 shadow-md scale-[1.02]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            {tab.icon}
            <span className="mt-0.5">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 flex flex-col items-center justify-center overflow-y-auto">
        {activeTab === 'stopwatch' && (
          <div className="w-full flex flex-col items-center">
            <div className="w-64 h-64 rounded-full plush-card bg-[#285A41] border border-[#7FD4A7]/30 flex flex-col items-center justify-center shadow-xl mb-6">
              <span className="text-4xl font-black font-mono tracking-tight plush-text-3d text-white">
                {formatStopwatch(stopwatchTime)}
              </span>
              <span className="text-xs font-semibold text-emerald-200 mt-1 uppercase tracking-wider">
                Stopwatch
              </span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 mb-4">
              <button
                onClick={() => {
                  playPlushPop(soundEffects);
                  triggerHaptic(20, hapticFeedback);
                  if (stopwatchRunning) {
                    setLaps((prev) => [stopwatchTime, ...prev]);
                  } else {
                    setStopwatchTime(0);
                    setLaps([]);
                  }
                }}
                className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center text-white font-bold"
              >
                {stopwatchRunning ? <Flag className="w-6 h-6" /> : <RotateCcw className="w-6 h-6" />}
              </button>

              <button
                onClick={() => {
                  playPlushPop(soundEffects);
                  triggerHaptic(30, hapticFeedback);
                  setStopwatchRunning(!stopwatchRunning);
                }}
                className={`w-20 h-20 rounded-full flex items-center justify-center font-bold text-emerald-950 shadow-lg active:scale-95 transition-transform ${
                  stopwatchRunning ? 'bg-[#FF8A80]' : 'bg-[#69F0AE]'
                }`}
              >
                {stopwatchRunning ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current translate-x-0.5" />}
              </button>
            </div>

            {/* Lap list */}
            {laps.length > 0 && (
              <div className="w-full max-h-32 overflow-y-auto bg-black/20 rounded-2xl p-3 text-xs">
                {laps.map((lap, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-white/10 font-mono">
                    <span className="text-emerald-300">Lap #{laps.length - i}</span>
                    <span>{formatStopwatch(lap)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'timer' && (
          <div className="w-full flex flex-col items-center">
            <div className="w-64 h-64 rounded-full plush-card bg-[#285A41] border border-[#7FD4A7]/30 flex flex-col items-center justify-center shadow-xl mb-6 relative">
              <span className="text-5xl font-black font-mono tracking-tight plush-text-3d text-white">
                {formatTimer(timerSeconds)}
              </span>
              <span className="text-xs font-semibold text-emerald-200 mt-1 uppercase tracking-wider">
                {timerRunning ? 'Counting Down' : 'Ready'}
              </span>
            </div>

            {/* Preset pills */}
            <div className="flex gap-2 mb-6">
              {[60, 180, 300, 600].map((sec) => (
                <button
                  key={sec}
                  onClick={() => {
                    playPlushPop(soundEffects);
                    setTimerSeconds(sec);
                    setInitialTimer(sec);
                    setTimerRunning(false);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                    initialTimer === sec ? 'bg-amber-300 text-amber-950' : 'bg-white/20 text-white'
                  }`}
                >
                  {sec / 60}m
                </button>
              ))}
            </div>

            {/* Timer controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  playPlushPop(soundEffects);
                  setTimerSeconds(initialTimer);
                  setTimerRunning(false);
                }}
                className="w-14 h-14 rounded-full bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center text-white"
              >
                <RotateCcw className="w-6 h-6" />
              </button>

              <button
                onClick={() => {
                  playPlushPop(soundEffects);
                  triggerHaptic(30, hapticFeedback);
                  setTimerRunning(!timerRunning);
                }}
                className={`w-20 h-20 rounded-full flex items-center justify-center font-bold text-emerald-950 shadow-lg active:scale-95 transition-transform ${
                  timerRunning ? 'bg-[#FF8A80]' : 'bg-[#69F0AE]'
                }`}
              >
                {timerRunning ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current translate-x-0.5" />}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'alarm' && (
          <div className="w-full flex-1 flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-sm text-emerald-200">Set Alarms</h3>
              <button
                onClick={() => {
                  playPlushPop(soundEffects);
                  setAlarms([
                    ...alarms,
                    { id: Date.now(), time: '09:00 AM', label: 'New Alarm', enabled: true },
                  ]);
                }}
                className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-400 text-emerald-950 text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {alarms.map((alarm) => (
                <div
                  key={alarm.id}
                  className="plush-card p-3.5 flex items-center justify-between bg-[#285A41]/80 border border-white/10"
                >
                  <div>
                    <span className="text-2xl font-black plush-text-3d">{alarm.time}</span>
                    <p className="text-xs text-white/70">{alarm.label}</p>
                  </div>
                  <button
                    onClick={() => {
                      playPlushPop(soundEffects);
                      setAlarms(
                        alarms.map((a) => (a.id === alarm.id ? { ...a, enabled: !a.enabled } : a))
                      );
                    }}
                    className={`w-12 h-6 rounded-full p-0.5 transition-colors ${
                      alarm.enabled ? 'bg-emerald-400' : 'bg-white/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
                        alarm.enabled ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'clock' && (
          <div className="w-full flex-1 flex flex-col space-y-3">
            {[
              { city: 'London', tz: 'Europe/London', diff: '+0 hrs' },
              { city: 'New York', tz: 'America/New_York', diff: '-5 hrs' },
              { city: 'Tokyo', tz: 'Asia/Tokyo', diff: '+9 hrs' },
              { city: 'New Delhi', tz: 'Asia/Kolkata', diff: '+5:30 hrs' },
            ].map((c) => {
              const cityTime = new Date().toLocaleTimeString('en-US', {
                timeZone: c.tz,
                hour: '2-digit',
                minute: '2-digit',
              });
              return (
                <div
                  key={c.city}
                  className="plush-card p-4 flex items-center justify-between bg-[#285A41]/80 border border-white/10"
                >
                  <div>
                    <h4 className="font-bold text-base">{c.city}</h4>
                    <p className="text-xs text-white/70">{c.diff}</p>
                  </div>
                  <span className="text-2xl font-black font-mono">{cityTime}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
