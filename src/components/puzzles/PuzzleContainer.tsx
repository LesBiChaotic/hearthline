import React, { useState } from 'react';
import { Puzzle } from '../../types';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { HelpCircle, CheckCircle2, XCircle, Sparkles, Key, Eye, EyeOff } from 'lucide-react';

interface PuzzleContainerProps {
  puzzle: Puzzle;
  onSuccess?: () => void;
}

export const PuzzleContainer: React.FC<PuzzleContainerProps> = ({
  puzzle,
  onSuccess
}) => {
  const { playUiSound } = useSound();
  const { solvePuzzle, storyFlags, solvedPuzzles } = useStoryArg();

  const [inputAnswer, setInputAnswer] = useState('');
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [isSolved, setIsSolved] = useState<boolean>(() => {
    return solvedPuzzles.includes(puzzle.id) || puzzle.rewardFlags.some(flag => storyFlags.includes(flag));
  });
  const [errorFeedback, setErrorFeedback] = useState(false);
  const [showAccessibleMode, setShowAccessibleMode] = useState(false);

  const normalize = (val: string, method: string) => {
    const raw = val.trim().toUpperCase();
    if (method === 'letters_only') {
      return raw.replace(/[^A-Z]/g, '');
    }
    if (method === 'letters_and_spaces') {
      return raw.replace(/[^A-Z\s]/g, '').replace(/\s+/g, ' ');
    }
    return raw;
  };

  const handleRevealNextHint = () => {
    if (revealedHints < 4) {
      playUiSound('pin');
      setRevealedHints(prev => prev + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = normalize(puzzle.solution, puzzle.normalizer);
    const provided = normalize(inputAnswer, puzzle.normalizer);

    if (expected === provided) {
      playUiSound('notify');
      setIsSolved(true);
      setErrorFeedback(false);
      solvePuzzle(puzzle.id);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 3000);
    }
  };

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation max-w-2xl mx-auto space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-semibold">
              FIELD CORRELATION PUZZLE
            </span>
            <span className="text-xs font-mono text-stone-500">
              STORY TIER {puzzle.storyTier}
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            {puzzle.title}
          </h3>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            SOLVED
          </div>
        )}
      </div>

      <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        {puzzle.description}
      </p>

      {/* Accessible Alternative Toggle */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowAccessibleMode(!showAccessibleMode)}
          className="text-[11px] text-stone-500 hover:text-amber-600 underline flex items-center gap-1"
        >
          {showAccessibleMode ? <EyeOff size={12} /> : <Eye size={12} />}
          {showAccessibleMode ? 'Hide Accessible Clue Mode' : 'Show Accessible Text Alternative'}
        </button>
      </div>

      {showAccessibleMode && (
        <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 space-y-2">
          <strong>Direct Accessible Description:</strong>
          <p>{puzzle.accessibleAlternative}</p>
        </div>
      )}

      {/* Submission Form */}
      {!isSolved ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              {puzzle.prompt}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputAnswer}
                onChange={e => setInputAnswer(e.target.value)}
                placeholder="Type your deciphered solution..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-mono text-xs sm:text-sm outline-none focus:border-amber-600"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors shadow-sm"
              >
                Verify Solution
              </button>
            </div>
          </div>

          {errorFeedback && (
            <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-800 dark:text-rose-300 text-xs flex items-center gap-2">
              <XCircle size={16} />
              <span>Incorrect cadence or string pattern. Consult revealed archival hints.</span>
            </div>
          )}
        </form>
      ) : (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs space-y-1">
          <div className="font-bold">Correlation Verified! Solution: {puzzle.solution}</div>
          <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
            Flags Granted: {puzzle.rewardFlags.join(', ')}
          </div>
        </div>
      )}

      {/* Progressive 4-Stage Hints System */}
      <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase text-stone-500 font-semibold flex items-center gap-1.5">
            <HelpCircle size={14} />
            Archival Hints ({revealedHints} / 4 Revealed)
          </span>
          {revealedHints < 4 && !isSolved && (
            <button
              type="button"
              onClick={handleRevealNextHint}
              className="text-xs text-amber-700 dark:text-amber-400 hover:underline font-medium"
            >
              Reveal Hint #{revealedHints + 1}
            </button>
          )}
        </div>

        {revealedHints > 0 && (
          <div className="space-y-2">
            {puzzle.hints.slice(0, revealedHints).map((hint, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 leading-relaxed font-sans"
              >
                <span className="font-mono text-amber-600 font-bold mr-2">HINT {idx + 1}:</span>
                {hint}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
