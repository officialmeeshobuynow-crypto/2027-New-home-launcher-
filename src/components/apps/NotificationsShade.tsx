import React from 'react';
import { X, Bell, Check, Sparkles, MessageCircle, Heart, Calendar, Battery } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface NotificationsShadeProps {
  isOpen: boolean;
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

const NOTIFICATIONS = [
  {
    id: 'n1',
    app: 'Amiga / Friends',
    title: 'New message from Fluffy Club',
    message: 'Hey! Ready for cozy afternoon tea? 🍵',
    time: '5m ago',
    icon: MessageCircle,
    color: 'bg-emerald-500 text-white',
  },
  {
    id: 'n2',
    app: 'Merienda Reminder',
    title: 'Cupcake & Snack Time! 🧁',
    message: 'Don\'t forget your warm cinnamon tea and blueberry muffin.',
    time: '25m ago',
    icon: Heart,
    color: 'bg-amber-500 text-white',
  },
  {
    id: 'n3',
    app: 'Plush Companion',
    title: 'Puppy is asking for pets! 🐶',
    message: 'Your furry puppy is waiting for a belly rub.',
    time: '1h ago',
    icon: Sparkles,
    color: 'bg-lime-600 text-white',
  },
  {
    id: 'n4',
    app: 'System Battery',
    title: 'Optimal Charge Level (88%)',
    message: 'Battery condition is healthy and ready for your day.',
    time: '2h ago',
    icon: Battery,
    color: 'bg-teal-500 text-white',
  },
];

export const NotificationsShade: React.FC<NotificationsShadeProps> = ({
  isOpen,
  onClose,
  soundEffects,
  hapticFeedback,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 select-none font-['Fredoka',sans-serif]">
      <div className="w-full max-w-sm plush-fur-card p-5 border-2 border-white/40 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/20">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 plush-fur-socket flex items-center justify-center text-white">
              <Bell className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h3 className="font-black text-base plush-text-3d text-white">Notification Shade</h3>
              <p className="text-[11px] text-white/90">Recent alerts & reminders</p>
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

        {/* Notifications List */}
        <div className="my-3 space-y-2.5 overflow-y-auto no-scrollbar flex-1 pr-1">
          {NOTIFICATIONS.map((n) => {
            const Icon = n.icon;
            return (
              <div
                key={n.id}
                className="p-3 rounded-2xl bg-black/20 border border-white/20 flex items-start gap-3 shadow-md"
              >
                <div className={`p-2 rounded-xl ${n.color} flex-shrink-0 shadow`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-white/80 uppercase">{n.app}</span>
                    <span className="text-[10px] text-white/60">{n.time}</span>
                  </div>
                  <h4 className="text-xs font-black text-white truncate mt-0.5">{n.title}</h4>
                  <p className="text-[11px] text-white/85 leading-snug mt-0.5">{n.message}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clear All Button */}
        <button
          onClick={() => {
            playPlushPop(soundEffects);
            triggerHaptic(30, hapticFeedback);
            onClose();
          }}
          className="w-full py-2.5 rounded-full bg-white/90 hover:bg-white text-emerald-950 font-black text-xs shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-1.5"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          <span>Clear All Notifications</span>
        </button>
      </div>
    </div>
  );
};
