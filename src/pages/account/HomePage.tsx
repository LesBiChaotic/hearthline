import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSavedCollection } from '../../context/SavedCollectionContext';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import { mockLegends } from '../../mockData/legends';
import { mockTowns } from '../../mockData/towns';
import { mockSightings } from '../../mockData/sightings';
import { mockThreads } from '../../mockData/communityData';
import {
  Map,
  BookOpen,
  FileEdit,
  Cpu,
  Bookmark,
  Bell,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Radio,
  Clock,
  Compass,
  MessagesSquare,
  AlertCircle
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { visitor } = useAuthProfile();
  const { storyTier, unreadNotificationCount, notifications } = useStoryArg();
  const { savedItemIds } = useSavedCollection();

  const followedItems = visitor?.followedItems || [];
  const followedTownIds = followedItems.filter(i => i.type === 'town').map(i => i.id);

  // Sightings from followed towns or regional default
  const followedSightings = mockSightings.filter(s =>
    followedTownIds.length > 0 ? followedTownIds.includes(s.townId) : true
  ).slice(0, 3);

  const featuredLegend = mockLegends[0];
  const featuredThread = mockThreads[0];
  const continueReading = visitor?.continueReading;

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Welcome Station Banner */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <AvatarIcon avatar={visitor?.avatar} size={64} />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
                STATION ACTIVE
              </span>
              <span className="text-xs font-mono text-stone-500">
                REGION: {visitor?.region || 'North Basin'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              Welcome, {visitor?.displayName || 'Observer'}
            </h1>
            <p className="text-xs text-stone-500 font-mono mt-0.5">
              @{visitor?.handle || 'visitor'} • {visitor?.researchStyle || 'Archival Fieldwork'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/atlas"
            className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <Map size={15} /> Open Atlas
          </Link>
          <Link
            to="/field-notes"
            className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-semibold text-xs flex items-center gap-1.5"
          >
            <FileEdit size={15} /> Field Journal
          </Link>
        </div>
      </div>

      {/* Continue Reading / Research Memory Module */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 flex-shrink-0">
            <Clock size={20} />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-amber-800 dark:text-amber-300 font-bold">
              CONTINUE RESEARCH
            </div>
            <div className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 mt-0.5">
              {continueReading?.lastLegendTitle || continueReading?.lastArchiveTitle || featuredLegend.title}
            </div>
            <div className="text-xs text-stone-500">
              Pick up where you left off in your field dossier.
            </div>
          </div>
        </div>

        <Link
          to={
            continueReading?.lastLegendId
              ? `/legends/${continueReading.lastLegendId}`
              : continueReading?.lastArchiveId
              ? `/archive`
              : `/legends/${featuredLegend.id}`
          }
          className="px-4 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 text-xs font-semibold hover:border-amber-600 transition-colors self-start sm:self-auto flex items-center gap-1"
        >
          Resume Entry <ArrowRight size={14} />
        </Link>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link
          to="/atlas"
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all text-center space-y-2 group"
        >
          <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Map size={20} />
          </div>
          <div className="text-xs font-bold text-stone-900 dark:text-stone-100">Folklore Atlas</div>
          <div className="text-[10px] font-mono text-stone-500">{mockTowns.length} Towns</div>
        </Link>

        <Link
          to="/legends"
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all text-center space-y-2 group"
        >
          <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <BookOpen size={20} />
          </div>
          <div className="text-xs font-bold text-stone-900 dark:text-stone-100">Oral Legends</div>
          <div className="text-[10px] font-mono text-stone-500">{mockLegends.length} Recorded</div>
        </Link>

        <Link
          to="/pattern-lab"
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all text-center space-y-2 group"
        >
          <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Cpu size={20} />
          </div>
          <div className="text-xs font-bold text-stone-900 dark:text-stone-100">Pattern Lab</div>
          <div className="text-[10px] font-mono text-stone-500">Coherence Matrix</div>
        </Link>

        <Link
          to="/saved"
          className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all text-center space-y-2 group"
        >
          <div className="w-10 h-10 mx-auto rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Bookmark size={20} />
          </div>
          <div className="text-xs font-bold text-stone-900 dark:text-stone-100">Saved Archive</div>
          <div className="text-[10px] font-mono text-stone-500">{savedItemIds.length} Pinned Items</div>
        </Link>
      </div>

      {/* Main Content Grid: Followed Dispatches & Live Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Followed Town Dispatches & Sightings */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Radio size={18} className="text-rose-600" />
              {followedTownIds.length > 0 ? 'Followed Corridor Dispatches' : 'Recent Verified Field Sightings'}
            </h3>
            <Link to="/sightings" className="text-xs text-amber-700 dark:text-amber-400 hover:underline">
              View All ({mockSightings.length})
            </Link>
          </div>

          <div className="space-y-3">
            {followedSightings.map(s => {
              const town = mockTowns.find(t => t.id === s.townId);
              return (
                <Link
                  key={s.id}
                  to={`/sightings/${s.id}`}
                  className="block p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600 transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-stone-400 mb-1">
                    <span>{town?.name} • {s.date}</span>
                    <span className="text-emerald-600 font-bold uppercase">{s.status}</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                    {s.title}
                  </h4>
                  <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 mt-1">
                    {s.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Notifications & Active Discussion */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Bell size={18} className="text-amber-600" />
                Station Feed
              </h3>
              {unreadNotificationCount > 0 && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-600 text-white font-bold">
                  {unreadNotificationCount} New
                </span>
              )}
            </div>

            <div className="space-y-2">
              {notifications.slice(0, 3).map(n => (
                <Link
                  key={n.id}
                  to={n.link}
                  className="block p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                >
                  <div className="text-xs font-bold text-stone-900 dark:text-stone-100">
                    {n.title}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5 line-clamp-2">
                    {n.message}
                  </div>
                  <div className="text-[10px] font-mono text-stone-400 mt-1">
                    {n.timestamp}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Active Community Thread Preview */}
          <div className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-2">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-mono text-[10px] font-bold">
              <MessagesSquare size={14} />
              <span>ACTIVE DISCUSSION ROOM</span>
            </div>
            <h4 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
              {featuredThread.title}
            </h4>
            <p className="text-xs text-stone-500 line-clamp-2">
              {featuredThread.excerpt}
            </p>
            <Link
              to={`/community/thread/${featuredThread.id}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline pt-1"
            >
              Join Discussion ({featuredThread.postCount} posts) →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
