import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import { User, Edit, Sparkles, MapPin, Calendar, BookOpen, ShieldCheck, Tag } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { visitor } = useAuthProfile();

  if (!visitor) {
    return (
      <div className="py-12 px-4 text-center space-y-4">
        <h2 className="text-xl font-serif font-bold">No Local Profile Active</h2>
        <Link to="/login" className="px-4 py-2 rounded-xl bg-amber-700 text-white text-xs font-semibold">
          Sign In or Create Profile
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <AvatarIcon avatar={visitor.avatar} size={72} />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
                LOCAL STATION VISITOR
              </span>
              <span className="text-xs font-mono text-stone-500">
                @{visitor.handle}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {visitor.displayName}
            </h1>
            <div className="text-xs text-stone-500 font-mono mt-0.5 flex flex-wrap gap-3">
              <span>Pronouns: {visitor.pronouns || 'unspecified'}</span>
              <span>Region: {visitor.region || 'North Basin'}</span>
              <span>Joined: {visitor.createdAt.split('T')[0]}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            to="/profile/edit"
            className="px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-900 dark:text-stone-100 font-semibold text-xs flex items-center gap-1.5"
          >
            <Edit size={14} /> Edit Details
          </Link>
          <Link
            to="/profile/avatar"
            className="px-3.5 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles size={14} /> Customize Glyph
          </Link>
        </div>
      </div>

      {/* Research Methodology & Specializations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
            Archival Research Style
          </h3>
          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            {visitor.researchStyle}
          </p>
        </div>

        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-3">
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
            Field Specializations
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {visitor.interests.map(int => (
              <span
                key={int}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
              >
                #{int}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
