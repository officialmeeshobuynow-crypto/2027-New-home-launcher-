import React, { useState } from 'react';
import { X, Delete, History } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface CalculatorAppProps {
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const CalculatorApp: React.FC<CalculatorAppProps> = ({
  onClose,
  soundEffects,
  hapticFeedback,
}) => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handlePress = (val: string) => {
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);

    if (val === 'C') {
      setDisplay('0');
      setEquation('');
      return;
    }

    if (val === 'DEL') {
      if (display.length <= 1) {
        setDisplay('0');
      } else {
        setDisplay(display.slice(0, -1));
      }
      return;
    }

    if (val === '=') {
      try {
        const sanitized = (equation + display).replace(/×/g, '*').replace(/÷/g, '/');
        // safe evaluation
        // eslint-disable-next-line no-new-func
        const result = Function(`'use strict'; return (${sanitized})`)();
        const formatted = String(Number(result.toFixed(6)));
        const item = `${equation + display} = ${formatted}`;
        setHistory((prev) => [item, ...prev.slice(0, 9)]);
        setDisplay(formatted);
        setEquation('');
      } catch {
        setDisplay('Error');
        setEquation('');
      }
      return;
    }

    if (['+', '-', '×', '÷', '%'].includes(val)) {
      setEquation(`${display} ${val} `);
      setDisplay('0');
      return;
    }

    if (val === '.') {
      if (!display.includes('.')) {
        setDisplay(display + '.');
      }
      return;
    }

    // Number
    if (display === '0') {
      setDisplay(val);
    } else {
      setDisplay(display + val);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2D5E44] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif]">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black plush-text-3d">Plush Calc</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 text-white font-bold">
            3D Toy
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white shadow-inner"
          >
            <History className="w-5 h-5" />
          </button>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white shadow-inner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* History Drawer */}
      {showHistory && (
        <div className="my-2 p-3 rounded-2xl bg-black/30 backdrop-blur-md max-h-36 overflow-y-auto border border-white/10 text-xs">
          <p className="font-bold text-emerald-200 mb-1">Recent Calculations:</p>
          {history.length === 0 ? (
            <p className="text-white/50">No recent history</p>
          ) : (
            history.map((h, i) => (
              <p key={i} className="py-0.5 border-b border-white/10 font-mono">
                {h}
              </p>
            ))
          )}
        </div>
      )}

      {/* Screen Display */}
      <div className="plush-card p-6 my-4 flex flex-col items-end justify-end min-h-[140px] bg-[#1F4632]/80 border border-[#7FD4A7]/30 shadow-inner">
        <span className="text-sm font-semibold text-emerald-200/80 mb-1 h-5">
          {equation}
        </span>
        <span className="text-5xl font-black tracking-tight plush-text-3d text-white break-all">
          {display}
        </span>
      </div>

      {/* Keyboard Grid */}
      <div className="grid grid-cols-4 gap-3.5 flex-1">
        {[
          { label: 'C', type: 'func' },
          { label: 'DEL', type: 'func', icon: <Delete className="w-5 h-5" /> },
          { label: '%', type: 'op' },
          { label: '÷', type: 'op' },
          { label: '7', type: 'num' },
          { label: '8', type: 'num' },
          { label: '9', type: 'num' },
          { label: '×', type: 'op' },
          { label: '4', type: 'num' },
          { label: '5', type: 'num' },
          { label: '6', type: 'num' },
          { label: '-', type: 'op' },
          { label: '1', type: 'num' },
          { label: '2', type: 'num' },
          { label: '3', type: 'num' },
          { label: '+', type: 'op' },
          { label: '0', type: 'num', span: 2 },
          { label: '.', type: 'num' },
          { label: '=', type: 'equal' },
        ].map((btn, idx) => {
          let btnClass = 'bg-[#408360] text-white';
          if (btn.type === 'func') btnClass = 'bg-[#FF8A80] text-[#4A1010] font-black';
          if (btn.type === 'op') btnClass = 'bg-[#FFD54F] text-[#4E342E] font-black text-xl';
          if (btn.type === 'equal') btnClass = 'bg-[#69F0AE] text-[#1B5E20] font-black text-2xl';

          return (
            <button
              key={idx}
              onClick={() => handlePress(btn.label)}
              style={btn.span ? { gridColumn: `span ${btn.span}` } : undefined}
              className={`plush-btn flex items-center justify-center font-bold text-2xl active:scale-95 transition-all shadow-md ${btnClass}`}
            >
              {btn.icon || btn.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
