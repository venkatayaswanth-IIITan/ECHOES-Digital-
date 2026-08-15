import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Send, 
  Sparkles, 
  Paperclip, 
  Mic, 
  Volume2, 
  VolumeX, 
  Bookmark, 
  ArrowLeft, 
  RotateCcw,
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AiDisclosureBadge } from '../components/ui/AiDisclosureBadge';

export const Chat: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    personas, 
    getPersonaById, 
    getConversationByPersona, 
    sendMessage, 
    setSelectedMemory, 
    memories, 
    addToast 
  } = useApp();

  // Selected persona
  const activePersonaId = id || personas[0]?.id || 'persona-1';
  const person = getPersonaById(activePersonaId) || personas[0];
  const conversation = getConversationByPersona(activePersonaId);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const suggestedPrompts = [
    'Tell me about your childhood.',
    'What was your first job?',
    'Tell me about our family.',
    'What memory do you cherish most?',
    'What advice do you have for hard days?',
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text || isTyping) return;

    setInputVal('');
    setIsTyping(true);

    try {
      await sendMessage(activePersonaId, text);
    } finally {
      setIsTyping(false);
    }
  };

  const handleToggleAudio = (msgId: string) => {
    if (playingAudioId === msgId) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(msgId);
      addToast('Synthesizing Voice', `Playing simulated neural voice for ${person.name}`, 'info');
      setTimeout(() => {
        setPlayingAudioId(null);
      }, 4000);
    }
  };

  const handleSimulateMic = () => {
    setIsRecording(true);
    addToast('Listening (Simulated)', 'Speak now...', 'info');
    setTimeout(() => {
      setIsRecording(false);
      setInputVal('What is the most important lesson you learned in life?');
    }, 2000);
  };

  const handleAttachment = () => {
    addToast('Memory Attachment', 'Select a memory from your vault to ground this question in.', 'info');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[900px] bg-white dark:bg-stone-900 rounded-3xl border border-stone-200/80 dark:border-stone-800 shadow-luxury overflow-hidden animate-fade-in">
      
      {/* Top Header */}
      <div className="p-4 sm:px-6 border-b border-stone-200 dark:border-stone-800 bg-sand-50/70 dark:bg-stone-900/90 backdrop-blur-md flex items-center justify-between gap-4">
        
        {/* Persona identifier & Persona switcher */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/people')}
            className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="relative group">
            <img
              src={person.avatar}
              alt={person.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-gold-400"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white dark:border-stone-900" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-serif font-bold text-stone-900 dark:text-stone-100">
                {person.name}
              </h2>
              {/* Persona switcher dropdown */}
              <select
                value={activePersonaId}
                onChange={(e) => navigate(`/people/${e.target.value}/chat`)}
                className="text-[11px] font-semibold text-gold-800 dark:text-gold-300 bg-sand-200/60 dark:bg-stone-800 rounded-lg px-2 py-0.5 border border-sand-300 dark:border-stone-700 cursor-pointer focus:outline-none"
              >
                {personas.map((p) => (
                  <option key={p.id} value={p.id}>
                    Switch to {p.name}
                  </option>
                ))}
              </select>
            </div>
            <span className="text-[11px] text-stone-500 italic font-serif">
              {person.relationship} • {person.speakingStyle.slice(0, 40)}...
            </span>
          </div>
        </div>

        {/* AI Disclosure Badge */}
        <div className="hidden sm:flex items-center gap-2">
          <AiDisclosureBadge variant="compact" customText="AI Memory Simulation" />
          <button
            onClick={() => navigate(`/people/${person.id}/voice`)}
            className="px-3 py-1 text-xs font-medium rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-700 dark:text-stone-300"
          >
            Voice Studio
          </button>
        </div>
      </div>

      {/* Persistent Ethical Notice */}
      <div className="bg-sand-100/60 dark:bg-stone-950 px-4 py-2 border-b border-sand-200 dark:border-stone-800 text-[11px] text-stone-600 dark:text-stone-400 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-600 shrink-0" />
          <span>
            <strong>AI Simulation:</strong> Responses are synthesized from user-preserved letters, recordings, and anecdotes.
          </span>
        </div>
        <span className="text-[10px] text-stone-400">Memory Grounding: Active</span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
        {conversation?.messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            {/* Sender & timestamp */}
            <div className="flex items-center gap-2 mb-1 text-[11px] text-stone-400 px-1">
              <span>{msg.sender === 'user' ? 'You' : `${person.name} (AI Simulation)`}</span>
              <span>•</span>
              <span>{msg.timestamp}</span>
            </div>

            {/* Bubble */}
            <div
              className={`relative max-w-[90%] sm:max-w-[75%] p-4 sm:p-5 rounded-3xl text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-tr-none shadow-md'
                  : 'bg-sand-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 rounded-tl-none border border-sand-200/80 dark:border-stone-700 shadow-soft font-serif text-base'
              }`}
            >
              {msg.text}

              {/* Voice playback button for AI messages */}
              {msg.sender === 'ai' && (
                <button
                  onClick={() => handleToggleAudio(msg.id)}
                  className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium transition-all ${
                    playingAudioId === msg.id
                      ? 'bg-gold-500 text-stone-950 shadow-md animate-pulse'
                      : 'bg-white dark:bg-stone-700 text-stone-700 dark:text-stone-300 hover:bg-gold-100 border border-stone-200 dark:border-stone-600'
                  }`}
                >
                  {playingAudioId === msg.id ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>{playingAudioId === msg.id ? 'Speaking (Simulated)...' : 'Hear Voice'}</span>
                </button>
              )}
            </div>

            {/* Memory Grounding Citations */}
            {msg.memoryCitations && msg.memoryCitations.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5 px-1">
                <span className="text-[11px] text-stone-500 flex items-center gap-1">
                  <Bookmark className="w-3 h-3 text-gold-600" /> Based on {msg.memoryCitations.length} memories:
                </span>
                {msg.memoryCitations.map((chip, idx) => (
                  <span
                    key={idx}
                    onClick={() => {
                      const matched = memories.find((m) => m.id === chip.memoryId);
                      if (matched) setSelectedMemory(matched);
                    }}
                    className="text-[10px] px-2.5 py-0.5 rounded-full bg-gold-100 dark:bg-gold-950/60 text-gold-900 dark:text-gold-300 font-medium border border-gold-200 dark:border-gold-800/60 cursor-pointer hover:bg-gold-200 transition-colors"
                  >
                    "{chip.title}" {chip.year ? `(${chip.year})` : ''}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-sand-50 dark:bg-stone-800 w-fit">
            <span className="text-xs italic font-serif text-stone-600 dark:text-stone-400">
              {person.name} is reflecting on preserved memories...
            </span>
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-gold-600 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-gold-600 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-gold-600 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompt chips */}
      <div className="px-4 sm:px-6 py-2 border-t border-stone-100 dark:border-stone-800 flex items-center gap-2 overflow-x-auto scrollbar-none bg-white/60 dark:bg-stone-900/60">
        <span className="text-[11px] font-semibold text-stone-400 whitespace-nowrap">
          Suggested:
        </span>
        {suggestedPrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="text-xs px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-gold-100 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 whitespace-nowrap transition-colors"
          >
            "{prompt}"
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="p-4 sm:p-5 border-t border-stone-200 dark:border-stone-800 bg-sand-50/40 dark:bg-stone-900">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={handleAttachment}
            className="p-2.5 rounded-xl hover:bg-stone-200 dark:hover:bg-stone-800 text-stone-500 transition-colors"
            title="Attach memory from vault"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            placeholder={`Message ${person.name} (AI simulation grounded in memories)...`}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 px-4 py-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-500/50 shadow-inner"
          />

          <button
            type="button"
            onClick={handleSimulateMic}
            className={`p-2.5 rounded-xl transition-colors ${
              isRecording
                ? 'bg-rose-600 text-white animate-pulse'
                : 'hover:bg-stone-200 dark:hover:bg-stone-800 text-stone-500'
            }`}
            title="Speak into microphone"
          >
            <Mic className="w-4 h-4" />
          </button>

          <button
            type="submit"
            disabled={!inputVal.trim() || isTyping}
            className="p-3 rounded-2xl bg-gold-400 hover:bg-gold-300 text-stone-950 font-bold transition-all active:scale-95 disabled:opacity-40 shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
};
