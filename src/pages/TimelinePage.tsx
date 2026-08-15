import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, 
  Plus, 
  Sparkles, 
  Image as ImageIcon, 
  ArrowRight, 
  Filter 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const TimelinePage: React.FC = () => {
  const { timelineEvents, personas, setSelectedTimelineEvent, addTimelineEvent } = useApp();
  const [selectedPersona, setSelectedPersona] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAddingEvent, setIsAddingEvent] = useState(false);

  // New Event Form State
  const [newEvent, setNewEvent] = useState({
    personaId: personas[0]?.id || '',
    title: '',
    year: 1980,
    date: 'Spring 1980',
    description: '',
    category: 'Milestone',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80',
  });

  const filteredEvents = timelineEvents
    .filter((e) => {
      const matchPerson = selectedPersona === 'all' || e.personaId === selectedPersona;
      const matchCat = selectedCategory === 'all' || e.category === selectedCategory;
      return matchPerson && matchCat;
    })
    .sort((a, b) => a.year - b.year);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title.trim()) return;

    const person = personas.find((p) => p.id === newEvent.personaId) || personas[0];
    addTimelineEvent({
      personaId: person.id,
      personaName: person.name,
      year: Number(newEvent.year),
      date: newEvent.date,
      title: newEvent.title,
      description: newEvent.description,
      category: newEvent.category,
      image: newEvent.image || undefined,
      memoryIds: [],
    });

    setIsAddingEvent(false);
    setNewEvent({
      personaId: personas[0]?.id || '',
      title: '',
      year: 1980,
      date: 'Spring 1980',
      description: '',
      category: 'Milestone',
      image: '',
    });
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-gold-700 dark:text-gold-400 mb-1">
            <Calendar className="w-4 h-4" />
            <span>Chronological Heritage</span>
          </div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-50">
            Life Timelines
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Explore the milestones and life chapters preserved across family generations.
          </p>
        </div>

        <button
          onClick={() => setIsAddingEvent(!isAddingEvent)}
          className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-sm transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>{isAddingEvent ? 'Close Form' : 'Add Milestone Event'}</span>
        </button>
      </div>

      {/* Add Event Form Drawer */}
      {isAddingEvent && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="p-6 sm:p-8 rounded-3xl bg-sand-50/90 dark:bg-stone-900 border border-sand-200 dark:border-stone-800 shadow-luxury space-y-4"
        >
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-50">
            Add New Timeline Milestone
          </h3>

          <form onSubmit={handleCreateEvent} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Persona
                </label>
                <select
                  value={newEvent.personaId}
                  onChange={(e) => setNewEvent({ ...newEvent, personaId: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                >
                  {personas.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Year
                </label>
                <input
                  type="number"
                  value={newEvent.year}
                  onChange={(e) => setNewEvent({ ...newEvent, year: Number(e.target.value) })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Career, Milestone, Family..."
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Milestone Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g. First Family Trip to the Coast"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Photo URL (optional)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newEvent.image}
                  onChange={(e) => setNewEvent({ ...newEvent, image: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Narrative Description
              </label>
              <textarea
                rows={2}
                placeholder="What occurred during this milestone? Why is it meaningful?"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingEvent(false)}
                className="px-4 py-2 text-xs font-medium text-stone-600 dark:text-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-stone-950 bg-gold-400 hover:bg-gold-300 rounded-xl"
              >
                Save Milestone
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setSelectedPersona('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedPersona === 'all'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 shadow-sm'
                : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 border border-stone-200 dark:border-stone-700'
            }`}
          >
            All People ({timelineEvents.length})
          </button>

          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPersona(p.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedPersona === p.id
                  ? 'bg-gold-500 text-stone-950 shadow-sm'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-100 border border-stone-200 dark:border-stone-700'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Timeline Journey */}
      <div className="relative max-w-4xl mx-auto py-4">
        <div className="hidden md:block absolute left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-gold-400 via-stone-300 to-transparent dark:from-gold-600 dark:via-stone-800" />

        <div className="space-y-10">
          {filteredEvents.map((evt, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`flex flex-col md:flex-row items-center gap-6 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Event Card */}
                <div className="w-full md:w-1/2">
                  <div
                    onClick={() => setSelectedTimelineEvent(evt)}
                    className="p-6 bg-white dark:bg-stone-900 rounded-3xl border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-luxury cursor-pointer editorial-card"
                  >
                    {evt.image && (
                      <div className="h-44 rounded-2xl overflow-hidden mb-4 bg-stone-950">
                        <img
                          src={evt.image}
                          alt={evt.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                      <span className="font-semibold uppercase tracking-wider text-gold-700 dark:text-gold-400">
                        {evt.category}
                      </span>
                      <span>{evt.personaName}</span>
                    </div>

                    <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
                      {evt.title}
                    </h3>

                    <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed font-serif">
                      {evt.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-[11px] font-semibold text-gold-700 dark:text-gold-400">
                      <span>{evt.date}</span>
                      <span className="flex items-center gap-1">
                        View Details <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Central Year badge */}
                <div className="hidden md:flex items-center justify-center relative z-10">
                  <div className="px-3 py-1.5 rounded-full bg-gold-400 text-stone-950 font-mono font-bold text-xs shadow-md">
                    {evt.year}
                  </div>
                </div>

                {/* Empty spacer */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
