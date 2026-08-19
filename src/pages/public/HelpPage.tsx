import React from 'react';
import { HelpCircle, Search, Compass, BookOpen, Cpu, ShieldCheck } from 'lucide-react';

export const HelpPage: React.FC = () => {
  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          STATION SUPPORT
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Field Research Help Center
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Frequently asked questions, keyboard navigation shortcuts, and research station operations.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
            Station Shortcuts & Navigation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 flex justify-between items-center">
              <span className="text-stone-700 dark:text-stone-300">Global Search</span>
              <kbd className="px-2 py-1 rounded bg-stone-200 dark:bg-stone-800 font-mono text-stone-600 dark:text-stone-400">Ctrl + K / ⌘ + K</kbd>
            </div>
            <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 flex justify-between items-center">
              <span className="text-stone-700 dark:text-stone-300">Close Modals / Overlays</span>
              <kbd className="px-2 py-1 rounded bg-stone-200 dark:bg-stone-800 font-mono text-stone-600 dark:text-stone-400">Escape</kbd>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            <div>
              <h3 className="font-bold text-stone-900 dark:text-stone-100">
                How is my research profile stored?
              </h3>
              <p className="mt-0.5 text-stone-600 dark:text-stone-400">
                All visitor profiles, custom avatars, field notes, and pinned evidence are stored locally in your browser's IndexedDB and localStorage sandbox. No private credentials or personal data leave your device.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-stone-900 dark:text-stone-100">
                What does Story Access Mode do?
              </h3>
              <p className="mt-0.5 text-stone-600 dark:text-stone-400">
                Under Settings &gt; Story Access, you can toggle between <em>Spoiler-Free</em> (strict puzzle progression), <em>Lore Preview</em> (mid-tier access), and <em>Full Access</em> (unlocks all historical and internal routes for inspection without solving puzzles).
              </p>
            </div>

            <div>
              <h3 className="font-bold text-stone-900 dark:text-stone-100">
                Is audio required to solve puzzles?
              </h3>
              <p className="mt-0.5 text-stone-600 dark:text-stone-400">
                No. All audio files and hydrophone spectrograms include full written transcripts, timestamps, and accessible text alternatives. Sound is disabled by default.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
