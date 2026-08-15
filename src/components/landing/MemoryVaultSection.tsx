import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { MemoryType } from '../../types';
import { 
  Search, 
  Image as ImageIcon, 
  Video, 
  Headphones, 
  FileText, 
  ArrowUpRight, 
  Plus, 
  Tag 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const MemoryVaultSection: React.FC = () => {
  const { memories, setSelectedMemory, setIsUploadModalOpen } = useApp();
  const [activeType, setActiveType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = [
    { id: 'all', label: 'All Memories', icon: null },
    { id: 'photo', label: 'Photos', icon: ImageIcon },
    { id: 'video', label: 'Videos', icon: Video },
    { id: 'audio', label: 'Audio & Voice', icon: Headphones },
    { id: 'story', label: 'Stories', icon: FileText },
    { id: 'document', label: 'Documents', icon: FileText },
  ];

  const filteredMemories = useMemo(() => {
    return memories.filter((mem) => {
      const matchesType = activeType === 'all' || mem.type === activeType;
      const matchesQuery = 
        mem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mem.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mem.personaName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mem.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesType && matchesQuery;
    });
  }, [memories, activeType, searchQuery]);

  return (
    <section id="memories" className="py-28 bg-background dark:bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-700 dark:text-gold-400">
              Living Archive
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-50 mt-2 mb-3">
              Every photograph has a story.
            </h2>
            <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base max-w-xl">
              Search, filter, and explore preserved photographs, spoken voice notes, handwritten recipes, and foundational life memories.
            </p>
          </div>

          {/* Preserve Memory CTA */}
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="self-start md:self-auto flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Preserve New Memory</span>
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-200 dark:border-stone-800">
          
          {/* Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeType === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveType(tab.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                      : 'bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search memories, people, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
            />
          </div>
        </div>

        {/* Masonry / Grid Gallery */}
        {filteredMemories.length === 0 ? (
          <div className="text-center py-20 bg-stone-50 dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800">
            <p className="text-stone-500 text-sm">No memories found matching your search.</p>
            <button
              onClick={() => {
                setActiveType('all');
                setSearchQuery('');
              }}
              className="mt-3 text-xs text-gold-700 font-semibold hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMemories.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => setSelectedMemory(memory)}
                className="group relative bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury border border-stone-200/80 dark:border-stone-800 cursor-pointer editorial-card flex flex-col justify-between"
              >
                <div>
                  {/* Media Cover */}
                  <div className="relative h-56 overflow-hidden bg-stone-950">
                    <img
                      src={memory.mediaUrl}
                      alt={memory.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    
                    {/* Hover overlay with 'Open Memory' */}
                    <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                      <span className="px-4 py-2 rounded-full bg-white text-stone-950 text-xs font-semibold shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        Open Memory <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* Tag badge top left */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-900/80 backdrop-blur-md text-[10px] font-medium text-gold-300 border border-stone-700/60 uppercase tracking-wider">
                      {memory.category}
                    </div>

                    {/* Year badge top right */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-stone-900/80 backdrop-blur-md text-[10px] font-mono font-semibold text-white">
                      {memory.year}
                    </div>
                  </div>

                  {/* Content body */}
                  <div className="p-5">
                    <div className="text-[11px] text-stone-500 dark:text-stone-400 mb-1 flex items-center justify-between">
                      <span>{memory.personaName}</span>
                      <span>{memory.date}</span>
                    </div>

                    <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 dark:group-hover:text-gold-400 transition-colors line-clamp-1">
                      {memory.title}
                    </h3>

                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 line-clamp-2 leading-relaxed">
                      {memory.description}
                    </p>
                  </div>
                </div>

                {/* Footer tags */}
                <div className="px-5 pb-4 pt-1 flex flex-wrap gap-1 border-t border-stone-100 dark:border-stone-800">
                  {memory.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] text-stone-500 bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
