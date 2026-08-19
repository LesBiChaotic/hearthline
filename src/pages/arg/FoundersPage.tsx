import React from 'react';
import { Link } from 'react-router-dom';
import { mockArchiveItems } from '../../mockData/legacyArchives';
import { ArrowLeft, BookOpen } from 'lucide-react';

export const FoundersPage: React.FC = () => {
  const item = mockArchiveItems.find(a => a.era === 'founders') || mockArchiveItems[4];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-6">
      <Link
        to="/archive"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Archive Vault
      </Link>

      <div className="bg-[#fbf9f4] dark:bg-stone-900 border-2 border-[#ded8c4] dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-xl text-stone-900 dark:text-stone-100 space-y-6">
        <div className="border-b border-stone-300 dark:border-stone-800 pb-3">
          <span className="text-[10px] font-mono uppercase text-amber-800 dark:text-amber-400 font-bold">
            BOX 14-B • ITEM 7
          </span>
          <h2 className="text-xl font-serif font-bold mt-1">
            {item.title}
          </h2>
          <div className="text-xs text-stone-500 font-mono">
            Correspondent: Thaddeus Moore (Surveyor General) • {item.date}
          </div>
        </div>

        <div className="bg-white/70 dark:bg-stone-950/70 p-6 rounded-xl border border-stone-200 dark:border-stone-800 font-serif text-sm leading-relaxed whitespace-pre-line text-stone-800 dark:text-stone-200 shadow-inner">
          {item.textContent}
        </div>
      </div>
    </div>
  );
};
