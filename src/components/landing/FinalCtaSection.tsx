import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';

export const FinalCtaSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="py-28 sm:py-36 relative bg-stone-950 text-white overflow-hidden">
      {/* Cinematic subtle glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-gold-600/20 via-sand-400/10 to-transparent blur-[140px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-900 border border-stone-800 text-xs font-semibold uppercase tracking-widest text-gold-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Begin Your Digital Legacy</span>
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight leading-[1.1]">
            Preserve what matters.
          </h2>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-stone-300 font-serif italic leading-relaxed">
            “Because memories fade. Stories get forgotten. But the moments that shaped us deserve to be remembered.”
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm text-stone-950 bg-gold-400 hover:bg-gold-300 shadow-glow-gold transition-all active:scale-95 group"
            >
              <span>Create a Digital Memory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-7 py-4 rounded-full font-medium text-sm text-stone-300 hover:text-white bg-stone-900 hover:bg-stone-800 border border-stone-800 transition-colors"
            >
              Explore ECHOES
            </button>
          </div>

          <p className="text-xs text-stone-500 pt-6">
            Free forever for personal family archives. End-to-end encrypted & consent-governed.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
