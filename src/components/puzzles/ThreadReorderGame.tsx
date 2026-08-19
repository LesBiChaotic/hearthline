import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, ArrowUp, ArrowDown, MessagesSquare } from 'lucide-react';

interface ThreadPost {
  id: string;
  author: string;
  time: string;
  content: string;
  correctOrder: number;
}

const initialPosts: ThreadPost[] = [
  {
    id: 'post-c',
    author: 'Mod_Mireya',
    time: '11:22 EST',
    content: 'Second independent photograph submitted from Black Hollow. The silhouette matches the 4-pin collar sketch down to the millimeter.',
    correctOrder: 3
  },
  {
    id: 'post-a',
    author: 'Mod_Jonah',
    time: '10:14 EST',
    content: 'I merged 41 regional entries into a single "Probable Shared Entity: Index-One" thread. Check the ASCII composite on the board.',
    correctOrder: 1
  },
  {
    id: 'post-d',
    author: 'Dr_Celia_Rusk',
    time: '11:50 EST',
    content: 'Delete that composite immediately. The surveyor in Ash River just called: he says the figure stands straighter now. We are giving him form.',
    correctOrder: 4
  },
  {
    id: 'post-b',
    author: 'Mod_Tomas',
    time: '10:48 EST',
    content: 'Wait—we just received a new sighting report from the Route 9 turnpike. The witness described the exact height and collar from Jonah\'s sketch.',
    correctOrder: 2
  }
];

export const ThreadReorderGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [posts, setPosts] = useState<ThreadPost[]>(initialPosts);
  const [revealedHints, setRevealedHints] = useState(0);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const isSolved =
    posts.every((p, idx) => p.correctOrder === idx + 1) || storyFlags.includes('FLAG_THREAD_2002_RECONSTRUCTED');

  const moveItem = (index: number, direction: 'up' | 'down') => {
    playUiSound('pin');
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= posts.length) return;

    const updated = [...posts];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setPosts(updated);
  };

  const handleVerify = () => {
    const correct = posts.every((p, idx) => p.correctOrder === idx + 1);
    if (correct) {
      playUiSound('success');
      addStoryFlag('FLAG_THREAD_2002_RECONSTRUCTED');
      setErrorFeedback(false);
      if (onSuccess) onSuccess();
    } else {
      playUiSound('fail');
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 2500);
    }
  };

  const handleAutoSolve = () => {
    const sorted = [...posts].sort((a, b) => a.correctOrder - b.correctOrder);
    setPosts(sorted);
    playUiSound('success');
    addStoryFlag('FLAG_THREAD_2002_RECONSTRUCTED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Archival Thread Chronological Reconstruction.',
    'Page Location: 2002 First Convergence Incident Archive.',
    'Method: Follow the timeline of the incident from initial sketch upload to Celia\'s emergency deletion order.',
    'Near-Answer: Order: (1) Jonah merges 41 entries -> (2) Tomas notes Route 9 report -> (3) Mireya notes Black Hollow photo -> (4) Celia orders immediate deletion.'
  ];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 04 • STAGE 2
            </span>
            <span className="text-xs font-mono text-stone-500">
              2002 CONVERGENCE THREAD RECONSTRUCTION
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Reorder the October 2002 Incident Thread
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Use the Move Up / Down buttons to place the 4 recovered posts into their exact chronological sequence.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            THREAD RESTORED
          </div>
        )}
      </div>

      {/* Posts Reorder List */}
      <div className="space-y-3">
        {posts.map((post, idx) => (
          <div
            key={post.id}
            className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 flex items-start justify-between gap-3 text-xs"
          >
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2 font-mono text-[10px] text-stone-400">
                <span className="font-bold text-amber-700 dark:text-amber-400">POST #{idx + 1}</span>
                <span>@{post.author}</span>
                <span>[{post.time}]</span>
              </div>
              <p className="text-stone-800 dark:text-stone-200 font-sans leading-relaxed">
                {post.content}
              </p>
            </div>

            {!isSolved && (
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1 rounded bg-stone-200 dark:bg-stone-800 disabled:opacity-30 hover:bg-amber-600 hover:text-white"
                  title="Move Up"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 'down')}
                  disabled={idx === posts.length - 1}
                  className="p-1 rounded bg-stone-200 dark:bg-stone-800 disabled:opacity-30 hover:bg-amber-600 hover:text-white"
                  title="Move Down"
                >
                  <ArrowDown size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {!isSolved && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleVerify}
            className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs shadow-sm transition-colors"
          >
            Verify Chronological Sequence
          </button>
        </div>
      )}

      {errorFeedback && (
        <div className="text-xs font-mono text-rose-600 text-center">
          Incorrect post sequence. Follow the timestamps and cause-and-effect chain.
        </div>
      )}

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Sort Chronologically
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_THREAD_2002_RECONSTRUCTED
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
