import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  MessageSquare, 
  Mic, 
  Archive, 
  Calendar, 
  BookOpen, 
  Plus, 
  Sparkles, 
  Heart, 
  MapPin, 
  Music, 
  Quote, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { AiDisclosureBadge } from '../components/ui/AiDisclosureBadge';

export const PersonProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    getPersonaById, 
    getMemoriesByPersona, 
    getTimelineByPersona, 
    stories, 
    setSelectedMemory, 
    setIsUploadModalOpen 
  } = useApp();

  const person = getPersonaById(id || '') || getPersonaById('persona-1');
  const [activeTab, setActiveTab] = useState<'overview' | 'memories' | 'timeline' | 'stories'>('overview');

  if (!person) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-serif font-bold">Person not found</h2>
        <button onClick={() => navigate('/people')} className="mt-4 text-xs text-gold-700 underline">
          Return to People
        </button>
      </div>
    );
  }

  const personMemories = getMemoriesByPersona(person.id);
  const personTimeline = getTimelineByPersona(person.id);
  const personStories = stories.filter((s) => s.personaId === person.id);

  const photoCount = personMemories.filter((m) => m.type === 'photo').length;
  const audioCount = personMemories.filter((m) => m.type === 'audio').length;

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Back Button */}
      <button
        onClick={() => navigate('/people')}
        className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" /> Back to My People
      </button>

      {/* Hero Profile Header */}
      <div className="relative rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-luxury overflow-hidden">
        
        {/* Cover banner */}
        <div className="h-48 sm:h-64 bg-stone-950 relative overflow-hidden">
          <img
            src={person.coverImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'}
            alt="Cover"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
          
          <div className="absolute top-4 right-4">
            <AiDisclosureBadge variant="compact" customText="AI Memory Persona" />
          </div>
        </div>

        {/* Profile Content Details */}
        <div className="p-6 sm:p-8 pt-0 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 -mt-16 sm:-mt-20 mb-6">
            
            {/* Avatar & Name */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5 text-center sm:text-left">
              <div className="relative w-32 h-32 rounded-3xl p-1 bg-white dark:bg-stone-900 shadow-luxury">
                <img
                  src={person.avatar}
                  alt={person.name}
                  className="w-full h-full rounded-[22px] object-cover"
                />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-gold-700 dark:text-gold-400">
                  {person.relationship}
                </span>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
                  {person.name}
                </h1>
                <p className="text-xs text-stone-500 font-mono mt-0.5">
                  {person.birthYear} – {person.passingYear || 'Present'}
                </p>
              </div>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
              <button
                onClick={() => navigate(`/people/${person.id}/chat`)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm transition-all active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Talk with Simulation</span>
              </button>

              <button
                onClick={() => navigate(`/people/${person.id}/voice`)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-stone-800 dark:text-stone-200 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 transition-colors"
              >
                <Mic className="w-4 h-4 text-gold-600" />
                <span>Voice Studio</span>
              </button>

              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-stone-800 dark:text-stone-200 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-50"
              >
                <Plus className="w-4 h-4" />
                <span>Add Memory</span>
              </button>
            </div>

          </div>

          {/* Biography and Tagline */}
          <div className="max-w-3xl space-y-3 pt-2">
            <p className="text-sm text-stone-800 dark:text-stone-200 font-serif italic text-base leading-relaxed">
              "{person.tagline}"
            </p>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {person.biography}
            </p>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-stone-100 dark:border-stone-800 text-center">
            <div className="p-3 rounded-2xl bg-sand-50/60 dark:bg-stone-800/50">
              <span className="block text-xl font-serif font-bold text-gold-700 dark:text-gold-400">
                {person.memoryCount}
              </span>
              <span className="text-[11px] text-stone-500">Preserved Memories</span>
            </div>
            <div className="p-3 rounded-2xl bg-sand-50/60 dark:bg-stone-800/50">
              <span className="block text-xl font-serif font-bold text-gold-700 dark:text-gold-400">
                {photoCount}
              </span>
              <span className="text-[11px] text-stone-500">Photographs</span>
            </div>
            <div className="p-3 rounded-2xl bg-sand-50/60 dark:bg-stone-800/50">
              <span className="block text-xl font-serif font-bold text-gold-700 dark:text-gold-400">
                {personStories.length}
              </span>
              <span className="text-[11px] text-stone-500">Editorial Stories</span>
            </div>
            <div className="p-3 rounded-2xl bg-sand-50/60 dark:bg-stone-800/50">
              <span className="block text-xl font-serif font-bold text-gold-700 dark:text-gold-400">
                {person.conversationCount}
              </span>
              <span className="text-[11px] text-stone-500">Simulated Dialogues</span>
            </div>
          </div>
        </div>

      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 dark:border-stone-800 pb-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'overview'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          Overview & Traits
        </button>
        <button
          onClick={() => setActiveTab('memories')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'memories'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          Memories ({personMemories.length})
        </button>
        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'timeline'
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
              : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
        >
          Timeline ({personTimeline.length})
        </button>
      </div>

      {/* Tab 1: Overview & Traits */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Personality & Wisdom (7 cols) */}
          <div className="md:col-span-7 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft space-y-4">
              <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Quote className="w-4 h-4 text-gold-600" />
                <span>Cherished Phrase & Beliefs</span>
              </h3>
              
              {person.favoriteThings.phrase && (
                <div className="p-4 rounded-2xl bg-sand-50/80 dark:bg-stone-800/80 font-serif italic text-sm text-stone-800 dark:text-stone-200 border-l-4 border-gold-400">
                  {person.favoriteThings.phrase}
                </div>
              )}

              <div className="space-y-2 pt-2 text-xs">
                <p className="text-stone-500">
                  <strong className="text-stone-700 dark:text-stone-300">Speaking Style: </strong>
                  {person.speakingStyle}
                </p>
                {person.favoriteThings.place && (
                  <p className="text-stone-500">
                    <strong className="text-stone-700 dark:text-stone-300">Favorite Sanctuary: </strong>
                    {person.favoriteThings.place}
                  </p>
                )}
                {person.favoriteThings.music && (
                  <p className="text-stone-500">
                    <strong className="text-stone-700 dark:text-stone-300">Favorite Music: </strong>
                    {person.favoriteThings.music}
                  </p>
                )}
              </div>
            </div>

            {/* Traits */}
            <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft">
              <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100 mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4 text-gold-600" />
                <span>Core Personality Traits</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {person.personalityTraits.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-full text-xs bg-sand-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Memory Preview (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
                Recent Memories
              </h3>
              <button
                onClick={() => setActiveTab('memories')}
                className="text-xs text-gold-700 dark:text-gold-400 font-semibold hover:underline"
              >
                View all
              </button>
            </div>

            <div className="space-y-3">
              {personMemories.slice(0, 3).map((mem) => (
                <div
                  key={mem.id}
                  onClick={() => setSelectedMemory(mem)}
                  className="p-3 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-medium cursor-pointer flex gap-3 group"
                >
                  <img
                    src={mem.mediaUrl}
                    alt={mem.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1 flex flex-col justify-center">
                    <span className="text-[9px] uppercase font-bold text-gold-700">{mem.category}</span>
                    <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate group-hover:text-gold-700">
                      {mem.title}
                    </h4>
                    <span className="text-[10px] text-stone-400">{mem.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Memories Grid */}
      {activeTab === 'memories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {personMemories.map((mem) => (
            <div
              key={mem.id}
              onClick={() => setSelectedMemory(mem)}
              className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-luxury cursor-pointer editorial-card"
            >
              <div className="relative h-44 rounded-xl overflow-hidden mb-3 bg-stone-950">
                <img
                  src={mem.mediaUrl}
                  alt={mem.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-stone-900/80 text-gold-300 text-[10px] uppercase font-bold">
                  {mem.category}
                </span>
              </div>
              <h4 className="text-sm font-serif font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
                {mem.title}
              </h4>
              <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                {mem.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Timeline */}
      {activeTab === 'timeline' && (
        <div className="space-y-4">
          {personTimeline.map((evt) => (
            <div
              key={evt.id}
              className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft flex items-start gap-4"
            >
              <div className="w-14 text-center shrink-0">
                <span className="font-mono text-lg font-bold text-gold-700 dark:text-gold-400">
                  {evt.year}
                </span>
              </div>
              <div className="flex-1">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-400">
                  {evt.category} • {evt.date}
                </span>
                <h4 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
                  {evt.title}
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 font-serif">
                  {evt.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
