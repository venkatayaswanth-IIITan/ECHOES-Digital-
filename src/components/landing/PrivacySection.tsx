import React from 'react';
import { motion } from 'framer-motion';
import { Lock, FileCheck, Eye, Trash2, DownloadCloud, ShieldCheck } from 'lucide-react';

export const PrivacySection: React.FC = () => {
  const privacyCards = [
    {
      title: 'PRIVATE BY DEFAULT',
      description: 'You control who can access your memories. Your family archives are never sold, indexed by public search engines, or used to train third-party public models.',
      icon: Lock,
      badge: 'Zero Public Scraping',
    },
    {
      title: 'CONSENT FIRST',
      description: 'Digital personas should only be created with appropriate familial consent and authorization. We provide clear verification and ownership policies.',
      icon: FileCheck,
      badge: 'Ethical Grounding',
    },
    {
      title: 'TRANSPARENT AI',
      description: 'AI-generated interactions are clearly identified with persistent disclosure indicators so no user is misled into believing they are speaking with a living person.',
      icon: Eye,
      badge: 'Always Disclosed',
    },
    {
      title: 'DELETE ANYTIME',
      description: 'Remove memories, audio tracks, or entire personas whenever you choose. Deletion is instantaneous and irrevocable across all storage partitions.',
      icon: Trash2,
      badge: 'Complete Erasure',
    },
    {
      title: 'DATA CONTROL',
      description: 'Export your preserved photographs, audio transcripts, stories, and metadata into open, standard formats (JSON, MP3, JPEG) at any time.',
      icon: DownloadCloud,
      badge: 'Full Portability',
    },
  ];

  return (
    <section id="privacy" className="py-28 bg-sand-50/70 dark:bg-stone-900/60 relative border-t border-stone-200/80 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-emerald-200/80 dark:border-emerald-800/60">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Ethical Commitment</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 dark:text-stone-50 mb-5">
            Your memories belong to you.
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base leading-relaxed">
            We hold family legacy to the highest ethical standard. No advertisements, no data resale, and absolute privacy sovereignty.
          </p>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {privacyCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-soft hover:shadow-luxury transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-sand-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100">
                      <Icon className="w-5 h-5 text-gold-600" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gold-700 dark:text-gold-400 bg-gold-50 dark:bg-gold-950/40 px-2.5 py-1 rounded-full border border-gold-200/60 dark:border-gold-800/40">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100 tracking-wide mb-3">
                    {card.title}
                  </h3>

                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
