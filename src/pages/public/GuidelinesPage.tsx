import React from 'react';
import { ShieldCheck, MessageSquare, AlertTriangle } from 'lucide-react';

export const GuidelinesPage: React.FC = () => {
  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          COMMUNITY STANDARDS
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Community & Moderation Guidelines
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Rules for field discussion, respectful academic debate, and quarantine protocols.
        </p>
      </div>

      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-6 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <div className="space-y-2">
          <h2 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
            1. Respect for Informants & Living Communities
          </h2>
          <p>
            Field researchers must preserve informant anonymity when recording sensitive rural oral histories. Do not publish residential addresses or personal property boundaries without explicit consent.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
            2. Empirical Grounding in Discussion Rooms
          </h2>
          <p>
            Keep forum threads centered on reproducible evidence: cadastre maps, acoustic spectrograms, ledger citations, and calibrated thermal imagery. Avoid unsubstantiated sensationalism.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
            3. Automated Quarantine Triggers
          </h2>
          <p>
            Submissions attempting autonomous vector face synthesis or unauthorized boundary realignment are subject to immediate automated quarantine by the moderation guard system.
          </p>
        </div>
      </div>
    </div>
  );
};
