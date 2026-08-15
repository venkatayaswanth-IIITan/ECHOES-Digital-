import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Plus, 
  MessageSquare, 
  Archive, 
  Calendar, 
  Mic, 
  Sparkles, 
  Search, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AiDisclosureBadge } from '../components/ui/AiDisclosureBadge';

export const People: React.FC = () => {
  const navigate = useNavigate();
  const { personas } = useApp();
  const [search, setSearch] = useState('');

  const filteredPersonas = personas.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.relationship.toLowerCase().includes(search.toLowerCase()) ||
      p.personalityTraits.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400 mb-1">
            <Users className="w-4 h-4" />
            <span>Digital Preservations</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
            My People
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Digital memories of the people who matter to you.
          </p>
        </div>

        <button
          onClick={() => navigate('/people/create')}
          className="self-start sm:self-auto flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Create Digital Person</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, relationship, or trait..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-gold-500/40 shadow-sm"
          />
        </div>

        <AiDisclosureBadge variant="compact" customText="All personas are AI simulations" />
      </div>

      {/* Personas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPersonas.map((person, index) => (
          <motion.div
            key={person.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-luxury transition-all flex flex-col justify-between"
          >
            <div>
              {/* Top Persona Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <img
                    src={person.avatar}
                    alt={person.name}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-gold-400/40 shrink-0"
                  />
                  <div className="absolute -bottom-1.5 -right-1.5 p-1 rounded-full bg-gold-400 text-stone-950 shadow-sm">
                    <Sparkles className="w-3 h-3" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700 dark:text-gold-400 block">
                    {person.relationship}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 truncate">
                    {person.name}
                  </h3>
                  <p className="text-xs text-stone-500 font-mono mt-0.5">
                    {person.birthYear} – {person.passingYear || 'Present'}
                  </p>
                </div>
              </div>

              {/* Tagline / Bio preview */}
              <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed mb-4 font-serif">
                "{person.tagline || person.biography}"
              </p>

              {/* Traits */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {person.personalityTraits.slice(0, 3).map((trait, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] px-2.5 py-0.5 rounded-full bg-sand-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-medium"
                  >
                    {trait}
                  </span>
                ))}
              </div>

              {/* Memory stats */}
              <div className="grid grid-cols-2 gap-2 py-3 border-y border-stone-100 dark:border-stone-800 text-xs text-stone-500">
                <div>
                  <span className="font-semibold text-stone-800 dark:text-stone-200">
                    {person.memoryCount}
                  </span>{' '}
                  Preserved Memories
                </div>
                <div className="text-right">
                  <span className="text-[10px]">{person.lastConversationAt || 'Recent'}</span>
                </div>
              </div>
            </div>

            {/* Actions Toolbar */}
            <div className="space-y-2 mt-5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => navigate(`/people/${person.id}/chat`)}
                  className="py-2.5 px-3 rounded-xl bg-gold-400 hover:bg-gold-300 text-stone-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Talk</span>
                </button>

                <button
                  onClick={() => navigate(`/people/${person.id}/voice`)}
                  className="py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-800 dark:text-stone-200 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Mic className="w-3.5 h-3.5 text-gold-600" />
                  <span>Voice</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => navigate(`/memories?person=${person.id}`)}
                  className="py-2 px-3 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-50 text-stone-700 dark:text-stone-300 font-medium text-xs transition-colors text-center"
                >
                  Memories ({person.memoryCount})
                </button>

                <button
                  onClick={() => navigate(`/people/${person.id}`)}
                  className="py-2 px-3 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-50 text-stone-700 dark:text-stone-300 font-medium text-xs transition-colors text-center"
                >
                  View Profile
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};
