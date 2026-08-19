import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, ShieldAlert, Check, Search } from 'lucide-react';

interface ModAction {
  id: string;
  year: string;
  moderatorHandle: string;
  action: string;
  isProtective: boolean;
}

const modLog: ModAction[] = [
  { id: 'act-1', year: '2002', moderatorHandle: 'crusk', action: 'Purged 41-legend composite thread after 5 reports matched sketch.', isProtective: true },
  { id: 'act-2', year: '2007', moderatorHandle: 'jpell', action: 'Attempted to restore unified SQL schema across 8 counties.', isProtective: false },
  { id: 'act-3', year: '2010', moderatorHandle: 'mod_01', action: 'Deleted the Nine-Day Thread and national body vector map.', isProtective: true },
  { id: 'act-4', year: '2016', moderatorHandle: 'archive_mireya', action: 'Blocked automatic tag unification following Celia Rusk\'s passing.', isProtective: true },
  { id: 'act-5', year: '2022', moderatorHandle: 'nadia_synthesis', action: 'Approved SYNTHESIS computational clustering workspace.', isProtective: false }
];

export const ModeratorAuditGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [selectedMod, setSelectedMod] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const isSolved = selectedMod === 'archive_mireya' || storyFlags.includes('FLAG_MODERATOR_AUDIT_SOLVED');

  const handleSelectMod = (handle: string) => {
    setSelectedMod(handle);
    if (handle === 'archive_mireya') {
      playUiSound('success');
      addStoryFlag('FLAG_MODERATOR_AUDIT_SOLVED');
      setFeedback('AUDIT COMPLETE: Mireya Solis (@archive_mireya) quietly blocked automated deduplication in 2017 to maintain the controlled contradiction protocol after Celia\'s death.');
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setFeedback('INCORRECT: Review the post-2016 moderation audit logs for the individual who blocked the SQL merge.');
    }
  };

  const hints = [
    'Category: Moderation System Audit & Founder History.',
    'Page Location: Lantern Board & 2017 Hearthline Moderation Records.',
    'Method: Identify which founder continued the Anti-Synthesis practice after Dr. Celia Rusk died in 2016.',
    'Near-Answer: Mireya Solis (@archive_mireya) quietly prevented aggressive deduplication.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 08 • STAGE 3
            </span>
            <span className="text-xs font-mono text-stone-500">
              MODERATION GRAPH AUDIT
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Identify the Protector of the Contradiction Firewall
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Audit the 2001–2022 moderation ledger. Who stepped in to prevent automated tag unification after Celia Rusk passed away in 2016?
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            AUDIT VERIFIED
          </div>
        )}
      </div>

      {/* Audit Log Timeline */}
      <div className="space-y-2 text-xs">
        {modLog.map(act => (
          <div
            key={act.id}
            className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
              act.isProtective
                ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/40'
                : 'bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800'
            }`}
          >
            <div className="flex items-center gap-2 font-mono text-[10px] text-stone-400">
              <span className="font-bold text-stone-900 dark:text-stone-100 font-sans">{act.year}</span>
              <span className="text-amber-700 dark:text-amber-400 font-bold">@{act.moderatorHandle}</span>
            </div>
            <div className="text-stone-700 dark:text-stone-300 font-sans flex-1 text-right sm:text-left">
              {act.action}
            </div>
          </div>
        ))}
      </div>

      {/* Target Moderator Candidate Selector */}
      <div className="space-y-2">
        <label className="block text-xs font-mono uppercase tracking-wider text-stone-500">
          Select the Identified Staff Member:
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {[
            { handle: 'archive_mireya', name: 'Mireya Solis' },
            { handle: 'jpell', name: 'Jonah Pell' },
            { handle: 'nadia_synthesis', name: 'Nadia Feren' },
            { handle: 'mod_imani', name: 'Imani Vey' }
          ].map(cand => (
            <button
              key={cand.handle}
              type="button"
              onClick={() => handleSelectMod(cand.handle)}
              className={`p-3 rounded-xl border text-center transition-all ${
                selectedMod === cand.handle
                  ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-100 font-bold shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 hover:bg-stone-100'
              }`}
            >
              <div className="font-bold">{cand.name}</div>
              <div className="text-[10px] font-mono text-stone-400">@{cand.handle}</div>
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div className={`p-4 rounded-xl text-xs font-mono leading-relaxed ${
          selectedMod === 'archive_mireya'
            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/50'
            : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-900/50'
        }`}>
          {feedback}
        </div>
      )}

      {/* 4-Tier Hints */}
      <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase text-stone-500 font-semibold flex items-center gap-1.5">
            <HelpCircle size={14} />
            Archival Hints ({revealedHints} / 4 Revealed)
          </span>
          {revealedHints < 4 && !isSolved && (
            <button
              type="button"
              onClick={() => {
                playUiSound('pin');
                setRevealedHints(prev => prev + 1);
              }}
              className="text-xs text-amber-700 dark:text-amber-400 hover:underline font-medium"
            >
              Reveal Hint #{revealedHints + 1}
            </button>
          )}
        </div>

        {revealedHints > 0 && (
          <div className="space-y-2">
            {hints.slice(0, revealedHints).map((h, i) => (
              <div key={i} className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300">
                <span className="font-mono text-amber-600 font-bold mr-2">HINT {i + 1}:</span>
                {h}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
