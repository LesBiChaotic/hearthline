import React from 'react';
import { Link } from 'react-router-dom';
import { mockContributors } from '../../mockData/contributors';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import { Users, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export const ContributorsPage: React.FC = () => {
  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-purple-500/10 text-purple-800 dark:text-purple-300 font-bold">
          FIELD DIRECTORY
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Archival Researchers & Contributors
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Geologists, acoustic specialists, oral historians, and cadastre cartographers contributing to the Hearthline index.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockContributors.map(c => (
          <div
            key={c.id}
            className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle flex flex-col justify-between space-y-4 hover:border-amber-600/60 transition-all"
          >
            <div>
              <div className="flex items-center gap-3">
                <AvatarIcon
                  avatar={{
                    iconStyle: 'folk-seal',
                    faceOrSymbol: c.avatarUrl,
                    colors: { primary: '#be895b', secondary: '#341f17', background: '#f5f0e6' },
                    frame: 'circle',
                    background: 'solid',
                    badge: c.role,
                    expression: 'scholarly'
                  }}
                  size={48}
                />
                <div>
                  <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                    {c.name}
                  </h3>
                  <div className="text-xs font-mono text-stone-500">
                    @{c.handle}
                  </div>
                </div>
              </div>

              <div className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-400">
                {c.role}
              </div>

              <div className="text-xs text-stone-500 flex items-center gap-1 mt-1">
                <MapPin size={12} /> {c.location}
              </div>

              <p className="text-xs text-stone-600 dark:text-stone-400 mt-3 line-clamp-3 leading-relaxed">
                {c.bio}
              </p>

              <div className="mt-3 flex flex-wrap gap-1">
                {c.badges.map(b => (
                  <span
                    key={b}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
              <span className="text-xs font-mono text-stone-400">
                {c.postsCount} Contributions
              </span>
              <Link
                to={`/contributors/${c.id}`}
                className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                View Dossier <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
