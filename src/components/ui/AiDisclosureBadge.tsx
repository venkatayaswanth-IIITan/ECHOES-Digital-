import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

interface AiDisclosureBadgeProps {
  variant?: 'pill' | 'banner' | 'compact';
  customText?: string;
  memoryCount?: number;
  className?: string;
}

export const AiDisclosureBadge: React.FC<AiDisclosureBadgeProps> = ({
  variant = 'pill',
  customText,
  memoryCount,
  className = '',
}) => {
  if (variant === 'banner') {
    return (
      <div className={`flex items-center justify-between gap-3 px-4 py-2.5 bg-sand-50/90 dark:bg-stone-900/90 border border-sand-200 dark:border-stone-800 rounded-xl text-xs text-stone-600 dark:text-stone-300 backdrop-blur-sm ${className}`}>
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-600 shrink-0" />
          <span>
            {customText || 'AI Memory Simulation grounded in user-preserved recordings, letters, and memories.'}
          </span>
        </div>
        {memoryCount !== undefined && (
          <span className="shrink-0 px-2 py-0.5 bg-sand-200/60 dark:bg-stone-800 rounded-full font-medium text-[11px] text-stone-700 dark:text-stone-300">
            Based on {memoryCount} memories
          </span>
        )}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-sand-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-sand-200 dark:border-stone-700 ${className}`}>
        <Sparkles className="w-3 h-3 text-gold-600" />
        {customText || 'AI Simulation'}
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-stone-100/90 dark:bg-stone-800/90 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700 shadow-sm ${className}`}>
      <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
      <span>{customText || 'AI Memory Simulation'}</span>
      {memoryCount !== undefined && (
        <span className="text-stone-400 dark:text-stone-500">• {memoryCount} memories</span>
      )}
    </div>
  );
};
