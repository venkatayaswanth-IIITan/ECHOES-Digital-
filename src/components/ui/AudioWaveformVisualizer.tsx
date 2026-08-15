import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, RotateCcw } from 'lucide-react';

interface AudioWaveformVisualizerProps {
  duration?: string;
  autoPlay?: boolean;
  voiceName?: string;
  isSimulatedAi?: boolean;
  onEnded?: () => void;
  className?: string;
}

export const AudioWaveformVisualizer: React.FC<AudioWaveformVisualizerProps> = ({
  duration = '0:42',
  voiceName = 'Simulated Voice',
  isSimulatedAi = true,
  className = '',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Generate randomized realistic waveform bar heights
  const bars = [
    25, 45, 70, 85, 40, 60, 95, 80, 55, 30, 45, 90, 75, 60, 85, 100, 70, 45, 30, 65,
    80, 90, 75, 50, 60, 85, 95, 70, 40, 55, 70, 85, 60, 45, 30, 50, 75, 90, 65, 40,
    50, 70, 85, 95, 60, 45, 30, 20
  ];

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1.2;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className={`p-4 rounded-2xl bg-stone-900 text-stone-100 border border-stone-800 shadow-luxury ${className}`}>
      <div className="flex items-center justify-between mb-3 text-xs">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-amber-400 animate-ping' : 'bg-stone-500'}`} />
          <span className="font-serif italic text-gold-300">{voiceName}</span>
          {isSimulatedAi && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-400 border border-stone-700">
              AI Voice Simulation
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-stone-400 font-mono">
          <Volume2 className="w-3.5 h-3.5" />
          <span>{duration}</span>
        </div>
      </div>

      {/* Waveform graphic */}
      <div className="flex items-center justify-between gap-1 h-16 py-2 px-1 cursor-pointer bg-stone-950/60 rounded-xl border border-stone-800/80">
        {bars.map((height, i) => {
          const barProgress = (i / bars.length) * 100;
          const isPassed = barProgress <= progress;
          
          return (
            <div
              key={i}
              className="flex-1 flex items-center justify-center h-full group"
              onClick={() => setProgress(barProgress)}
            >
              <div
                className={`w-full rounded-full transition-all duration-150 ${
                  isPassed
                    ? 'bg-gold-400 shadow-[0_0_8px_rgba(201,164,68,0.5)]'
                    : 'bg-stone-700 group-hover:bg-stone-500'
                }`}
                style={{
                  height: isPlaying ? `${Math.min(100, Math.max(15, height * (0.6 + Math.sin((i + progress) * 0.3) * 0.4)))}%` : `${height}%`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Controls bottom */}
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-800 text-xs text-stone-400">
        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-gold-500 hover:bg-gold-400 text-stone-950 font-medium transition-transform active:scale-95 shadow-md"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>
          <button
            onClick={handleRestart}
            className="p-1.5 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-stone-200 transition-colors"
            title="Restart"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-stone-300">
            {Math.floor((progress / 100) * 42)}s / {duration}
          </span>
        </div>

        <span className="text-[11px] text-stone-500 italic">
          Simulated neural acoustic model
        </span>
      </div>
    </div>
  );
};
