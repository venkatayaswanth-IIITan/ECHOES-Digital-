import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Memory } from '../../types';
import { 
  X, 
  Calendar, 
  Tag, 
  MapPin, 
  User, 
  Sparkles, 
  PlusCircle, 
  Share2, 
  Trash2, 
  FileText, 
  Headphones, 
  Video, 
  Image as ImageIcon,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AudioWaveformVisualizer } from './AudioWaveformVisualizer';
import { ConfirmDialog } from './ConfirmDialog';

export const MemoryModal: React.FC = () => {
  const { 
    selectedMemory, 
    setSelectedMemory, 
    deleteMemory, 
    addTimelineEvent, 
    generateStoryFromMemory, 
    addToast,
    getPersonaById
  } = useApp();

  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!selectedMemory) return null;

  const persona = getPersonaById(selectedMemory.personaId);

  const handleAddToTimeline = () => {
    addTimelineEvent({
      personaId: selectedMemory.personaId,
      personaName: selectedMemory.personaName,
      year: selectedMemory.year,
      date: selectedMemory.date,
      title: selectedMemory.title,
      description: selectedMemory.description,
      category: selectedMemory.category,
      image: selectedMemory.mediaUrl,
      memoryIds: [selectedMemory.id],
    });
  };

  const handleGenerateStory = async () => {
    setIsGeneratingStory(true);
    try {
      await generateStoryFromMemory(selectedMemory.id, `The Story of ${selectedMemory.title}`);
    } finally {
      setIsGeneratingStory(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsCopied(true);
    addToast('Link Copied', 'Encrypted memory share link copied to clipboard.', 'success');
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleDelete = () => {
    deleteMemory(selectedMemory.id);
    setSelectedMemory(null);
  };

  const getTypeIcon = () => {
    switch (selectedMemory.type) {
      case 'photo': return <ImageIcon className="w-4 h-4 text-emerald-600" />;
      case 'video': return <Video className="w-4 h-4 text-blue-600" />;
      case 'audio': return <Headphones className="w-4 h-4 text-amber-600" />;
      case 'story': return <FileText className="w-4 h-4 text-purple-600" />;
      case 'document': return <FileText className="w-4 h-4 text-stone-600" />;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-stone-950/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-white dark:bg-stone-900 rounded-3xl shadow-luxury border border-stone-200 dark:border-stone-800 overflow-hidden my-auto"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedMemory(null)}
            className="absolute top-5 right-5 z-20 p-2 rounded-full bg-stone-900/60 hover:bg-stone-900/90 text-white backdrop-blur-sm transition-transform active:scale-95"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
            {/* Left media showcase */}
            <div className="lg:col-span-7 bg-stone-950 flex flex-col justify-center items-center relative overflow-hidden min-h-[300px] lg:min-h-full">
              {selectedMemory.type === 'audio' ? (
                <div className="w-full p-8 flex flex-col items-center justify-center">
                  <div className="w-28 h-28 rounded-full overflow-hidden mb-6 border-2 border-gold-400/40 shadow-glow-gold relative">
                    <img 
                      src={selectedMemory.mediaUrl} 
                      alt={selectedMemory.title} 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <Headphones className="w-10 h-10 text-gold-300" />
                    </div>
                  </div>
                  <div className="w-full max-w-md">
                    <AudioWaveformVisualizer 
                      duration={selectedMemory.audioDuration || '3:45'} 
                      voiceName={selectedMemory.personaName} 
                    />
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <img
                    src={selectedMemory.mediaUrl}
                    alt={selectedMemory.title}
                    className="max-h-[500px] w-full object-contain rounded-xl shadow-md"
                  />
                </div>
              )}

              {/* Media badge */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900/80 backdrop-blur-md text-xs text-stone-200 border border-stone-700/60">
                {getTypeIcon()}
                <span className="capitalize">{selectedMemory.type}</span>
                <span>•</span>
                <span className="text-gold-300">{selectedMemory.category}</span>
              </div>
            </div>

            {/* Right content details */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] bg-sand-50/40 dark:bg-stone-900">
              <div>
                {/* Persona meta header */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-stone-200 dark:border-stone-800">
                  {persona && (
                    <img 
                      src={persona.avatar} 
                      alt={persona.name} 
                      className="w-10 h-10 rounded-full object-cover border border-gold-400/40"
                    />
                  )}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400">
                      Preserved Memory for
                    </h4>
                    <p className="text-sm font-serif font-medium text-stone-900 dark:text-stone-100">
                      {selectedMemory.personaName}
                    </p>
                  </div>
                </div>

                <h3 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-50 leading-snug mb-3">
                  {selectedMemory.title}
                </h3>

                <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs text-stone-500 dark:text-stone-400 mb-5">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-stone-400" />
                    {selectedMemory.date}
                  </span>
                  {selectedMemory.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      {selectedMemory.location}
                    </span>
                  )}
                  {selectedMemory.recordedBy && (
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-stone-400" />
                      Recorded by: {selectedMemory.recordedBy}
                    </span>
                  )}
                </div>

                {/* Description */}
                <div className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed space-y-3 mb-6">
                  <p className="font-medium text-stone-800 dark:text-stone-200">
                    {selectedMemory.description}
                  </p>
                  {selectedMemory.fullStory && (
                    <div className="p-4 rounded-xl bg-white dark:bg-stone-800/80 border border-stone-200/80 dark:border-stone-700/60 font-serif italic text-stone-700 dark:text-stone-300">
                      "{selectedMemory.fullStory}"
                    </div>
                  )}
                </div>

                {/* Tags */}
                {selectedMemory.tags && selectedMemory.tags.length > 0 && (
                  <div className="mb-6">
                    <div className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                      <Tag className="w-3 h-3" /> Memory Tags
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMemory.tags.map((t, idx) => (
                        <span 
                          key={idx} 
                          className="px-2.5 py-0.5 rounded-full text-xs bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Toolbar */}
              <div className="pt-5 border-t border-stone-200 dark:border-stone-800 flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleAddToTimeline}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 transition-colors"
                  >
                    <PlusCircle className="w-4 h-4 text-gold-600" />
                    Add to Timeline
                  </button>

                  <button
                    onClick={handleGenerateStory}
                    disabled={isGeneratingStory}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-gold-50 dark:bg-gold-950/40 hover:bg-gold-100 text-gold-800 dark:text-gold-300 border border-gold-200/60 dark:border-gold-800/40 transition-colors disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4 text-gold-600" />
                    {isGeneratingStory ? 'Synthesizing...' : 'Generate Story'}
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2 text-xs">
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                    {isCopied ? 'Link Copied' : 'Share Memory'}
                  </button>

                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Delete Confirmation */}
        <ConfirmDialog
          isOpen={showDeleteConfirm}
          title="Delete Memory"
          message={`Are you sure you want to remove "${selectedMemory.title}" from the digital archive? This action cannot be undone.`}
          confirmLabel="Delete Memory"
          isDestructive={true}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      </div>
    </AnimatePresence>
  );
};
