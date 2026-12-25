import React from 'react';
import { X, Home, CheckCircle, ShieldCheck, Undo2, Sparkles } from 'lucide-react';

interface DefaultLauncherGuideProps {
  onClose: () => void;
  isDefaultHome?: boolean;
}

export const DefaultLauncherGuide: React.FC<DefaultLauncherGuideProps> = ({
  onClose,
  isDefaultHome = false,
}) => {
  const handleOpenPicker = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const native = (window as any).PlushNative;
    if (native && typeof native.openDefaultLauncherSettings === 'function') {
      native.openDefaultLauncherSettings();
    } else {
      alert('Apne phone ki Settings → Apps → Default apps → Home app → PlushHome 3D select karein!');
    }
  };

  return (
    <div className="fixed inset-0 z-60 bg-gradient-to-b from-[#0F2A1D] to-[#1A3F2B] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-400 text-emerald-950 flex items-center justify-center shadow-lg">
            <Home className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-lg font-black leading-tight">Set as Default Launcher</h2>
            <p className="text-[11px] text-emerald-200">Purane theme ki jagah PlushHome 3D lagayein</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3.5 flex-1">
        {/* Status Banner */}
        <div
          className={`p-4 rounded-3xl border flex items-center gap-3 ${
            isDefaultHome
              ? 'bg-emerald-500/25 border-emerald-300/60'
              : 'bg-amber-400/20 border-amber-300/50'
          }`}
        >
          <CheckCircle
            className={`w-7 h-7 flex-shrink-0 ${
              isDefaultHome ? 'text-emerald-300' : 'text-amber-300'
            }`}
          />
          <div>
            <div className="text-sm font-black text-white">
              {isDefaultHome
                ? 'PlushHome 3D Abhi Active Hai! ✅'
                : 'Abhi Default Launcher Set Nahi Hai'}
            </div>
            <div className="text-[11px] text-white/85 mt-0.5">
              {isDefaultHome
                ? 'Home button dabane par yahi launcher khulega.'
                : 'Niche button dabao aur "PlushHome 3D" choose karo.'}
            </div>
          </div>
        </div>

        {/* Big 1-Tap Native Button */}
        <button
          onClick={handleOpenPicker}
          className="w-full py-4 px-5 rounded-3xl bg-gradient-to-r from-[#32E675] via-[#22C55E] to-[#10B981] text-[#052414] font-black text-base shadow-[0_10px_28px_rgba(34,197,94,0.45)] active:scale-95 transition-transform flex items-center justify-center gap-2 border-2 border-white/60"
        >
          <Sparkles className="w-5 h-5" />
          <span>1-Tap: Default Home App Set Karein</span>
        </button>

        {/* Manual Steps for Realme / Oppo / Vivo / Xiaomi / Samsung */}
        <div className="p-4 rounded-3xl bg-black/25 border border-white/15 space-y-2">
          <h3 className="font-black text-xs text-emerald-300 uppercase tracking-wider">
            Agar Popup Na Aaye (Manual Steps):
          </h3>
          <ol className="text-xs text-white/90 space-y-2 list-decimal list-inside leading-relaxed">
            <li>Phone ki <strong>Settings</strong> kholo.</li>
            <li><strong>Apps → Default apps</strong> (ya <em>App Management → Default app</em>) par jao.</li>
            <li><strong>Home app</strong> par tap karo.</li>
            <li><strong>PlushHome 3D</strong> select kar lo!</li>
          </ol>
          <p className="text-[10.5px] text-emerald-200/80 pt-1">
            Realme / Oppo / OnePlus: <em>Settings → Apps → Default apps → Home app</em><br />
            Samsung: <em>Settings → Apps → Choose default apps → Home app</em><br />
            Xiaomi / Redmi: <em>Settings → Home screen → Default launcher</em>
          </p>
        </div>

        {/* Safe switch back note */}
        <div className="p-3.5 rounded-3xl bg-black/20 border border-white/10 flex items-start gap-2.5">
          <Undo2 className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-white/80 leading-snug">
            Kabhi bhi purane launcher par wapas jaa sakte ho — usi Home app setting me apna old launcher choose kar lena. Koi data delete nahi hota.
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-emerald-900/40 border border-emerald-400/20 flex items-center justify-center gap-2 text-[11px] text-emerald-200 font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-300" />
          <span>Play-Protect Clean • Sirf INTERNET &amp; VIBRATE permission</span>
        </div>
      </div>

      <button
        onClick={onClose}
        className="w-full mt-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm active:scale-95"
      >
        Wapas Launcher Par Jayein
      </button>
    </div>
  );
};
