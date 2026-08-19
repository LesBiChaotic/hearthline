import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { mockLegends } from '../../mockData/legends';
import { mockTowns } from '../../mockData/towns';
import { mockThreads } from '../../mockData/communityData';
import { AtlasMap } from '../../components/atlas/AtlasMap';
import { mockSightings } from '../../mockData/sightings';
import { mockMediaArtifacts } from '../../mockData/mediaArtifacts';
import {
  Map,
  BookOpen,
  Eye,
  MessagesSquare,
  ArrowRight,
  ShieldCheck,
  Compass,
  CheckCircle,
  FileText
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { isAuthenticated, loginLocal, visitor } = useAuthProfile();
  const { playUiSound } = useSound();
  const navigate = useNavigate();

  const [quickHandle, setQuickHandle] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const featuredLegends = mockLegends.slice(0, 3);
  const recentThreads = mockThreads.slice(0, 3);

  const handleQuickLogin = (e: React.FormEvent) => {
    e.preventDefault();
    playUiSound('open');
    if (loginLocal(quickHandle || 'GuestObserver', rememberMe)) {
      navigate('/home');
    }
  };

  return (
    <div className="space-y-12 sm:space-y-16 py-6 sm:py-10 px-4 max-w-7xl mx-auto">
      {/* Hero Section: 390px mobile friendly & 1440px desktop spacious */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column (Editorial / Login) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20 text-xs font-mono">
            <Compass size={14} />
            <span>2026 Living Folklore Atlas Simulation</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight leading-tight">
              HEARTHLINE
            </h1>
            <p className="text-base sm:text-lg font-serif italic text-amber-800 dark:text-amber-400">
              The Living Folklore Atlas & Archival Concordance
            </p>
          </div>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            A collaborative repository tracking oral histories, municipal boundary markers, and regional sightings across eight neighboring townships. Discover what gathers when stories agree.
          </p>

          {/* Quick Action Buttons / Profile Section */}
          {!isAuthenticated ? (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-elevation space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold">
                Initialize Local Research Station
              </h3>

              <form onSubmit={handleQuickLogin} className="space-y-3">
                <div>
                  <input
                    type="text"
                    value={quickHandle}
                    onChange={e => setQuickHandle(e.target.value)}
                    placeholder="Enter researcher handle or callsign..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-stone-500">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={e => setRememberMe(e.target.checked)}
                      className="rounded accent-amber-600"
                    />
                    <span>Remember on this device</span>
                  </label>
                  <Link to="/signup" className="text-amber-700 dark:text-amber-400 hover:underline">
                    Custom Profile
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="submit"
                    className="py-2.5 px-4 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors shadow-sm text-center"
                  >
                    Quick Sign In
                  </button>
                  <Link
                    to="/atlas"
                    className="py-2.5 px-4 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-semibold text-xs transition-colors text-center"
                  >
                    Browse Public Atlas
                  </Link>
                </div>
              </form>
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 shadow-subtle space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-amber-800 dark:text-amber-300 font-bold">
                  Active Station: @{visitor?.handle}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                  ONLINE
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Welcome back, {visitor?.displayName}. Your field notes, pinned evidence, and unlocked archives are synchronized.
              </p>
              <div className="flex gap-2 pt-1">
                <Link
                  to="/home"
                  className="py-2 px-4 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs flex items-center gap-1.5"
                >
                  Enter Station Dashboard <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Interactive Map Preview */}
        <div className="lg:col-span-7">
          <div className="p-2 sm:p-4 bg-stone-200/50 dark:bg-stone-900/50 rounded-2xl border border-stone-300 dark:border-stone-800">
            <div className="flex items-center justify-between px-2 pb-2 text-xs font-mono text-stone-500">
              <span>REGIONAL CADASTRE RADIAL MAP</span>
              <Link to="/atlas" className="text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1">
                Full Screen Map <ArrowRight size={12} />
              </Link>
            </div>
            <AtlasMap
              towns={mockTowns}
              legends={mockLegends}
              sightings={mockSightings}
              mediaArtifacts={mockMediaArtifacts}
            />
          </div>
        </div>
      </section>

      {/* Featured Folklore Cards Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-3">
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100">
              Featured Regional Folklore Corpora
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Core oral accounts undergoing cross-town synthesis and contradiction indexing.
            </p>
          </div>
          <Link
            to="/legends"
            className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
          >
            All Legends <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredLegends.map(l => (
            <div
              key={l.id}
              className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-stone-400 mb-2">
                  <span>RECORDED: {l.firstRecorded.split(' ')[0]}</span>
                  <span>{l.townIds.length} TOWNS</span>
                </div>
                <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100 mb-2">
                  {l.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed">
                  {l.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <div className="flex gap-1">
                  {l.tags.slice(0, 2).map(t => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                      #{t}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/legends/${l.id}`}
                  className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Read Dossier →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community Activity Preview & Methodology Banner */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Community Preview */}
        <div className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <MessagesSquare size={18} className="text-amber-600" />
              Recent Field Discussions
            </h3>
            <Link to="/community" className="text-xs text-amber-700 dark:text-amber-400 hover:underline">
              View All
            </Link>
          </div>

          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {recentThreads.map(th => (
              <Link
                key={th.id}
                to={`/community/thread/${th.id}`}
                className="block py-3 hover:bg-stone-50 dark:hover:bg-stone-800/40 rounded-lg px-2 -mx-2 transition-colors"
              >
                <div className="text-xs font-semibold text-stone-900 dark:text-stone-100 line-clamp-1">
                  {th.title}
                </div>
                <div className="text-[10px] text-stone-500 font-mono mt-1">
                  By {th.authorName} • {th.postCount} posts • Room: {th.roomId}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Archival Methodology Card */}
        <div className="p-6 rounded-2xl bg-stone-100 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">
              <FileText size={14} />
              <span>Concordance Protocol</span>
            </div>
            <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
              The Hearthline Method
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
              Unlike traditional folklore archives that catalog stories as isolated fables, Hearthline maps geometric and anatomical consistency across disparate county records. By analyzing where witness testimonies converge, researchers identify structural anomalies in physical topography.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <Link
              to="/methodology"
              className="px-4 py-2 rounded-lg bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 text-xs font-semibold"
            >
              Read Methodology
            </Link>
            <Link
              to="/pattern-lab"
              className="px-4 py-2 rounded-lg bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold"
            >
              Explore Pattern Lab
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
