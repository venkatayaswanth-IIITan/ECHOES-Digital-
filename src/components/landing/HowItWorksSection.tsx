import React from 'react';
import { motion } from 'framer-motion';
import { Archive, Layers, Calendar, Sparkles, ArrowUpRight } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'PRESERVE',
      description: 'Collect photographs, recordings, stories, messages and meaningful moments into your secure personal vault.',
      icon: Archive,
      badge: 'Capture & Digitize',
      bgGradient: 'from-sand-100/60 to-white dark:from-stone-800/80 dark:to-stone-900/80',
    },
    {
      step: '02',
      title: 'ORGANIZE',
      description: 'Bring scattered memories together into one meaningful digital archive categorized by milestones and themes.',
      icon: Layers,
      badge: 'Smart Indexing',
      bgGradient: 'from-sand-100/60 to-white dark:from-stone-800/80 dark:to-stone-900/80',
    },
    {
      step: '03',
      title: 'REMEMBER',
      description: 'Explore life events, stories and memories through an interactive timeline with curated editorial summaries.',
      icon: Calendar,
      badge: 'Living Timeline',
      bgGradient: 'from-sand-100/60 to-white dark:from-stone-800/80 dark:to-stone-900/80',
    },
    {
      step: '04',
      title: 'RECONNECT',
      description: 'Interact with an AI simulation grounded in the memories, speech patterns, and wisdom you preserved.',
      icon: Sparkles,
      badge: 'AI Memory Simulation',
      bgGradient: 'from-gold-100/50 to-white dark:from-stone-800/80 dark:to-stone-900/80',
    },
  ];

  return (
    <section id="how-it-works" className="py-28 bg-background dark:bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-700 dark:text-gold-400">
            A Thoughtful Four-Step Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-50 mt-3 mb-5">
            Turn memories into a living archive.
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg leading-relaxed">
            Every step is designed with dignity, warmth, and complete privacy control for you and your family.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className={`group relative p-8 rounded-3xl bg-gradient-to-b ${item.bgGradient} border border-stone-200/90 dark:border-stone-800 shadow-soft hover:shadow-luxury transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between`}
              >
                <div>
                  {/* Top step counter & icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-sm font-bold text-gold-700 dark:text-gold-400 bg-sand-200/70 dark:bg-stone-800 px-3 py-1 rounded-full">
                      {item.step}
                    </span>
                    <div className="p-3 rounded-2xl bg-white dark:bg-stone-800 shadow-sm border border-stone-100 dark:border-stone-700 text-stone-800 dark:text-stone-200 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-gold-600" />
                    </div>
                  </div>

                  <span className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold mb-1 block">
                    {item.badge}
                  </span>
                  
                  <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-wide mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-stone-200/60 dark:border-stone-800/80 flex items-center justify-between text-xs font-semibold text-stone-500 group-hover:text-gold-700 dark:group-hover:text-gold-400 transition-colors">
                  <span>Explore step</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
