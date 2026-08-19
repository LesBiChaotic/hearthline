import React from 'react';
import { Link } from 'react-router-dom';
import { History, MapPin, BookOpen, Clock, ArrowRight } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const historyItems = [
    { title: 'Greywake Watergate Dossier', type: 'Town', link: '/atlas/town/greywake', time: '10 minutes ago' },
    { title: 'The Man with the Folded Collar', type: 'Legend', link: '/legends/legend-man-folded-collar', time: '25 minutes ago' },
    { title: 'Pattern Lab: Multi-Legend Comparator', type: 'Pattern Lab', link: '/pattern-lab', time: '1 hour ago' },
    { title: 'Hydrophone Audio Transcription #01', type: 'Media', link: '/media/media-gw-audio-01', time: '2 hours ago' },
  ];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          LOCAL AUDIT TRAIL
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Archival Session History
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Recent records, map layers, and analysis runs accessed on this research terminal.
        </p>
      </div>

      <div className="space-y-3">
        {historyItems.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                {item.type}
              </span>
              <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 mt-1">
                {item.title}
              </h3>
              <div className="text-[10px] font-mono text-stone-400 mt-0.5">
                Accessed: {item.time}
              </div>
            </div>

            <Link
              to={item.link}
              className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors"
            >
              <ArrowRight size={15} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
