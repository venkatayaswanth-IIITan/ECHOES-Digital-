import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MemoryCategory } from '../types';
import { 
  BookOpen, 
  Sparkles, 
  Clock, 
  ArrowRight, 
  Search, 
  Plus, 
  Bookmark 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const StoriesPage: React.FC = () => {
  const { stories, personas, memories, setSelectedStory, generateStoryFromMemory } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedMemoryForStory, setSelectedMemoryForStory] = useState(memories[0]?.id || '');

  const categories: MemoryCategory[] = [
    'Childhood',
    'Family',
    'Life Journey',
    'Career',
    'Letters',
    'Everyday Joy',
  ];

  const filteredStories = stories.filter((s) => {
    const matchCategory = selectedCategory === 'all' || s.category === selectedCategory;
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      s.personaName.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleQuickGenerate = async () => {
    if (!selectedMemoryForStory) return;
    setIsGenerating(true);
    try {
      const newStory = await generateStoryFromMemory(selectedMemoryForStory);
      setSelectedStory(newStory);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400 mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Narrative Memorials</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
            Editorial Story Library
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Curated narratives synthesized from preserved audio, photographs, and letters.
          </p>
        </div>

        {/* Quick generate trigger */}
        <div className="flex items-center gap-2">
          <select
            value={selectedMemoryForStory}
            onChange={(e) => setSelectedMemoryForStory(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-800 dark:text-stone-200"
          >
            {memories.map((m) => (
              <option key={m.id} value={m.id}>
                Seed from: {m.title.slice(0, 25)}...
              </option>
            ))}
          </select>

          <button
            onClick={handleQuickGenerate}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm transition-all active:scale-95 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? 'Synthesizing...' : 'Generate Story'}</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 border border-stone-200 dark:border-stone-700'
            }`}
          >
            All Stories ({stories.length})
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === c
                  ? 'bg-gold-500 text-stone-950 shadow-sm'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 border border-stone-200 dark:border-stone-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
          />
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStories.map((story, idx) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            onClick={() => setSelectedStory(story)}
            className="group bg-white dark:bg-stone-900 rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-luxury cursor-pointer editorial-card flex flex-col justify-between"
          >
            <div>
              <div className="relative h-56 overflow-hidden bg-stone-950">
                <img
                  src={story.coverImage}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stone-900/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-gold-300 border border-stone-700/60">
                  {story.category}
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-stone-200">
                  <span>{story.personaName}</span>
                  <span className="flex items-center gap-1 font-mono text-[11px]">
                    <Clock className="w-3 h-3 text-gold-400" />
                    {story.readTime}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 dark:group-hover:text-gold-400 transition-colors line-clamp-2 leading-snug">
                  {story.title}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 line-clamp-3 leading-relaxed font-serif">
                  {story.subtitle || story.content[0]}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-1">
              <div className="flex items-center justify-between text-xs font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 pt-3 border-t border-stone-100 dark:border-stone-800 transition-colors">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> Read Narrative
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};
