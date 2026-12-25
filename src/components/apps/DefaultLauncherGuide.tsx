import React from 'react';
import { X, Smartphone, CheckCircle, ArrowRight, ShieldCheck, Undo2 } from 'lucide-react';

interface DefaultLauncherGuideProps {
  onClose: () => void;
}

export const DefaultLauncherGuide: React.FC<DefaultLauncherGuideProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#163623] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Smartphone className="w-6 h-6 text-amber-300" />
          <h2 className="text-xl font-black plush-text-3d">Default Home App Guide</h2>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4 flex-1">
        <div className="plush-card p-4 bg-black/20 border border-white/15">
          <h3 className="font-bold text-sm text-emerald-200 mb-1 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            Step 1: Install PlushHome as PWA
          </h3>
          <p className="text-xs text-white/80 leading-relaxed">
            In Chrome on your Android phone, tap the three dots in the top-right corner, then tap
            <strong> "Add to Home screen"</strong> or <strong>"Install app"</strong>. This launches
            PlushHome in full-screen immersive mode without browser address bars!
          </p>
        </div>

        <div className="plush-card p-4 bg-black/20 border border-white/15">
          <h3 className="font-bold text-sm text-emerald-200 mb-1 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            Step 2: Set as Default Home in Android Settings
          </h3>
          <ol className="text-xs text-white/80 space-y-2 mt-2 list-decimal list-inside">
            <li>Open your phone's <strong>Settings</strong> app.</li>
            <li>Go to <strong>Apps</strong> &gt; <strong>Default apps</strong>.</li>
            <li>Tap <strong>Home app</strong> (or Default Home Screen).</li>
            <li>Select <strong>PlushHome</strong> from the list.</li>
          </ol>
        </div>

        <div className="plush-card p-4 bg-black/20 border border-white/15">
          <h3 className="font-bold text-sm text-emerald-200 mb-1 flex items-center gap-1.5">
            <Undo2 className="w-4 h-4 text-amber-300" />
            Switching Back to Your Original Launcher
          </h3>
          <p className="text-xs text-white/80 leading-relaxed">
            You can return to your factory launcher (One UI, Pixel Launcher, etc.) anytime by repeating Step 2 and choosing your original launcher. No apps or data are ever removed or altered.
          </p>
        </div>

        <div className="plush-card p-3 bg-emerald-900/40 border border-emerald-400/20 text-center">
          <ShieldCheck className="w-6 h-6 text-emerald-300 mx-auto mb-1" />
          <p className="text-xs text-emerald-200 font-semibold">
            Safe, sandboxed, and lightweight. Works smoothly on all modern Android devices.
          </p>
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full mt-4 py-3 rounded-2xl bg-emerald-400 text-emerald-950 font-bold text-sm shadow-xl active:scale-95"
      >
        Got It, Return to Launcher
      </button>
    </div>
  );
};
