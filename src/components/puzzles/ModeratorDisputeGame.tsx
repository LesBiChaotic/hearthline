import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, ShieldAlert, Check } from 'lucide-react';

export const ModeratorDisputeGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [ticketChoices, setTicketChoices] = useState<Record<string, string>>({});
  const [revealedHints, setRevealedHints] = useState(0);

  const tickets = [
    {
      id: 't-1',
      title: 'Ticket #401: Ash River vs. Black Hollow Button Count',
      desc: 'User suggests auto-correcting Ash River\'s 6-button coat to match Black Hollow\'s 4 rivets.',
      correctAction: 'preserve',
      options: [
        { id: 'merge', label: 'Approve Auto-Merge (Standardize to 5 buttons)' },
        { id: 'preserve', label: 'Reject Auto-Merge (Maintain Contradictory Counts)' }
      ]
    },
    {
      id: 't-2',
      title: 'Ticket #402: Facial Sketch Deduplication',
      desc: 'User uploaded 3 contradictory facial sketches and requested vector interpolation.',
      correctAction: 'quarantine',
      options: [
        { id: 'interpolate', label: 'Generate Interpolated Face Mesh' },
        { id: 'quarantine', label: 'Quarantine Facial Data (Preserve Superposition)' }
      ]
    }
  ];

  const isSolved =
    (ticketChoices['t-1'] === 'preserve' && ticketChoices['t-2'] === 'quarantine') ||
    storyFlags.includes('FLAG_VARIANCE_PRESERVED');

  const handleSelect = (ticketId: string, actionId: string) => {
    playUiSound('pin');
    const next = { ...ticketChoices, [ticketId]: actionId };
    setTicketChoices(next);

    if (next['t-1'] === 'preserve' && next['t-2'] === 'quarantine') {
      playUiSound('success');
      addStoryFlag('FLAG_VARIANCE_PRESERVED');
      if (onSuccess) onSuccess();
    }
  };

  const handleAutoSolve = () => {
    setTicketChoices({ 't-1': 'preserve', 't-2': 'quarantine' });
    playUiSound('success');
    addStoryFlag('FLAG_VARIANCE_PRESERVED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Community Moderation & Variance Protection.',
    'Page Location: Moderation Queue & Guidelines.',
    'Method: For both tickets, choose the action that rejects standardization and protects discrepancy.',
    'Near-Answer: Ticket 1 = Reject Auto-Merge; Ticket 2 = Quarantine Facial Data.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 18 • STAGE 6
            </span>
            <span className="text-xs font-mono text-stone-500">
              MODERATOR DISPUTE CONSOLE
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Resolve Active Moderation Queue Tickets
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Act as lead moderator and select the actions that preserve regional variance.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            VARIANCE PRESERVED
          </div>
        )}
      </div>

      <div className="space-y-4 text-xs">
        {tickets.map(t => (
          <div key={t.id} className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-3">
            <div>
              <div className="font-bold text-stone-900 dark:text-stone-100 font-serif text-sm">{t.title}</div>
              <p className="text-stone-600 dark:text-stone-400 font-sans mt-0.5">{t.desc}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {t.options.map(opt => {
                const isSelected = ticketChoices[t.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelect(t.id, opt.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-bold shadow-sm'
                        : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-100'
                    }`}
                  >
                    <div>{opt.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Resolve Tickets (Variance Defense)
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_VARIANCE_PRESERVED
          </span>
        )}
      </div>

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
