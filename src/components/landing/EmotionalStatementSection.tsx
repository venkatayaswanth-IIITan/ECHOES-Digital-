import React from 'react';
import { motion } from 'framer-motion';

export const EmotionalStatementSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 relative bg-stone-900 text-stone-100 overflow-hidden border-y border-stone-800">
      {/* Editorial background texture & image overlay */}
      <div className="absolute inset-0 opacity-15">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80"
          alt="Ocean sunset memory"
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold">
            Preserving What Matters
          </span>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light tracking-tight leading-[1.15]">
            People leave us.{' '}
            <span className="font-serif italic text-gold-300 block font-normal mt-2">
              Their stories don't have to.
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-xl text-stone-300 font-light leading-relaxed">
            Photographs capture a moment. Stories preserve a life. ECHOES brings memories together into a digital archive designed to keep those stories accessible.
          </p>

          <div className="pt-4 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold-400" />
            <span className="text-xs font-serif italic text-gold-400">ECHOES ARCHIVE</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold-400" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
