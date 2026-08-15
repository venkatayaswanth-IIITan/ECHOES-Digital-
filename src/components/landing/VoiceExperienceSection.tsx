import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Mic, 
  Volume2, 
  Sparkles, 
  ShieldCheck, 
  RotateCcw,
  Headphones,
  Sliders
} from 'lucide-react';
import { AiDisclosureBadge } from '../ui/AiDisclosureBadge';

export const VoiceExperienceSection: React.FC = () => {
  const { personas } = useApp();
  const clara = personas[1]; // Clara Montgomery

  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedClip, setSelectedClip] = useState(0);

  const voiceClips = [
    {
      title: 'Sunday Morning Baking Reflection',
      duration: '0:42',
      transcript: '“The kitchen would be completely warm from the stove, and you children were trying to sneak chocolate chips before dinner. Those hours were pure grace.”',
      date: 'Recorded Nov 2002',
    },
    {
      title: 'Advice on Watercolor & Patience',
      duration: '0:35',
      transcript: '“Do not rush the wash on cold-pressed paper. Let the water find its own path across the grain. Life requires that same gentle patience.”',
      date: 'Recorded May 1994',
    },
    {
      title: 'Bedtime Lullaby Melody',
      duration: '0:28',
      transcript: '“Close your eyes now, little sparrow. Tomorrow brings new light and sweet lavender blooms.”',
      date: 'Recorded Dec 2011',
    },
  ];

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSimulateRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setIsPlaying(true);
      }, 2500);
    }
  };

  return (
    <section id="voice" className="py-28 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gold-900/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-400">
            Acoustic Memory Synthesis
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold mt-3 mb-5">
            Sometimes, hearing a voice brings a memory closer.
          </h2>
          <p className="text-stone-300 text-base sm:text-lg leading-relaxed">
            Listen to preserved cassette tapes, voice notes, and simulated acoustic readings synthesized from audio archives.
          </p>
        </div>

        {/* Voice Studio Mockup Card */}
        <div className="max-w-4xl mx-auto bg-stone-950/80 rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-luxury backdrop-blur-xl">
          
          {/* Top mandatory disclosure */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-6 mb-8 border-b border-stone-800 text-xs">
            <div className="flex items-center gap-2 text-stone-400">
              <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
              <span>AI-generated voice experiences are simulations based on preserved audio files.</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-stone-900 text-gold-300 border border-stone-800 text-[11px] font-mono">
              Neural Acoustic Model • Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Large Portrait & Ripple Audio Ring */}
            <div className="md:col-span-5 flex flex-col items-center text-center">
              <div className="relative">
                {/* Audio pulse ripples */}
                {isPlaying && (
                  <>
                    <div className="absolute -inset-3 rounded-full bg-gold-500/30 animate-ping opacity-60 pointer-events-none" />
                    <div className="absolute -inset-6 rounded-full bg-gold-400/20 animate-pulse pointer-events-none" />
                  </>
                )}

                <div className="relative w-44 h-44 rounded-full p-1.5 bg-gradient-to-br from-gold-400 via-stone-500 to-gold-600 shadow-glow-gold">
                  <img
                    src={clara?.avatar || 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=600&q=80'}
                    alt="Clara Montgomery"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                <button
                  onClick={togglePlay}
                  className="absolute bottom-1 right-1 p-3 rounded-full bg-gold-400 text-stone-950 font-bold hover:bg-gold-300 transition-transform active:scale-95 shadow-lg"
                  aria-label={isPlaying ? 'Pause' : 'Play voice'}
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>
              </div>

              <h4 className="text-xl font-serif font-bold mt-5 text-stone-100">
                {clara?.name || 'Clara Montgomery'}
              </h4>
              <p className="text-xs font-serif italic text-gold-300 mt-0.5">
                Mother • Botanical Artist
              </p>
            </div>

            {/* Right: Audio Waveform Visualizer & Interactive Transcript */}
            <div className="md:col-span-7 space-y-6">
              
              {/* Waveform Bar Graphic */}
              <div className="p-4 rounded-2xl bg-stone-900/90 border border-stone-800">
                <div className="flex items-center justify-between text-xs text-stone-400 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-gold-400 animate-pulse' : 'bg-stone-600'}`} />
                    <span className="font-medium text-stone-200">{voiceClips[selectedClip].title}</span>
                  </div>
                  <span className="font-mono text-gold-400">{voiceClips[selectedClip].duration}</span>
                </div>

                {/* Animated Waveform Visualizer */}
                <div className="flex items-center justify-between gap-1 h-14 py-2 cursor-pointer">
                  {Array.from({ length: 36 }).map((_, i) => {
                    const baseHeight = ((i * 7) % 70) + 25;
                    const animatedHeight = isPlaying
                      ? Math.min(100, Math.max(15, baseHeight + Math.sin(i + Date.now() / 200) * 35))
                      : baseHeight;

                    return (
                      <div
                        key={i}
                        className="flex-1 bg-stone-800 rounded-full h-full flex items-center justify-center"
                      >
                        <div
                          className={`w-full rounded-full transition-all duration-150 ${
                            isPlaying && i < 18 ? 'bg-gold-400 shadow-[0_0_6px_rgba(201,164,68,0.6)]' : 'bg-stone-600'
                          }`}
                          style={{ height: `${animatedHeight}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Transcript Box */}
              <div className="p-5 rounded-2xl bg-stone-900/60 border border-stone-800/80">
                <div className="text-[10px] uppercase tracking-wider font-semibold text-gold-400 mb-1.5 flex items-center justify-between">
                  <span>Preserved Audio Transcript</span>
                  <span>{voiceClips[selectedClip].date}</span>
                </div>
                <p className="text-sm font-serif italic text-stone-200 leading-relaxed">
                  {voiceClips[selectedClip].transcript}
                </p>
              </div>

              {/* Clip selector pills & live voice query mock */}
              <div className="flex flex-wrap items-center gap-2">
                {voiceClips.map((clip, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedClip(idx);
                      setIsPlaying(true);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selectedClip === idx
                        ? 'bg-gold-500 text-stone-950 font-semibold'
                        : 'bg-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-700'
                    }`}
                  >
                    Clip {idx + 1}: {clip.title.split(' ')[0]}
                  </button>
                ))}

                {/* Simulated Microphone button */}
                <button
                  onClick={handleSimulateRecord}
                  className={`ml-auto flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isRecording
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'bg-stone-800 hover:bg-stone-700 text-stone-300'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{isRecording ? 'Listening...' : 'Speak to AI'}</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
