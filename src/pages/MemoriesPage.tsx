import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MemoryType, MemoryCategory } from '../types';
import { 
  Search, 
  Plus, 
  Image as ImageIcon, 
  Video, 
  Headphones, 
  FileText, 
  Filter, 
  Calendar, 
  Tag, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export const MemoriesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { memories, personas, setSelectedMemory, setIsUploadModalOpen } = useApp();

  const queryParamSearch = searchParams.get('search') || '';
  const queryParamPerson = searchParams.get('person') || 'all';

  const [search, setSearch] = useState(queryParamSearch);
  const [selectedPerson, setSelectedPerson] = useState(queryParamPerson);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'year'>('newest');

  const filteredMemories = useMemo(() => {
    return memories
      .filter((mem) => {
        const matchesPerson = selectedPerson === 'all' || mem.personaId === selectedPerson;
        const matchesType = selectedType === 'all' || mem.type === selectedType;
        const matchesCategory = selectedCategory === 'all' || mem.category === selectedCategory;
        const matchesSearch =
          mem.title.toLowerCase().includes(search.toLowerCase()) ||
          mem.description.toLowerCase().includes(search.toLowerCase()) ||
          mem.personaName.toLowerCase().includes(search.toLowerCase()) ||
          mem.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

        return matchesPerson && matchesType && matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'year') return b.year - a.year;
        if (sortBy === 'oldest') return a.year - b.year;
        return 0; // default order
      });
  }, [memories, selectedPerson, selectedType, selectedCategory, search, sortBy]);

  const categories: MemoryCategory[] = [
    'Childhood',
    'Family',
    'Life Journey',
    'Career',
    'Letters',
    'Milestone',
    'Everyday Joy',
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Digital Legacy Vault</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
            Memory Archive
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Preserved photographs, audio recordings, letters, and foundational moments.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="self-start sm:self-auto flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Memory</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft space-y-4">
        
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search all memories by title, description, location, tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-500/40"
          />
        </div>

        {/* Dropdowns row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {/* Person selector */}
          <div>
            <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
              Person
            </label>
            <select
              value={selectedPerson}
              onChange={(e) => setSelectedPerson(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-800 dark:text-stone-200 font-medium"
            >
              <option value="all">All People</option>
              {personas.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Type selector */}
          <div>
            <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
              Format Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-800 dark:text-stone-200 font-medium"
            >
              <option value="all">All Formats</option>
              <option value="photo">Photos</option>
              <option value="audio">Voice / Audio</option>
              <option value="video">Videos</option>
              <option value="story">Stories</option>
              <option value="document">Documents</option>
            </select>
          </div>

          {/* Category selector */}
          <div>
            <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-800 dark:text-stone-200 font-medium"
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Sort selector */}
          <div>
            <label className="block text-[11px] font-semibold text-stone-500 uppercase tracking-wider mb-1">
              Chronology
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-800 dark:text-stone-200 font-medium"
            >
              <option value="newest">Recent First</option>
              <option value="year">By Historical Year (Desc)</option>
              <option value="oldest">By Historical Year (Asc)</option>
            </select>
          </div>
        </div>

      </div>

      {/* Grid of memories */}
      <div>
        <div className="flex items-center justify-between mb-4 px-1 text-xs text-stone-500">
          <span>Showing {filteredMemories.length} preserved memories</span>
          {(search || selectedPerson !== 'all' || selectedType !== 'all' || selectedCategory !== 'all') && (
            <button
              onClick={() => {
                setSearch('');
                setSelectedPerson('all');
                setSelectedType('all');
                setSelectedCategory('all');
              }}
              className="text-gold-700 dark:text-gold-400 font-semibold hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredMemories.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800">
            <ImageIcon className="w-12 h-12 text-stone-400 mx-auto mb-3" />
            <h3 className="text-base font-serif font-bold text-stone-800 dark:text-stone-200">
              No memories match your query
            </h3>
            <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
              Try adjusting your search keywords, person filters, or upload a new memory.
            </p>
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="mt-4 px-4 py-2 rounded-full bg-gold-400 text-stone-950 font-semibold text-xs"
            >
              + Upload Memory
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMemories.map((mem) => (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedMemory(mem)}
                className="group bg-white dark:bg-stone-900 rounded-2xl overflow-hidden border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-luxury cursor-pointer editorial-card flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-stone-950">
                    <img
                      src={mem.mediaUrl}
                      alt={mem.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-stone-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3.5 py-1.5 rounded-full bg-white text-stone-950 text-xs font-semibold shadow-md flex items-center gap-1">
                        View Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-stone-900/80 backdrop-blur-md text-[10px] uppercase font-bold text-gold-300">
                      {mem.category}
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-stone-900/80 backdrop-blur-md text-[10px] font-mono font-bold text-white">
                      {mem.year}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
                      <span>{mem.personaName}</span>
                      <span>{mem.date}</span>
                    </div>

                    <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 transition-colors line-clamp-1">
                      {mem.title}
                    </h3>

                    <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 line-clamp-2 leading-relaxed">
                      {mem.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-1 flex flex-wrap gap-1 border-t border-stone-100 dark:border-stone-800">
                  {mem.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] text-stone-500 bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded-full"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
