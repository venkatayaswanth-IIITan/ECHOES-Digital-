import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Send, 
  Bookmark, 
  Volume2, 
  MessageSquare, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AiDisclosureBadge } from '../ui/AiDisclosureBadge';

export const ShowcaseSection: React.FC = () => {
  const navigate = useNavigate();
  const { personas, setSelectedMemory, memories } = useApp();
  const arun = personas[0];

  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'user',
      text: 'Tell me about your first job.',
      time: 'Just now',
    },
    {
      sender: 'ai',
      text: 'I still remember walking into that office on my first morning in 1972. I was nervous, but your grandmother told me to believe in myself. We spent forty years building bridges that outlived the monsoons, but the real joy was coming home to tea on the veranda.',
      time: 'Just now',
      memoryCitations: [
        { title: 'First Job', year: 1972 },
        { title: 'Grandmother', year: 1974 },
        { title: '1972 Bridge Blueprint', year: 1972 },
      ]
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const samplePrompts = [
    'Tell me about your first job.',
    'What was your secret to making tea?',
    'What did grandmother say on your wedding day?',
    'What advice do you have for hard times?',
  ];

  const handleSend = (text: string) => {
    if (!text.trim() || isTyping) return;

    const userText = text;
    setInputVal('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: 'Just now' }]);
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      let citations = [{ title: 'Family Memories', year: 1985 }];

      if (userText.includes('tea')) {
        reply = 'Ah, the secret to tea is never rushing the simmer. Two crushed cardamom pods, fresh ginger, and giving yourself twenty quiet minutes to watch the morning mist rise.';
        citations = [{ title: 'Sunday Morning Cardamom Tea', year: 1987 }];
      } else if (userText.includes('wedding') || userText.includes('grandmother')) {
        reply = 'Under that ancient banyan tree in 1974, Meera smiled through the light afternoon drizzle. She reminded me that love is simply choosing to forgive and laugh together each morning.';
        citations = [{ title: 'Wedding Day Under Banyan Tree', year: 1974 }];
      } else {
        reply = 'When storms come, look at how the banyan anchors into solid ground. Do not rush your life’s foundation; real strength is built in the unseen roots of character and kindness.';
        citations = [{ title: 'Letter on Resilience', year: 2010 }, { title: 'First Home Foundation', year: 1978 }];
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: reply,
          time: 'Just now',
          memoryCitations: citations,
        }
      ]);
      setIsTyping(false);
    }, 1100);
  };

  return (
    <section className="py-28 bg-sand-50/70 dark:bg-stone-900/60 relative overflow-hidden border-t border-stone-200/80 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-700 dark:text-gold-400">
            Interactive Digital Person
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-50 mt-3 mb-5">
            Meet them, through the memories you preserved.
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg leading-relaxed">
            Experience how preserved photographs, letters, and voice clips ground every simulated conversation in authentic family history.
          </p>
        </div>

        {/* Large Showcase Container */}
        <div className="bg-white dark:bg-stone-950 rounded-3xl shadow-luxury border border-stone-200 dark:border-stone-800 overflow-hidden">
          
          {/* Top mandatory simulation disclaimer bar */}
          <div className="bg-stone-900 text-stone-200 px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs border-b border-stone-800">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                <strong>Ethical AI Simulation:</strong> This is an interactive digital persona simulation grounded in user-preserved memories.
              </span>
            </div>
            <span className="text-[11px] text-stone-400 bg-stone-800 px-2.5 py-0.5 rounded-full">
              NOT an actual living person
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            
            {/* Left side: Large Grandfather Portrait & Context */}
            <div className="lg:col-span-5 relative bg-stone-950 flex flex-col justify-between p-8 text-white overflow-hidden">
              <div className="absolute inset-0 opacity-40">
                <img
                  src={arun?.coverImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'}
                  alt="Landscape background"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Top info */}
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs uppercase tracking-widest font-semibold text-gold-300">
                    Active Persona Simulation
                  </span>
                </div>
              </div>

              {/* Center Portrait with decorative border */}
              <div className="relative z-10 my-6 flex flex-col items-center text-center">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1.5 bg-gradient-to-tr from-gold-400 via-stone-300 to-gold-600 shadow-glow-gold">
                  <img
                    src={arun?.avatar || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80'}
                    alt="Arun Sharma"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold mt-4">
                  Arun Sharma
                </h3>
                <p className="text-sm text-gold-300 font-serif italic">
                  Grandfather • 1948 – 2021
                </p>
                <p className="text-xs text-stone-300 mt-2 max-w-xs leading-relaxed">
                  “Build bridges, not only across rivers, but between hearts.”
                </p>
              </div>

              {/* Bottom stats */}
              <div className="relative z-10 grid grid-cols-3 gap-2 pt-4 border-t border-stone-800 text-center text-xs">
                <div>
                  <span className="block font-serif text-lg font-bold text-gold-300">12</span>
                  <span className="text-stone-400 text-[10px]">Memories</span>
                </div>
                <div>
                  <span className="block font-serif text-lg font-bold text-gold-300">1972</span>
                  <span className="text-stone-400 text-[10px]">First Bridge</span>
                </div>
                <div>
                  <span className="block font-serif text-lg font-bold text-gold-300">Voice</span>
                  <span className="text-stone-400 text-[10px]">Synthesized</span>
                </div>
              </div>
            </div>

            {/* Right side: AI Conversation Showcase Interface */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-stone-900">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-gold-600" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300">
                    Live Memory Dialogue Preview
                  </span>
                </div>
                <AiDisclosureBadge variant="compact" customText="AI Memory Simulation" />
              </div>

              {/* Messages container */}
              <div className="py-6 space-y-4 max-h-[340px] overflow-y-auto pr-2">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-2 mb-1 text-[11px] text-stone-400">
                      <span>{msg.sender === 'user' ? 'You' : 'Arun (AI Simulation)'}</span>
                      <span>•</span>
                      <span>{msg.time}</span>
                    </div>

                    <div
                      className={`max-w-[85%] sm:max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 rounded-tr-none'
                          : 'bg-sand-50 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-sand-200/80 dark:border-stone-700 rounded-tl-none font-serif text-base'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Citations under AI message */}
                    {msg.memoryCitations && (
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] text-stone-500 flex items-center gap-1">
                          <Bookmark className="w-3 h-3 text-gold-600" /> Grounded in {msg.memoryCitations.length} memories:
                        </span>
                        {msg.memoryCitations.map((chip, cIdx) => (
                          <span
                            key={cIdx}
                            onClick={() => {
                              if (memories[cIdx]) setSelectedMemory(memories[cIdx]);
                            }}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-gold-100 dark:bg-gold-950/60 text-gold-900 dark:text-gold-300 font-medium border border-gold-200 dark:border-gold-800/60 cursor-pointer hover:bg-gold-200 transition-colors"
                          >
                            "{chip.title}" ({chip.year})
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-2 p-3 bg-stone-100 dark:bg-stone-800 rounded-2xl w-fit">
                    <span className="text-xs italic text-stone-500 font-serif">Consulting preserved memories...</span>
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-600 animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-600 animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-600 animate-bounce [animation-delay:0.4s]" />
                    </span>
                  </div>
                )}
              </div>

              {/* Sample suggested prompts */}
              <div className="space-y-3 pt-3 border-t border-stone-200 dark:border-stone-800">
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span className="font-medium">Try asking a question:</span>
                  <button
                    onClick={() => navigate('/people/persona-1/chat')}
                    className="text-gold-700 dark:text-gold-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    Open full chat studio <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {samplePrompts.map((prompt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(prompt)}
                      className="text-xs px-3 py-1.5 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-gold-100 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 transition-all text-left truncate max-w-full"
                    >
                      "{prompt}"
                    </button>
                  ))}
                </div>

                {/* Input box */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend(inputVal);
                  }}
                  className="flex items-center gap-2 pt-2"
                >
                  <input
                    type="text"
                    placeholder="Ask about memories, first job, favorite music, or advice..."
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                  />
                  <button
                    type="submit"
                    disabled={!inputVal.trim() || isTyping}
                    className="p-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-stone-950 font-semibold transition-all active:scale-95 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
