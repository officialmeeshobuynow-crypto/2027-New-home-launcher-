import React from 'react';
import { ThemeConfig } from '../../types';
import { Heart, Sparkles } from 'lucide-react';

interface QuoteWidgetProps {
  theme: ThemeConfig;
  language: 'en' | 'hi';
  onPressFeedback: () => void;
}

export const QuoteWidget: React.FC<QuoteWidgetProps> = ({
  theme,
  language,
  onPressFeedback,
}) => {
  return (
    <div
      onClick={onPressFeedback}
      className={`plush-card h-full p-3.5 flex flex-col justify-between border ${theme.cardBorder} ${theme.cardBg} select-none`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-white/80 uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-200" />
          {language === 'hi' ? 'दैनिक विचार' : 'Cozy Thought'}
        </span>
        <Heart className="w-3.5 h-3.5 text-rose-300 fill-rose-300" />
      </div>

      <p className={`text-xs font-semibold leading-relaxed my-1.5 plush-text-3d ${theme.cardText}`}>
        {language === 'hi'
          ? '“हर दिन एक नया खिलौना है, मुस्कुराएं और खेलें।”'
          : '“Soft thoughts, warm heart, and gentle footsteps today.”'}
      </p>

      <div className="flex items-center justify-between text-[10px] text-white/70">
        <span>— Plush Whisper</span>
        <span>☁️ ✨</span>
      </div>
    </div>
  );
};
