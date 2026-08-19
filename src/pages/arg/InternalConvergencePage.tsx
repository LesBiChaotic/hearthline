import React from 'react';
import { useStoryArg } from '../../context/StoryArgContext';
import { Sparkles, ShieldCheck, AlertTriangle } from 'lucide-react';

export const InternalConvergencePage: React.FC = () => {
  const { storyTier, storyFlags } = useStoryArg();

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold">
          CONVERGENCE THRESHOLD
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Spatial & Narrative Convergence Index
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Tracking the physical consequence of regional narrative agreement.
        </p>
      </div>

      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-6 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-amber-950 dark:text-amber-200 font-serif italic">
          "The horror of the Hollow Man is not that he hides in the dark; it is that we are building him out of our own desire for consistency."
        </div>

        <div className="space-y-2">
          <h2 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100">
            Convergence Mechanics
          </h2>
          <p>
            When neighboring communities share contradictory folklore, the entity remains abstract, diffuse, and unable to interact with physical matter. However, as folklorists, local historians, and researchers systematize these tales into uniform database entries, the mathematical ambiguity collapses, allowing the physical entity to materialize.
          </p>
        </div>
      </div>
    </div>
  );
};
