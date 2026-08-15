import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TimelineEvent } from '../../types';
import { motion } from 'framer-motion';
import { Calendar, Image as ImageIcon, ArrowRight, Sparkles } from 'lucide-react';

export const LifeTimelineSection: React.FC = () => {
  const { timelineEvents, setSelectedTimelineEvent, personas } = useApp();
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('all');

  const filteredEvents = timelineEvents.filter(
    (e) => selectedPersonaId === 'all' || e.personaId === selectedPersonaId
  );

  return (
    <section id="timeline" className="py-28 bg-sand-50/60 dark:bg-stone-900/60 relative overflow-hidden border-t border-stone-200/80 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-700 dark:text-gold-400">
            Chronological Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-50 mt-3 mb-5">
            A life, remembered one moment at a time.
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed">
            Follow the major chapters, quiet victories, and defining choices that made them who they were.
          </p>

          {/* Persona filter pills */}
          <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedPersonaId('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedPersonaId === 'all'
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 border border-stone-200 dark:border-stone-700'
              }`}
            >
              All Timelines
            </button>
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPersonaId(p.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedPersonaId === p.id
                    ? 'bg-gold-500 text-stone-950 shadow-sm'
                    : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 border border-stone-200 dark:border-stone-700'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline representation */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical central stem on desktop */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-gold-300 via-stone-300 to-transparent dark:from-gold-600 dark:via-stone-700" />

          <div className="space-y-12 relative">
            {filteredEvents.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`flex flex-col md:flex-row items-center gap-6 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Card side */}
                  <div className="w-full md:w-1/2">
                    <div
                      onClick={() => setSelectedTimelineEvent(item)}
                      className="group p-6 bg-white dark:bg-stone-900 rounded-3xl shadow-soft hover:shadow-luxury border border-stone-200/80 dark:border-stone-800 cursor-pointer editorial-card"
                    >
                      {item.image && (
                        <div className="relative h-44 rounded-2xl overflow-hidden mb-4 bg-stone-950">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-stone-900/80 backdrop-blur-md text-[10px] font-mono font-bold text-gold-300">
                            {item.year}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                        <span className="font-semibold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                          {item.category}
                        </span>
                        <span>{item.date}</span>
                      </div>

                      <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 dark:group-hover:text-gold-400 transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs font-semibold text-stone-500 group-hover:text-stone-900 dark:group-hover:text-white transition-colors">
                        <span className="flex items-center gap-1">
                          <ImageIcon className="w-3.5 h-3.5 text-gold-600" />
                          {item.memoryIds.length} Linked Memories
                        </span>
                        <span className="flex items-center gap-1 text-gold-700 dark:text-gold-400">
                          Explore Milestone <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Central Node on Timeline */}
                  <div className="hidden md:flex flex-col items-center justify-center relative z-10">
                    <div className="w-10 h-10 rounded-full bg-sand-100 dark:bg-stone-800 border-2 border-gold-400 flex items-center justify-center shadow-md font-mono text-xs font-bold text-stone-900 dark:text-stone-100">
                      {item.year.toString().slice(-2)}
                    </div>
                  </div>

                  {/* Empty side for symmetry */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
