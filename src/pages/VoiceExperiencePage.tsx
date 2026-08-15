import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Play, 
  Pause, 
  Mic, 
  Square, 
  RotateCcw, 
  Volume2, 
  Sparkles, 
  ArrowLeft, 
  ShieldCheck, 
  Sliders,
  FileAudio,
  CheckCircle2
} from 'lucide-react';
import { AiDisclosureBadge } from '../components/ui/AiDisclosureBadge';
import { AudioWaveformVisualizer } from '../components/ui/AudioWaveformVisualizer';

export const VoiceExperiencePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { personas, getPersonaById, addToast } = useApp();

  const activePersonaId = id || personas[0]?.id || 'persona-1';
  const person = getPersonaById(activePersonaId) || personas[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [toneSetting, setToneSetting] = useState<'Warm & Gentle' | 'Reflective' | 'Storyteller'>('Warm & Gentle');

  const voiceClips = [
    {
      title: 'Monsoon Floods at the River Gorge (1972)',
      duration: '0:48',
      type: 'Cassette Digitization',
      transcript: '“The mud was knee-deep and the water was roaring so loud we had to shout into the surveyor’s ear. But Meera had packed hot ginger tea, and we knew we would finish the bridge before the week was out.”',
    },
    {
      title: 'Pruning English Roses & Life Patience (1999)',
      duration: '0:36',
      type: 'Camcorder Audio',
      transcript: '“You cut at an outward angle so the sunlight can reach the center of the bush. People are no different; give them room to breathe and they will bloom naturally.”',
    },
    {
      title: 'Anniversary Toast to Companionship (2014)',
      duration: '0:52',
      type: 'Speech Audio',
      transcript: '“Fifty years is not a single achievement; it is fifty thousand mornings of deciding to listen with grace and choose kindness over being right.”',
    },
  ];

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRecordVoice = () => {
    if (!isRecording) {
      setIsRecording(true);
      addToast('Recording Live Audio', 'Speak clearly into your microphone...', 'info');
    } else {
      setIsRecording(false);
      addToast('Voice Sample Processed', 'Audio added to neural acoustic pipeline.', 'success');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Back button & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate(`/people/${person.id}`)}
            className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 dark:hover:text-white mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to {person.name}'s Profile
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400">
              Acoustic Memory Studio
            </span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
            Voice Experience & Neural Synthesis
          </h1>
        </div>

        {/* Persona selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-stone-500 font-medium">Persona:</label>
          <select
            value={activePersonaId}
            onChange={(e) => navigate(`/people/${e.target.value}/voice`)}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-800 dark:text-stone-200"
          >
            {personas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.relationship})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Studio Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-stone-950 text-stone-100 border border-stone-800 shadow-luxury relative overflow-hidden">
        
        {/* Top Disclosure */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-6 mb-8 border-b border-stone-800 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
            <span>AI-generated voice synthesis based on preserved acoustic recordings.</span>
          </div>
          <span className="text-[11px] px-3 py-1 rounded-full bg-stone-900 border border-stone-800 text-gold-300 font-mono">
            Model: Neural Vocoder v2.4 (Simulated)
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Avatar with pulsing acoustic ring */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="relative">
              {isPlaying && (
                <>
                  <div className="absolute -inset-4 rounded-full bg-gold-400/30 animate-ping pointer-events-none" />
                  <div className="absolute -inset-8 rounded-full bg-gold-400/20 animate-pulse pointer-events-none" />
                </>
              )}

              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full p-2 bg-gradient-to-tr from-gold-400 via-stone-400 to-gold-600 shadow-glow-gold">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* Status pill */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-stone-900/90 backdrop-blur-md text-[11px] font-semibold text-gold-300 border border-stone-700 shadow-md whitespace-nowrap flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-gold-400 animate-ping' : 'bg-emerald-400'}`} />
                <span>{isPlaying ? 'Synthesizing...' : 'Voice Model Ready'}</span>
              </div>
            </div>

            <h3 className="text-2xl font-serif font-bold mt-6 text-stone-50">
              {person.name}
            </h3>
            <p className="text-xs font-serif italic text-gold-300">
              {person.relationship} • {person.speakingStyle}
            </p>
          </div>

          {/* Right: Waveform visualizer, Controls & Transcript */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Waveform Player */}
            <div className="p-6 rounded-2xl bg-stone-900/90 border border-stone-800 space-y-4">
              <div className="flex items-center justify-between text-xs text-stone-400">
                <span className="font-semibold text-stone-200">
                  {voiceClips[activeClipIndex].title}
                </span>
                <span className="font-mono text-gold-400">
                  {voiceClips[activeClipIndex].duration}
                </span>
              </div>

              {/* Waveform Bars */}
              <div className="flex items-center justify-between gap-1 h-16 py-2 px-2 bg-stone-950/60 rounded-xl border border-stone-800">
                {Array.from({ length: 42 }).map((_, i) => {
                  const base = ((i * 11) % 75) + 25;
                  const currentH = isPlaying
                    ? Math.min(100, Math.max(15, base + Math.sin(i + Date.now() / 150) * 35))
                    : base;

                  return (
                    <div
                      key={i}
                      className="flex-1 bg-stone-800 rounded-full h-full flex items-center justify-center"
                    >
                      <div
                        className={`w-full rounded-full transition-all duration-100 ${
                          isPlaying && i < 22 ? 'bg-gold-400 shadow-[0_0_8px_rgba(201,164,68,0.6)]' : 'bg-stone-700'
                        }`}
                        style={{ height: `${currentH}%` }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Playback Button Controls */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-gold-400 hover:bg-gold-300 text-stone-950 font-bold transition-transform active:scale-95 shadow-lg"
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                  </button>

                  <button
                    onClick={handleRecordVoice}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all ${
                      isRecording
                        ? 'bg-rose-600 text-white animate-pulse'
                        : 'bg-stone-800 hover:bg-stone-700 text-stone-200'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                    <span>{isRecording ? 'Stop Recording' : 'Record New Sample'}</span>
                  </button>
                </div>

                {/* Tone settings */}
                <div className="flex items-center gap-1.5 text-xs text-stone-400">
                  <Sliders className="w-3.5 h-3.5 text-gold-400" />
                  <span className="text-[11px]">Tone: {toneSetting}</span>
                </div>
              </div>
            </div>

            {/* Transcript Box */}
            <div className="p-5 rounded-2xl bg-stone-900/60 border border-stone-800/80">
              <div className="flex items-center justify-between text-[11px] font-semibold text-gold-400 uppercase tracking-wider mb-2">
                <span>Spoken Transcript</span>
                <span>{voiceClips[activeClipIndex].type}</span>
              </div>
              <p className="text-sm font-serif italic text-stone-200 leading-relaxed">
                {voiceClips[activeClipIndex].transcript}
              </p>
            </div>

            {/* Track Playlist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {voiceClips.map((clip, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveClipIndex(idx);
                    setIsPlaying(true);
                  }}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    activeClipIndex === idx
                      ? 'bg-gold-400/20 border-gold-500 text-gold-300'
                      : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-800'
                  }`}
                >
                  <span className="text-[10px] uppercase font-mono block opacity-70">
                    Track 0{idx + 1}
                  </span>
                  <span className="text-xs font-serif font-bold text-stone-200 line-clamp-1 block mt-0.5">
                    {clip.title}
                  </span>
                </button>
              ))}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
