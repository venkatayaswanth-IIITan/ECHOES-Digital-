import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MemoryType, MemoryCategory } from '../../types';
import { 
  X, 
  UploadCloud, 
  Image as ImageIcon, 
  Video, 
  Headphones, 
  FileText, 
  Calendar, 
  MapPin, 
  User, 
  Tag, 
  Sparkles 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const UploadMemoryModal: React.FC = () => {
  const { isUploadModalOpen, setIsUploadModalOpen, personas, addMemory } = useApp();

  const [personaId, setPersonaId] = useState(personas[0]?.id || '');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<MemoryType>('photo');
  const [category, setCategory] = useState<MemoryCategory>('Family');
  const [date, setDate] = useState('June 14, 1995');
  const [year, setYear] = useState(1995);
  const [description, setDescription] = useState('');
  const [fullStory, setFullStory] = useState('');
  const [location, setLocation] = useState('');
  const [recordedBy, setRecordedBy] = useState('Family archive');
  const [tagsInput, setTagsInput] = useState('Family, Summer, Memories');
  const [mediaUrl, setMediaUrl] = useState('https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80');
  const [isUploading, setIsUploading] = useState(false);

  if (!isUploadModalOpen) return null;

  const samplePresets = [
    {
      title: 'Vintage Family Portrait',
      url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
      type: 'photo' as MemoryType,
      category: 'Family' as MemoryCategory,
    },
    {
      title: 'Summer Seaside Holiday',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      type: 'photo' as MemoryType,
      category: 'Everyday Joy' as MemoryCategory,
    },
    {
      title: 'Grandfather’s Voice Recording',
      url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80',
      type: 'audio' as MemoryType,
      category: 'Childhood' as MemoryCategory,
    },
    {
      title: 'Graduation Ceremony & Speech',
      url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      type: 'document' as MemoryType,
      category: 'Career' as MemoryCategory,
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsUploading(true);

    setTimeout(() => {
      const selectedPerson = personas.find((p) => p.id === personaId) || personas[0];
      const tags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);

      addMemory({
        personaId: selectedPerson.id,
        personaName: selectedPerson.name,
        title,
        type,
        category,
        date,
        year: Number(year) || new Date().getFullYear(),
        description,
        fullStory: fullStory || undefined,
        mediaUrl,
        location: location || undefined,
        recordedBy: recordedBy || undefined,
        tags,
        importance: 'high',
        audioDuration: type === 'audio' ? '3m 15s' : undefined,
      });

      setIsUploading(false);
      setIsUploadModalOpen(false);
    }, 700);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-2xl bg-white dark:bg-stone-900 rounded-3xl shadow-luxury border border-stone-200 dark:border-stone-800 overflow-hidden my-auto p-6 sm:p-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-stone-200 dark:border-stone-800">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span className="text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400">
                  Digital Archive Vault
                </span>
              </div>
              <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-50 mt-1">
                Preserve a New Memory
              </h3>
            </div>
            <button
              onClick={() => setIsUploadModalOpen(false)}
              className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Persona select */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                  Associated Person *
                </label>
                <select
                  value={personaId}
                  onChange={(e) => setPersonaId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                  required
                >
                  {personas.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.relationship})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                  Memory Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as MemoryCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                >
                  <option value="Childhood">Childhood</option>
                  <option value="Family">Family</option>
                  <option value="Life Journey">Life Journey</option>
                  <option value="Career">Career</option>
                  <option value="Letters">Letters</option>
                  <option value="Milestone">Milestone</option>
                  <option value="Everyday Joy">Everyday Joy</option>
                </select>
              </div>
            </div>

            {/* Title & Memory Type */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                  Memory Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Summer Vacation at the Lakehouse"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                  Format Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as MemoryType)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                >
                  <option value="photo">Photo</option>
                  <option value="audio">Voice / Audio</option>
                  <option value="video">Video</option>
                  <option value="story">Story</option>
                  <option value="document">Document / Letter</option>
                </select>
              </div>
            </div>

            {/* Quick preset selector */}
            <div>
              <label className="block text-[11px] font-medium text-stone-500 dark:text-stone-400 mb-1.5">
                Quick sample media presets (click to load):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {samplePresets.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setTitle(preset.title);
                      setMediaUrl(preset.url);
                      setType(preset.type);
                      setCategory(preset.category);
                    }}
                    className="p-2 text-left rounded-xl bg-stone-100 dark:bg-stone-800/80 hover:bg-gold-50 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 text-[11px] text-stone-800 dark:text-stone-200 transition-colors truncate"
                  >
                    {preset.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Media URL / Dropzone */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Media Asset Image / Recording URL
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={mediaUrl}
                  onChange={(e) => setMediaUrl(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
                />
                {mediaUrl && (
                  <img
                    src={mediaUrl}
                    alt="Preview"
                    className="w-10 h-10 rounded-lg object-cover border border-stone-300 dark:border-stone-700"
                  />
                )}
              </div>
            </div>

            {/* Date & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Approximate Date
                </label>
                <input
                  type="text"
                  placeholder="e.g. August 1989"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Year
                </label>
                <input
                  type="number"
                  placeholder="1989"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Location (optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mendocino Coast"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>
            </div>

            {/* Description & Full Story */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Short Description
              </label>
              <textarea
                rows={2}
                placeholder="What happened in this moment? Who was there?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="Family, Lakehouse, Summer, Childhood"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200 dark:border-stone-800">
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="px-4 py-2.5 text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="px-6 py-2.5 text-xs font-semibold text-stone-950 bg-gold-400 hover:bg-gold-300 rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
              >
                {isUploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-stone-900 border-t-transparent rounded-full animate-spin" />
                    Archiving Memory...
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-4 h-4" />
                    Preserve Memory
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
