import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Calendar, MapPin, Sparkles, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TimelineDetailModal: React.FC = () => {
  const { 
    selectedTimelineEvent, 
    setSelectedTimelineEvent, 
    memories, 
    setSelectedMemory 
  } = useApp();

  if (!selectedTimelineEvent) return null;

  const linkedMemories = memories.filter((m) =>
    selectedTimelineEvent.memoryIds.includes(m.id)
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-xl bg-white dark:bg-stone-900 rounded-3xl shadow-luxury border border-stone-200 dark:border-stone-800 overflow-hidden my-auto p-6 sm:p-8"
        >
          <button
            onClick={() => setSelectedTimelineEvent(null)}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-0.5 rounded-full bg-gold-100 dark:bg-gold-950/60 text-gold-800 dark:text-gold-300 font-mono font-bold text-sm">
              {selectedTimelineEvent.year}
            </span>
            <span className="text-xs uppercase tracking-wider text-stone-500 font-medium">
              {selectedTimelineEvent.category}
            </span>
          </div>

          <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-50 leading-snug">
            {selectedTimelineEvent.title}
          </h3>

          <div className="flex items-center gap-4 text-xs text-stone-500 mt-2 mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {selectedTimelineEvent.date}
            </span>
            <span>•</span>
            <span>{selectedTimelineEvent.personaName}</span>
          </div>

          {selectedTimelineEvent.image && (
            <div className="rounded-2xl overflow-hidden mb-5 max-h-60 shadow-md">
              <img
                src={selectedTimelineEvent.image}
                alt={selectedTimelineEvent.title}
                className="w-full h-full object-cover max-h-60"
              />
            </div>
          )}

          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-6 font-serif">
            {selectedTimelineEvent.description}
          </p>

          {/* Linked memories section */}
          {linkedMemories.length > 0 && (
            <div className="pt-5 border-t border-stone-200 dark:border-stone-800">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3 flex items-center gap-1.5">
                <ImageIcon className="w-3.5 h-3.5 text-gold-600" /> Linked Memories in Vault ({linkedMemories.length})
              </h4>

              <div className="space-y-2">
                {linkedMemories.map((mem) => (
                  <div
                    key={mem.id}
                    onClick={() => {
                      setSelectedTimelineEvent(null);
                      setSelectedMemory(mem);
                    }}
                    className="flex items-center justify-between p-3 rounded-xl bg-stone-50 dark:bg-stone-800 hover:bg-gold-50 dark:hover:bg-stone-700/80 cursor-pointer border border-stone-200 dark:border-stone-700 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={mem.mediaUrl}
                        alt={mem.title}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <h5 className="text-xs font-semibold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 dark:group-hover:text-gold-400">
                          {mem.title}
                        </h5>
                        <p className="text-[11px] text-stone-500">{mem.date}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-gold-600 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
