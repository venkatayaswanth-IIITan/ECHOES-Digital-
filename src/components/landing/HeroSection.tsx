import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Heart, Mic, BookOpen, Clock, ShieldCheck, Play } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AiDisclosureBadge } from '../ui/AiDisclosureBadge';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const { personas, setSelectedMemory, memories } = useApp();
  const arun = personas[0];

  const handleExploreMemory = () => {
    if (memories.length > 0) {
      setSelectedMemory(memories[0]);
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background ambient lighting & organic noise */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-br from-sand-200/40 via-gold-200/20 to-transparent blur-3xl rounded-full" />
        <div className="absolute top-2/3 right-10 w-96 h-96 bg-sand-300/20 blur-3xl rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Narrative & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Tag badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sand-100 dark:bg-stone-800/80 border border-sand-300/80 dark:border-stone-700 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-gold-600 animate-pulse" />
              <span className="text-xs font-semibold text-stone-800 dark:text-stone-200 tracking-wide uppercase">
                Digital Legacy & Memory Archive
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-serif font-bold text-stone-900 dark:text-stone-50 leading-[1.12] tracking-tight">
              Some memories deserve{' '}
              <span className="font-serif italic font-normal text-gold-700 dark:text-gold-400 block sm:inline">
                more than a photograph.
              </span>
            </h1>

            {/* Supporting paragraph */}
            <p className="mt-6 text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
              Preserve the stories, voices, memories, and moments of the people who shaped your life — and create a digital legacy that can be revisited for generations.
            </p>

            {/* Call to Actions */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-full font-semibold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-medium hover:shadow-glow-gold transition-all active:scale-95 text-sm group"
              >
                <span>Create a Digital Memory</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#how-it-works"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-full font-medium text-stone-700 dark:text-stone-200 bg-white/80 dark:bg-stone-800/80 hover:bg-stone-100 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 shadow-soft transition-all text-sm"
              >
                <span>Explore How It Works</span>
              </a>
            </div>

            {/* Trust & AI Disclosure Indicator */}
            <div className="mt-10 pt-6 border-t border-stone-200/80 dark:border-stone-800/80 flex flex-col sm:flex-row sm:items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
              <ShieldCheck className="w-4 h-4 text-gold-600 shrink-0" />
              <p className="leading-snug">
                <strong className="text-stone-700 dark:text-stone-300 font-semibold">AI Disclosure: </strong>
                AI-generated experiences are simulations based on information and memories provided by users.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual - Digital Person Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Outer pulsing ripple effects simulating memory echoes */}
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gold-400/20 blur-xl animate-memory-ripple pointer-events-none" />
              <div className="absolute -inset-8 rounded-[3rem] bg-sand-300/15 blur-2xl animate-memory-ripple-delayed pointer-events-none" />

              {/* Main Persona Card */}
              <div className="relative bg-white dark:bg-stone-900 rounded-3xl p-6 shadow-luxury border border-stone-200/80 dark:border-stone-800 backdrop-blur-xl editorial-card">
                
                {/* Status bar */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold-500"></span>
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold-800 dark:text-gold-300">
                      Memory Preserved
                    </span>
                  </div>
                  <AiDisclosureBadge variant="compact" customText="AI Simulation" />
                </div>

                {/* Portrait with ripple frame */}
                <div className="relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden mb-5 border border-stone-200 dark:border-stone-700 group cursor-pointer shadow-inner"
                  onClick={handleExploreMemory}
                >
                  <img
                    src={arun?.avatar || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80'}
                    alt="Arun Sharma"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                    <div className="text-xs uppercase tracking-widest text-gold-300 font-medium">
                      Grandfather • 1948 – 2021
                    </div>
                    <div className="text-2xl font-serif font-bold tracking-wide">
                      ARUN SHARMA
                    </div>
                  </div>

                  {/* Play audio teaser button */}
                  <div className="absolute top-3 right-3 p-2.5 rounded-full bg-stone-950/70 text-white backdrop-blur-md hover:bg-gold-500 hover:text-stone-950 transition-colors shadow-md">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>

                {/* Memory tags */}
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 uppercase tracking-wider">
                    Archived memory threads:
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-sand-50 dark:bg-stone-800 text-[11px] font-medium text-stone-700 dark:text-stone-300 border border-sand-200/80 dark:border-stone-700">
                      <Heart className="w-3 h-3 text-gold-600" />
                      Childhood
                    </div>
                    <div className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-sand-50 dark:bg-stone-800 text-[11px] font-medium text-stone-700 dark:text-stone-300 border border-sand-200/80 dark:border-stone-700">
                      <Sparkles className="w-3 h-3 text-gold-600" />
                      Family
                    </div>
                    <div className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-sand-50 dark:bg-stone-800 text-[11px] font-medium text-stone-700 dark:text-stone-300 border border-sand-200/80 dark:border-stone-700">
                      <BookOpen className="w-3 h-3 text-gold-600" />
                      Stories
                    </div>
                    <div className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-sand-50 dark:bg-stone-800 text-[11px] font-medium text-stone-700 dark:text-stone-300 border border-sand-200/80 dark:border-stone-700">
                      <Mic className="w-3 h-3 text-gold-600" />
                      Voice
                    </div>
                  </div>

                  {/* Interactive card bottom snippet */}
                  <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between">
                    <span className="text-xs italic font-serif text-stone-600 dark:text-stone-400">
                      “Build bridges between hearts...”
                    </span>
                    <button
                      onClick={() => navigate('/people/persona-1/chat')}
                      className="text-xs font-semibold text-gold-700 dark:text-gold-400 hover:text-gold-900 dark:hover:text-gold-200 flex items-center gap-1 transition-colors"
                    >
                      Talk with simulation <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
