import React, { useState, useRef, useEffect } from 'react';
import { X, Mic, Square, Play, Pause, Trash2, Radio } from 'lucide-react';
import { playPlushPop, triggerHaptic } from '../../utils/audio';

interface VoiceMemoAppProps {
  onClose: () => void;
  soundEffects: boolean;
  hapticFeedback: boolean;
}

interface RecordingItem {
  id: string;
  url: string;
  duration: number;
  date: string;
}

export const VoiceMemoApp: React.FC<VoiceMemoAppProps> = ({ onClose, soundEffects, hapticFeedback }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);
  const [recordings, setRecordings] = useState<RecordingItem[]>([]);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const startRecording = async () => {
    try {
      playPlushPop(soundEffects);
      triggerHaptic(50, hapticFeedback);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const newRec: RecordingItem = {
          id: Date.now().toString(),
          url: audioUrl,
          duration: recordTime,
          date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setRecordings((prev) => [newRec, ...prev]);
        setRecordTime(0);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordTime(0);

      timerRef.current = window.setInterval(() => {
        setRecordTime((t) => t + 1);
      }, 1000);
    } catch {
      alert('Microphone access required for voice memo.');
    }
  };

  const stopRecording = () => {
    playPlushPop(soundEffects);
    triggerHaptic(30, hapticFeedback);
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const playRecording = (rec: RecordingItem) => {
    if (playingId === rec.id) {
      audioPlayerRef.current?.pause();
      setPlayingId(null);
    } else {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.src = rec.url;
        audioPlayerRef.current.play();
        setPlayingId(rec.id);
        audioPlayerRef.current.onended = () => setPlayingId(null);
      }
    }
  };

  const deleteRecording = (id: string) => {
    playPlushPop(soundEffects);
    setRecordings(recordings.filter((r) => r.id !== id));
    if (playingId === id) setPlayingId(null);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatSec = (s: number) => {
    const mins = Math.floor(s / 60);
    const sec = s % 60;
    return `${mins}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#193B2B] text-[#FFF9EE] flex flex-col justify-between p-5 select-none font-['Fredoka',sans-serif]">
      <audio ref={audioPlayerRef} className="hidden" />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Mic className="w-6 h-6 text-rose-300" />
          <h2 className="text-xl font-black plush-text-3d">Plush Voice Memos</h2>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-95 flex items-center justify-center text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Waveform / Visualizer */}
      <div className="my-6 flex flex-col items-center justify-center">
        <div className="w-48 h-48 rounded-full plush-card bg-[#23583E] border border-emerald-400/30 flex flex-col items-center justify-center shadow-xl relative overflow-hidden">
          {isRecording && (
            <span className="absolute inset-0 rounded-full border-4 border-rose-400 animate-ping opacity-60 pointer-events-none" />
          )}
          <Radio
            className={`w-16 h-16 ${
              isRecording ? 'text-rose-400 animate-pulse' : 'text-emerald-300'
            }`}
          />
          <span className="text-3xl font-black font-mono mt-2 tracking-wider">
            {formatSec(recordTime)}
          </span>
          <span className="text-[11px] font-bold text-white/70 uppercase tracking-widest mt-0.5">
            {isRecording ? 'Recording Audio' : 'Microphone Ready'}
          </span>
        </div>

        {/* Record/Stop Button */}
        <div className="mt-8">
          {isRecording ? (
            <button
              onClick={stopRecording}
              className="w-20 h-20 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 flex items-center justify-center shadow-2xl border-4 border-white transition-transform"
            >
              <Square className="w-8 h-8 fill-white text-white" />
            </button>
          ) : (
            <button
              onClick={startRecording}
              className="w-20 h-20 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 flex items-center justify-center shadow-2xl border-4 border-white transition-transform"
            >
              <Mic className="w-9 h-9 text-white" />
            </button>
          )}
        </div>
      </div>

      {/* Recording List */}
      <div className="flex-1 overflow-y-auto max-h-48 space-y-2 bg-black/20 rounded-3xl p-3 border border-white/10">
        <h4 className="text-xs font-bold text-emerald-200 uppercase tracking-wider mb-1">
          Saved Voice Notes ({recordings.length})
        </h4>
        {recordings.length === 0 ? (
          <p className="text-xs text-white/50 text-center py-6">No voice memos recorded yet</p>
        ) : (
          recordings.map((rec, i) => (
            <div
              key={rec.id}
              className="flex items-center justify-between p-3 rounded-2xl bg-white/15 border border-white/10"
            >
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => playRecording(rec)}
                  className="w-9 h-9 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center font-bold active:scale-90"
                >
                  {playingId === rec.id ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current translate-x-0.5" />
                  )}
                </button>
                <div>
                  <p className="text-sm font-bold">Voice Note #{recordings.length - i}</p>
                  <span className="text-[10px] text-white/70">
                    {rec.date} • {formatSec(rec.duration)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => deleteRecording(rec.id)}
                className="p-1.5 rounded-full hover:bg-white/20 text-rose-300 active:scale-90"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
