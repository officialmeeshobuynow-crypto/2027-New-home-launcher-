import React, { useState } from 'react';
import { X, Phone, Delete, UserPlus, PhoneCall, Sparkles } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface PhoneDialerModalProps {
  isOpen: boolean;
  onClose: () => void;
  userPhoto: string;
  userName: string;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

export const PhoneDialerModal: React.FC<PhoneDialerModalProps> = ({
  isOpen,
  onClose,
  userPhoto,
  userName,
  soundEffects,
  hapticFeedback,
}) => {
  const [number, setNumber] = useState('');
  const [callingState, setCallingState] = useState(false);

  if (!isOpen) return null;

  const handleDigit = (digit: string) => {
    playPlushPop(soundEffects);
    triggerHaptic(15, hapticFeedback);
    if (number.length < 15) {
      setNumber((prev) => prev + digit);
    }
  };

  const handleDelete = () => {
    playPlushPop(soundEffects);
    triggerHaptic(20, hapticFeedback);
    setNumber((prev) => prev.slice(0, -1));
  };

  const handleCall = () => {
    if (!number) return;
    playPlushPop(soundEffects);
    triggerHaptic(40, hapticFeedback);
    setCallingState(true);
    setTimeout(() => {
      window.open(`tel:${number}`, '_self');
      setTimeout(() => setCallingState(false), 2000);
    }, 1200);
  };

  const digits = [
    { num: '1', sub: ' ' },
    { num: '2', sub: 'ABC' },
    { num: '3', sub: 'DEF' },
    { num: '4', sub: 'GHI' },
    { num: '5', sub: 'JKL' },
    { num: '6', sub: 'MNO' },
    { num: '7', sub: 'PQRS' },
    { num: '8', sub: 'TUV' },
    { num: '9', sub: 'WXYZ' },
    { num: '*', sub: ' ' },
    { num: '0', sub: '+' },
    { num: '#', sub: ' ' },
  ];

  return (
    <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-sm plush-fur-card p-5 border-2 border-white/40 shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 plush-fur-socket flex items-center justify-center text-white">
              <Phone className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h3 className="font-black text-base plush-text-3d text-white uppercase tracking-wider">
                Phone Dialer
              </h3>
              <p className="text-[11px] text-white/90">Calls & Contacts</p>
            </div>
          </div>
          <button
            onClick={() => {
              playPlushPop(soundEffects);
              triggerHaptic(20, hapticFeedback);
              onClose();
            }}
            className="w-8 h-8 plush-fur-socket flex items-center justify-center text-white active:scale-90"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Display */}
        <div className="my-3 py-3 px-4 rounded-2xl bg-black/30 border border-white/20 flex flex-col items-center justify-center min-h-[70px]">
          <span className="text-2xl font-black text-white tracking-widest min-h-[32px]">
            {number || ' '}
          </span>
          {number && (
            <span className="text-[11px] text-emerald-300 font-bold mt-0.5">
              Ready to call...
            </span>
          )}
        </div>

        {callingState && (
          <div className="mb-2 p-2 rounded-xl bg-emerald-600/80 text-white text-center text-xs font-bold animate-pulse">
            Calling {number}...
          </div>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-2.5 my-1">
          {digits.map((d) => (
            <button
              key={d.num}
              onClick={() => handleDigit(d.num)}
              className="h-13 rounded-2xl plush-fur-socket flex flex-col items-center justify-center text-white active:scale-90 transition-transform shadow"
            >
              <span className="text-lg font-black leading-none">{d.num}</span>
              {d.sub.trim() && (
                <span className="text-[9px] font-bold text-white/70 leading-none mt-0.5">
                  {d.sub}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Action Row */}
        <div className="flex items-center justify-around mt-3 pt-2 border-t border-white/20">
          <div className="w-11" />
          {/* Call button */}
          <button
            onClick={handleCall}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-green-400 text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          >
            <PhoneCall className="w-7 h-7 fill-white" />
          </button>
          {/* Backspace button */}
          <button
            onClick={handleDelete}
            disabled={!number}
            className={`w-11 h-11 plush-fur-socket flex items-center justify-center text-white active:scale-85 transition-transform ${
              !number ? 'opacity-30 pointer-events-none' : ''
            }`}
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
