import React from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';

export const StoriesSection: React.FC = () => {
  const { stories, setSelectedStory } = useApp();

  // Pick 4 representative editorial stories
  const featuredStories = stories.slice(0, 4);

  return (
    <section id="stories" className="py-28 bg-background dark:bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-700 dark:text-gold-400">
            Editorial Heritage
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-50 mt-3 mb-5">
            Turn memories into stories.
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed">
            Our AI narrative engine weaves fragmented notes, photos, and voice memos into beautifully written family memoirs.
          </p>
        </div>

        {/* 4 Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelectedStory(story)}
              className="group bg-white dark:bg-stone-900 rounded-3xl overflow-hidden shadow-soft hover:shadow-luxury border border-stone-200/80 dark:border-stone-800 cursor-pointer editorial-card flex flex-col justify-between"
            >
              <div>
                {/* Story Cover */}
                <div className="relative h-60 overflow-hidden bg-stone-950">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-80" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-900/80 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-gold-300 border border-stone-700/60">
                    {story.category}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-stone-300 font-medium">
                    <span>{story.personaName}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gold-400" />
                      {story.readTime}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 dark:group-hover:text-gold-400 transition-colors line-clamp-2 leading-snug">
                    {story.title}
                  </h3>

                  <p className="text-xs text-stone-600 dark:text-stone-400 mt-3 line-clamp-3 leading-relaxed font-serif">
                    {story.subtitle || story.content[0]}
                  </p>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="px-6 pb-6 pt-2">
                <div className="flex items-center justify-between text-xs font-bold text-stone-900 dark:text-stone-100 group-hover:text-gold-700 dark:group-hover:text-gold-400 pt-3 border-t border-stone-100 dark:border-stone-800 transition-colors">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Read Story
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
