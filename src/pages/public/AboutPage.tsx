import React from 'react';
import { Compass, BookOpen, Layers, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          DOCUMENTATION
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          About Hearthline
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          The Living Folklore Atlas and Archival Concordance platform.
        </p>
      </div>

      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-6 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <div>
          <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            Origins & Archival Mandate
          </h2>
          <p>
            Established in 2014 by independent researchers Dr. Sean Albright and Blythe Richmond, Hearthline began as an effort to digitize regional folklore across eight contiguous townships. The objective was straightforward: cross-reference 19th-century timber scalers' ledgers, county boundary dispute records, and oral testimonies to preserve rural cultural memory.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            The Concordance Principle
          </h2>
          <p>
            Standard folkloric methodology treats localized variations as narrative drift. Hearthline applies spatial cadastre modeling to these variations. In doing so, researchers noticed a recurring mathematical anomaly: independent oral descriptions from isolated valleys exhibited statistical agreement far exceeding chance.
          </p>
          <div className="p-4 my-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-amber-950 dark:text-amber-200 font-serif italic">
            "Agreement increases manifestation. Where two neighboring towns agree upon the boundary, the walker receives his form."
            <div className="text-[11px] font-mono font-normal not-italic text-stone-500 mt-1">
              — Thaddeus Moore, County Cadastre Surveyor (1899)
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            Platform Architecture (2026 Release)
          </h2>
          <p>
            The 2026 system functions as an integrated research station:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 mt-2">
            <li><strong>Folklore Atlas:</strong> Interactive coordinate mapping with layer filters.</li>
            <li><strong>Pattern Lab:</strong> Algorithmic concordance matrix and morphology synthesizer.</li>
            <li><strong>Multi-Era Archive:</strong> Historical snapshots preserving original digital BBS, forum, and imageboard formats.</li>
            <li><strong>Local Visitor Station:</strong> Fully client-side state preservation ensuring complete identity sovereignty.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
