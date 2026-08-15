import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  User, 
  Tag, 
  Sparkles, 
  PlusCircle, 
  Share2, 
  Trash2, 
  Headphones, 
  Check, 
  BookOpen 
} from 'lucide-react';
import { AudioWaveformVisualizer } from '../components/ui/AudioWaveformVisualizer';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';

export const MemoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { memories, deleteMemory, addTimelineEvent, generateStoryFromMemory, addToast, getPersonaById } = useApp();

  const memory = memories.find((m) => m.id === id) || memories[0];
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  if (!memory) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-serif font-bold">Memory not found</h2>
        <button onClick={() => navigate('/memories')} className="mt-4 text-xs text-gold-700 underline">
          Return to Vault
        </button>
      </div>
    );
  }

  const persona = getPersonaById(memory.personaId);
  const relatedMemories = memories.filter((m) => m.personaId === memory.personaId && m.id !== memory.id);

  const handleAddToTimeline = () => {
    addTimelineEvent({
      personaId: memory.personaId,
      personaName: memory.personaName,
      year: memory.year,
      date: memory.date,
      title: memory.title,
      description: memory.description,
      category: memory.category,
      image: memory.mediaUrl,
      memoryIds: [memory.id],
    });
  };

  const handleGenerateStory = async () => {
    setIsGeneratingStory(true);
    try {
      await generateStoryFromMemory(memory.id, `Memories of ${memory.title}`);
      navigate('/stories');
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
    deleteMemory(memory.id);
    navigate('/memories');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Back button */}
      <button
        onClick={() => navigate('/memories')}
        className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Memories Vault
      </button>

      {/* Main card */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-200/80 dark:border-stone-800 shadow-luxury overflow-hidden">
        
        {/* Media showcase */}
        <div className="bg-stone-950 min-h-[360px] max-h-[500px] flex items-center justify-center relative overflow-hidden">
          {memory.type === 'audio' ? (
            <div className="w-full max-w-lg p-8">
              <AudioWaveformVisualizer duration={memory.audioDuration || '3:45'} voiceName={memory.personaName} />
            </div>
          ) : (
            <img
              src={memory.mediaUrl}
              alt={memory.title}
              className="max-h-[500px] w-full object-contain"
            />
          )}

          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-900/80 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-gold-300">
            {memory.category} • {memory.year}
          </div>
        </div>

        {/* Content area */}
        <div className="p-6 sm:p-10 space-y-6">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
            <div>
              <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
                <span>{memory.date}</span>
                <span>•</span>
                <Link to={`/people/${memory.personaId}`} className="text-gold-700 dark:text-gold-400 font-semibold hover:underline">
                  {memory.personaName}
                </Link>
                {memory.location && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {memory.location}
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
                {memory.title}
              </h1>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleAddToTimeline}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-800 dark:text-stone-200 transition-colors flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4 text-gold-600" />
                <span>Add to Timeline</span>
              </button>

              <button
                onClick={handleGenerateStory}
                disabled={isGeneratingStory}
                className="px-4 py-2 rounded-xl text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isGeneratingStory ? 'Synthesizing...' : 'Generate Story'}</span>
              </button>

              <button
                onClick={handleShare}
                className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-50 text-stone-600 dark:text-stone-400"
                title="Share"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Description & Narrative */}
          <div className="space-y-4 max-w-3xl">
            <p className="text-base text-stone-800 dark:text-stone-200 font-serif leading-relaxed">
              {memory.description}
            </p>

            {memory.fullStory && (
              <div className="p-6 rounded-2xl bg-sand-50 dark:bg-stone-800/80 border border-sand-200 dark:border-stone-700 font-serif italic text-stone-700 dark:text-stone-300 leading-relaxed">
                "{memory.fullStory}"
              </div>
            )}
          </div>

          {/* Tags */}
          {memory.tags.length > 0 && (
            <div className="pt-4 flex flex-wrap gap-2">
              {memory.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Related memories from same persona */}
      {relatedMemories.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50">
            More Memories of {memory.personaName}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedMemories.slice(0, 3).map((rel) => (
              <div
                key={rel.id}
                onClick={() => navigate(`/memories/${rel.id}`)}
                className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-soft cursor-pointer hover:shadow-medium transition-all"
              >
                <img
                  src={rel.mediaUrl}
                  alt={rel.title}
                  className="w-full h-32 rounded-xl object-cover mb-2"
                />
                <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
                  {rel.title}
                </h4>
                <p className="text-[11px] text-stone-500">{rel.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Delete Memory"
        message={`Are you sure you want to permanently delete "${memory.title}" from your memory vault?`}
        confirmLabel="Delete Memory"
        isDestructive={true}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />

    </div>
  );
};
