import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  BookOpen, 
  Volume2, 
  VolumeX, 
  Share2, 
  Bookmark, 
  Sparkles, 
  ArrowLeft, 
  Clock, 
  Calendar 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AiDisclosureBadge } from './AiDisclosureBadge';

export const StoryReaderModal: React.FC = () => {
  const { selectedStory, setSelectedStory, addToast } = useApp();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

  if (!selectedStory) return null;

  const toggleAudio = () => {
    setIsPlayingAudio(!isPlayingAudio);
    if (!isPlayingAudio) {
      addToast('Simulating Voice Readout', `Synthesizing neural voice for "${selectedStory.title}"`, 'info');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast('Story Copied', 'Editorial story link copied to clipboard.', 'success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl bg-background dark:bg-stone-900 rounded-3xl shadow-luxury border border-stone-200 dark:border-stone-800 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Top reader bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 dark:border-stone-800 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedStory(null)}
                className="flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <div className="h-4 w-px bg-stone-200 dark:bg-stone-800" />
              <span className="text-xs text-gold-700 dark:text-gold-400 font-serif italic">
                {selectedStory.personaName} Archive
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleAudio}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isPlayingAudio
                    ? 'bg-gold-500 text-stone-950 shadow-md'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
                }`}
              >
                {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
                <span>{isPlayingAudio ? 'Listening (Simulated)' : 'Hear Story'}</span>
              </button>

              <button
                onClick={() => setFontSize(fontSize === 'normal' ? 'large' : 'normal')}
                className="px-2.5 py-1 text-xs font-serif rounded-lg border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
                title="Toggle font size"
              >
                {fontSize === 'normal' ? 'A+' : 'A-'}
              </button>

              <button
                onClick={handleShare}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setSelectedStory(null)}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Story Body */}
          <div className="overflow-y-auto p-6 sm:p-12 space-y-8">
            {/* Story Header */}
            <div>
              <div className="flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-sand-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-medium">
                  {selectedStory.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedStory.readTime}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedStory.date}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-50 leading-tight">
                {selectedStory.title}
              </h1>

              {selectedStory.subtitle && (
                <p className="text-lg font-serif italic text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">
                  {selectedStory.subtitle}
                </p>
              )}
            </div>

            {/* Featured Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-md max-h-[380px]">
              <img
                src={selectedStory.coverImage}
                alt={selectedStory.title}
                className="w-full h-full object-cover max-h-[380px]"
              />
            </div>

            {/* AI simulation notice */}
            <AiDisclosureBadge 
              variant="banner" 
              customText="This story was synthesized from preserved letters, voice recordings, and journal entries."
            />

            {/* Text content with editorial drop-cap & pacing */}
            <div className={`space-y-6 text-stone-800 dark:text-stone-200 leading-relaxed ${fontSize === 'large' ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'}`}>
              {selectedStory.content.map((paragraph, index) => (
                <p 
                  key={index}
                  className={index === 0 ? "first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:mr-2 first-letter:float-left first-letter:text-gold-700 dark:first-letter:text-gold-400" : ""}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Grounding references */}
            {selectedStory.memoryReferences && selectedStory.memoryReferences.length > 0 && (
              <div className="pt-8 mt-8 border-t border-stone-200 dark:border-stone-800">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-gold-600" /> Preserved Memory References
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedStory.memoryReferences.map((ref, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full text-xs bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700"
                    >
                      {ref}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
