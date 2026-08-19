import React from 'react';
import { Compass, BookOpen, Layers, ShieldCheck, HeartHandshake, History } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          ARCHIVAL DOCUMENTATION
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          About Hearthline
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          The Living Folklore Atlas & Archival Concordance platform.
        </p>
      </div>

      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-6 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <div>
          <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            Origins & Project Timeline (1997–2026)
          </h2>
          <p>
            Hearthline began in November 1997 as the <strong>Backroad Folklore Exchange</strong>, an email list and personal-page web ring founded by four researchers: folklorist Dr. Celia Rusk, systems librarian Jonah Pell, oral-history archivist Mireya Solis, and field photographer Ansel Blythe.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 mt-3">
            <li><strong>1999 — First Digital Index:</strong> Regional folklore manually tagged by county cadastre bounds.</li>
            <li><strong>2001 — Townmouth Forum:</strong> Community members began cross-referencing roadside entities, originating the warning: <em>"Every town has a hollow man. You just haven't worked out which story is his."</em></li>
            <li><strong>2002 — First Convergence Incident:</strong> Moderators merged 41 legends into a unified composite thread. Within six weeks, five new eyewitness accounts independently matched the composite down to button counts. The thread was purged.</li>
            <li><strong>2003 — Anti-Synthesis Protocols:</strong> Dr. Celia Rusk established the operational rule of variance retention: <em>"We are not cataloguing variations; we are maintaining them. Do not give it joints."</em></li>
            <li><strong>2004 — The Greywake Disappearance:</strong> Ansel Blythe disappeared while documenting the unindexed town of Greywake. His recovered contact sheets showed an entity gaining physical consistency frame by frame.</li>
            <li><strong>2007 — Lantern Board Era:</strong> Unwritten moderation rules enforced context preservation: no automated deduplication, no full-body composites.</li>
            <li><strong>2014 — Hearthline Web Launch:</strong> Modern open-access database founded under strict regional context guidelines.</li>
            <li><strong>2026 — SYNTHESIS Beta:</strong> Hearthline launches its computational pattern-discovery workspace to compare cross-regional lore.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            The Concordance Principle
          </h2>
          <p>
            Standard academic folklore treats localized variations as narrative drift. Hearthline’s research reveals that local differences serve as a protective dismemberment ritual. When databases harmonize conflicting descriptions, the entity gains anatomical resolution.
          </p>
          <div className="p-4 my-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-amber-950 dark:text-amber-200 font-serif italic">
            "A hundred villages telling a hundred mutually incompatible monster stories keeps the thing fragmented. Standardization gives it anatomy."
            <div className="text-[11px] font-mono font-normal not-italic text-stone-500 mt-1">
              — Dr. Celia Rusk, Lead Folklorist (1952–2016)
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            Public Platform Mission
          </h2>
          <p>
            Hearthline remains dedicated to open regional preservation:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 mt-2">
            <li>Preserving authentic oral history and municipal cadastre records.</li>
            <li>Protecting local dialect variance and witness contradictions.</li>
            <li>Empowering independent researchers with local storage sovereignty.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
