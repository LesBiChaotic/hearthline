import React from 'react';
import { Legend, Town } from '../../types';
import { Check, X } from 'lucide-react';

interface TagMatrixProps {
  legends: Legend[];
  towns: Town[];
}

export const TagMatrix: React.FC<TagMatrixProps> = ({ legends, towns }) => {
  // Aggregate all unique tags
  const allTags = Array.from(new Set(legends.flatMap(l => l.tags)));

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 sm:p-6 shadow-subtle overflow-x-auto">
      <div className="mb-4">
        <h4 className="text-sm font-serif font-bold text-stone-900 dark:text-stone-100">
          Cross-Corpus Tag Distribution Matrix
        </h4>
        <p className="text-xs text-stone-500 mt-0.5">
          Map of morphological and behavioral attributes tagged across regional corpora.
        </p>
      </div>

      <table className="w-full text-left text-xs border-collapse min-w-[600px]">
        <thead>
          <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/50">
            <th className="p-2.5 font-mono uppercase tracking-wider text-stone-500">
              Attribute Tag
            </th>
            {legends.map(l => (
              <th key={l.id} className="p-2.5 font-medium text-stone-700 dark:text-stone-300 max-w-[120px] truncate" title={l.title}>
                {l.title.replace('The ', '')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100 dark:divide-stone-800/60">
          {allTags.map(tag => (
            <tr key={tag} className="hover:bg-stone-50 dark:hover:bg-stone-800/40 transition-colors">
              <td className="p-2.5 font-mono text-stone-900 dark:text-stone-100 font-semibold">
                #{tag}
              </td>
              {legends.map(l => {
                const hasTag = l.tags.includes(tag);
                return (
                  <td key={l.id} className="p-2.5 text-center">
                    {hasTag ? (
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold">
                        <Check size={12} />
                      </span>
                    ) : (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-stone-200 dark:bg-stone-800" />
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
