import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockContributors } from '../../mockData/contributors';
import { mockThreads } from '../../mockData/communityData';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import { Users, MapPin, Calendar, BookOpen, MessagesSquare, ArrowLeft } from 'lucide-react';

export const ContributorProfilePage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const contributor = mockContributors.find(c => c.id === userId) || mockContributors[0];
  const userThreads = mockThreads.filter(t => t.authorId === contributor.id);

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <Link
        to="/contributors"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Directory
      </Link>

      {/* Contributor Profile Card */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <AvatarIcon
            avatar={{
              iconStyle: 'folk-seal',
              faceOrSymbol: contributor.avatarUrl,
              colors: { primary: '#be895b', secondary: '#341f17', background: '#f5f0e6' },
              frame: 'circle',
              background: 'solid',
              badge: contributor.role,
              expression: 'scholarly'
            }}
            size={72}
          />
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100">
              {contributor.name}
            </h1>
            <div className="text-xs font-mono text-stone-500 mt-0.5">
              @{contributor.handle} • {contributor.role}
            </div>
            <div className="text-xs text-stone-400 flex items-center gap-3 mt-1.5">
              <span className="flex items-center gap-1"><MapPin size={12} /> {contributor.location}</span>
              <span className="flex items-center gap-1"><Calendar size={12} /> Joined {contributor.joinedDate}</span>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed pt-2">
          {contributor.bio}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {contributor.badges.map(b => (
            <span
              key={b}
              className="text-xs font-mono px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-medium"
            >
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* Authored Threads */}
      <div className="space-y-4">
        <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 flex items-center gap-2">
          <MessagesSquare size={20} className="text-amber-600" />
          Field Contributions & Authored Threads ({userThreads.length})
        </h3>
        <div className="space-y-3">
          {userThreads.map(th => (
            <Link
              key={th.id}
              to={`/community/thread/${th.id}`}
              className="block p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-colors"
            >
              <div className="text-xs font-mono text-stone-400 mb-1">
                ROOM: {th.roomId.toUpperCase()} • {th.createdAt}
              </div>
              <h4 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                {th.title}
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 mt-1">
                {th.excerpt}
              </p>
            </Link>
          ))}
          {userThreads.length === 0 && (
            <div className="p-6 text-center text-xs font-mono text-stone-400 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800">
              Archival contributions filed in regional field notebooks.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
