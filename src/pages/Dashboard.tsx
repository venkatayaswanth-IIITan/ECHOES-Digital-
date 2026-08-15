import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Plus, 
  Users, 
  Archive, 
  MessageSquare, 
  Calendar, 
  BookOpen, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  Heart, 
  Mic, 
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AiDisclosureBadge } from '../components/ui/AiDisclosureBadge';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { 
    personas, 
    memories, 
    conversations, 
    timelineEvents, 
    setSelectedMemory, 
    setIsUploadModalOpen,
    settings 
  } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const totalPhotos = memories.filter((m) => m.type === 'photo').length;
  const totalAudio = memories.filter((m) => m.type === 'audio').length;
  const totalStories = memories.filter((m) => m.type === 'story').length;

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Top Banner / Welcome */}
      <div className="relative p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-sand-100/90 via-white to-sand-50/50 dark:from-stone-900 dark:via-stone-900/90 dark:to-stone-950 border border-sand-200 dark:border-stone-800 shadow-soft overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-gold-300/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-800 dark:text-gold-400 mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Digital Legacy Vault</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-50 leading-tight">
            {getGreeting()}, {settings.name.split(' ')[0]}.
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 mt-2 font-serif italic">
            “Continue exploring the memories you've preserved.”
          </p>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <button
              onClick={() => navigate('/people/create')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create Person</span>
            </button>

            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-stone-800 dark:text-stone-200 bg-white dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 shadow-sm transition-all"
            >
              <Plus className="w-4 h-4 text-gold-600" />
              <span>Add Memory</span>
            </button>

            <button
              onClick={() => navigate(`/people/${personas[0]?.id || 'persona-1'}/chat`)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-stone-700 dark:text-stone-300 bg-sand-50 dark:bg-stone-800/60 hover:bg-sand-100 border border-sand-200 dark:border-stone-700 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-gold-600" />
              <span>Start Conversation</span>
            </button>
          </div>
        </div>
      </div>

      {/* Memory Statistics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Personas</span>
            <Users className="w-4 h-4 text-gold-600" />
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
            {personas.length}
          </div>
          <span className="text-[10px] text-stone-500 mt-1 block">Active AI simulations</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Memories</span>
            <Archive className="w-4 h-4 text-gold-600" />
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
            {memories.length}
          </div>
          <span className="text-[10px] text-stone-500 mt-1 block">
            {totalPhotos} photos, {totalAudio} audio
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Milestones</span>
            <Calendar className="w-4 h-4 text-gold-600" />
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
            {timelineEvents.length}
          </div>
          <span className="text-[10px] text-stone-500 mt-1 block">Spanning 1948 – 2026</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Conversations</span>
            <MessageSquare className="w-4 h-4 text-gold-600" />
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
            {conversations.length}
          </div>
          <span className="text-[10px] text-stone-500 mt-1 block">Memory-grounded chats</span>
        </div>
      </div>

      {/* Section: Recent People Cards */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-50">
              My People
            </h2>
            <p className="text-xs text-stone-500">
              Digital personas preserved with care and grounded in family memory
            </p>
          </div>

          <button
            onClick={() => navigate('/people')}
            className="text-xs font-semibold text-gold-700 dark:text-gold-400 hover:underline flex items-center gap-1"
          >
            View All ({personas.length}) <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {personas.map((person) => (
            <div
              key={person.id}
              className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-luxury transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={person.avatar}
                    alt={person.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-gold-400/40 shrink-0"
                  />
                  <div>
                    <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
                      {person.name}
                    </h3>
                    <p className="text-xs text-gold-700 dark:text-gold-400 font-serif italic">
                      {person.relationship}
                    </p>
                    <span className="text-[11px] text-stone-400 font-mono">
                      {person.birthYear} – {person.passingYear || 'Present'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed mb-4">
                  {person.biography}
                </p>

                <div className="flex items-center justify-between text-[11px] text-stone-500 pt-3 border-t border-stone-100 dark:border-stone-800">
                  <span>{person.memoryCount} Memories</span>
                  <span>{person.lastConversationAt}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-5">
                <button
                  onClick={() => navigate(`/people/${person.id}/chat`)}
                  className="py-2 text-center text-xs font-semibold rounded-xl bg-gold-400 hover:bg-gold-300 text-stone-950 transition-colors"
                >
                  Talk
                </button>
                <button
                  onClick={() => navigate(`/people/${person.id}`)}
                  className="py-2 text-center text-xs font-semibold rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-800 dark:text-stone-200 transition-colors"
                >
                  Profile
                </button>
                <button
                  onClick={() => navigate(`/memories?person=${person.id}`)}
                  className="py-2 text-center text-xs font-semibold rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-800 dark:text-stone-200 transition-colors"
                >
                  Memories
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid 2 Columns: Recent Memories & Recent Conversations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: Recent Memories (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50">
              Recent Memories
            </h3>
            <button
              onClick={() => navigate('/memories')}
              className="text-xs font-semibold text-gold-700 dark:text-gold-400 hover:underline flex items-center gap-1"
            >
              Explore Vault <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {memories.slice(0, 4).map((memory) => (
              <div
                key={memory.id}
                onClick={() => setSelectedMemory(memory)}
                className="group p-3 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-medium transition-all cursor-pointer flex gap-3"
              >
                <img
                  src={memory.mediaUrl}
                  alt={memory.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                  <div>
                    <span className="text-[9px] uppercase font-semibold text-gold-700 dark:text-gold-400 tracking-wider">
                      {memory.category}
                    </span>
                    <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 truncate group-hover:text-gold-700">
                      {memory.title}
                    </h4>
                    <p className="text-[11px] text-stone-500 line-clamp-1 mt-0.5">
                      {memory.description}
                    </p>
                  </div>
                  <span className="text-[10px] text-stone-400">{memory.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Recent AI Conversations (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50">
              Recent Conversations
            </h3>
            <span className="text-[11px] text-stone-400">AI Grounded</span>
          </div>

          <div className="space-y-3">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => navigate(`/people/${conv.personaId}/chat`)}
                className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-medium transition-all cursor-pointer flex items-start gap-3.5 group"
              >
                <img
                  src={conv.personaAvatar}
                  alt={conv.personaName}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-gold-400/30"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700">
                      {conv.personaName}
                    </h4>
                    <span className="text-[10px] text-stone-400">{conv.updatedAt}</span>
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 italic font-serif">
                    “{conv.lastMessage}”
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Timeline Highlights */}
      <div className="p-6 sm:p-8 rounded-3xl bg-sand-50/70 dark:bg-stone-900 border border-sand-200 dark:border-stone-800 shadow-soft">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50">
              Timeline Milestones
            </h3>
            <p className="text-xs text-stone-500">Significant chapters in preserved family lives</p>
          </div>
          <button
            onClick={() => navigate('/timeline')}
            className="text-xs font-semibold text-gold-700 dark:text-gold-400 hover:underline flex items-center gap-1"
          >
            Full Journey <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {timelineEvents.slice(0, 4).map((evt) => (
            <div
              key={evt.id}
              onClick={() => navigate('/timeline')}
              className="p-4 rounded-2xl bg-white dark:bg-stone-800/90 border border-stone-200 dark:border-stone-700 cursor-pointer hover:border-gold-400 transition-colors"
            >
              <span className="text-xs font-mono font-bold text-gold-700 dark:text-gold-400 block mb-1">
                {evt.year}
              </span>
              <h4 className="text-sm font-serif font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
                {evt.title}
              </h4>
              <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                {evt.description}
              </p>
              <span className="text-[10px] text-stone-400 mt-3 block">
                {evt.personaName}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
