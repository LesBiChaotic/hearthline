import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import {
  User,
  Edit,
  Sparkles,
  MapPin,
  Calendar,
  BookOpen,
  ShieldCheck,
  Tag,
  Bookmark,
  Award,
  History,
  Eye,
  Archive,
  ArrowRight
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { visitor } = useAuthProfile();
  const { storyTier } = useStoryArg();
  const { playUiSound } = useSound();
  const [viewPublicMode, setViewPublicMode] = useState(false);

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

  const milestones = visitor.milestones || [];
  const followedItems = visitor.followedItems || [];
  const accountHistory = visitor.accountHistory || [];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <AvatarIcon avatar={visitor.avatar} size={76} />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
                {viewPublicMode ? 'PUBLIC CONTRIBUTOR VIEW' : 'LOCAL STATION RESEARCHER'}
              </span>
              <span className="text-xs font-mono text-stone-500">
                @{visitor.handle}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {visitor.displayName}
            </h1>
            <div className="text-xs text-stone-500 font-mono mt-0.5 flex flex-wrap gap-3">
              <span>Pronouns: {visitor.pronouns || 'they/them'}</span>
              <span>Region: {visitor.region || 'North Basin'}</span>
              <span>Joined: {visitor.createdAt.split('T')[0]}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playUiSound('pin');
              setViewPublicMode(!viewPublicMode);
            }}
            className={`px-3.5 py-2 rounded-xl border font-semibold text-xs flex items-center gap-1.5 transition-colors ${
              viewPublicMode
                ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                : 'border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
            }`}
          >
            <Eye size={14} /> {viewPublicMode ? 'Return to Private' : 'View Public Profile'}
          </button>
          <Link
            to="/profile/edit"
            className="px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-900 dark:text-stone-100 font-semibold text-xs flex items-center gap-1.5"
          >
            <Edit size={14} /> Edit Profile
          </Link>
          <Link
            to="/profile/avatar"
            className="px-3.5 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles size={14} /> Glyph
          </Link>
        </div>
      </div>

      {/* Story-Gated Historical Archive Echo (Non-Mutating) */}
      {storyTier >= 3 && (
        <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-800 dark:text-amber-300 font-bold">
            <Archive size={14} />
            <span>HISTORICAL ARCHIVAL MENTION DETECTED (1999 INDEX LOG)</span>
          </div>
          <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
            An unindexed 1999 relational database export contains an automated cross-reference tag mentioning <strong className="font-mono text-amber-700 dark:text-amber-400">@{visitor.handle}</strong> under <em>"prospective field correspondent"</em>. The archive appears to have recorded your handle twenty-seven years prior to account creation.
          </p>
        </div>
      )}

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

      {/* Followed Entities (Towns, Legends, Threads) */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
          <div className="flex items-center gap-2">
            <Bookmark size={16} className="text-amber-600" />
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
              Followed Corridors & Discussions ({followedItems.length})
            </h3>
          </div>
          <span className="text-xs font-mono text-stone-400">
            PERSONALIZED FEED WEIGHTS
          </span>
        </div>

        {followedItems.length === 0 ? (
          <p className="text-xs text-stone-400 py-3 italic">
            You haven't followed any towns, legends, or threads yet. Tap "Follow" on any township or discussion to receive regional telemetry on your Home feed.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {followedItems.map(item => (
              <div
                key={`${item.type}-${item.id}`}
                className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-stone-900 dark:text-stone-100">
                    {item.title}
                  </div>
                  <div className="text-[10px] font-mono text-stone-500 uppercase">
                    {item.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Light Milestones & Recognition */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
        <div className="flex items-center gap-2 border-b border-stone-100 dark:border-stone-800 pb-3">
          <Award size={16} className="text-amber-600" />
          <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
            Fieldwork Milestones
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {milestones.map(m => (
            <div
              key={m.id}
              className={`p-3 rounded-xl border text-xs space-y-1 transition-all ${
                m.unlockedAt
                  ? 'border-amber-600/40 bg-amber-50/40 dark:bg-amber-950/20'
                  : 'border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 opacity-70'
              }`}
            >
              <div className="font-bold text-stone-900 dark:text-stone-100 flex items-center justify-between">
                <span>{m.title}</span>
                {m.unlockedAt && (
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    UNLOCKED
                  </span>
                )}
              </div>
              <p className="text-[11px] text-stone-500 leading-tight">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Private Activity History */}
      {!viewPublicMode && (
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <div className="flex items-center gap-2 border-b border-stone-100 dark:border-stone-800 pb-3">
            <History size={16} className="text-amber-600" />
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
              Private Activity Log
            </h3>
          </div>

          <div className="space-y-3">
            {accountHistory.slice(0, 6).map(h => (
              <div
                key={h.id}
                className="flex items-start justify-between p-2.5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs"
              >
                <div>
                  <div className="font-semibold text-stone-900 dark:text-stone-100">
                    {h.title}
                  </div>
                  <div className="text-[11px] text-stone-500">
                    {h.description}
                  </div>
                </div>
                <span className="text-[10px] font-mono text-stone-400 whitespace-nowrap pl-3">
                  {h.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
