import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockTowns } from '../../mockData/towns';
import { mockLegends } from '../../mockData/legends';
import { mockThreads } from '../../mockData/communityData';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import {
  Map,
  BookOpen,
  MessagesSquare,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Compass,
  Radio,
  FileText,
  AlertCircle
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { storyTier, activeEnding, finalTelemetry } = useStoryArg();
  const { playUiSound } = useSound();
  const [selectedLegendIndex, setSelectedLegendIndex] = useState(0);

  const activeLegend = mockLegends[selectedLegendIndex] || mockLegends[0];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-stone-100 to-amber-50/40 dark:from-stone-900 dark:to-stone-950 border border-stone-200 dark:border-stone-800 p-6 sm:p-12 shadow-subtle">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-mono font-medium border border-amber-500/20">
            <Sparkles size={13} />
            <span>2026 Living Folklore Atlas & Archival Concordance</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 dark:text-stone-100 tracking-tight leading-[1.15]">
            Every place remembers something.
          </h1>

          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed font-sans max-w-2xl">
            A collaborative map and open research archive for regional oral history, roadside encounters, cadastre anomalies, and disputed folklore across eight contiguous townships.
          </p>

          {/* Core Principle Badge */}
          <div className="p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300 font-serif italic max-w-xl">
            "A story can matter without being literally true."
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/atlas"
              onClick={() => playUiSound('pin')}
              className="px-5 py-3 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs sm:text-sm shadow-elevation transition-all flex items-center gap-2"
            >
              <Map size={16} />
              Open Coordinate Atlas
            </Link>

            <Link
              to="/legends"
              onClick={() => playUiSound('open')}
              className="px-5 py-3 rounded-xl bg-white dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-semibold text-xs sm:text-sm border border-stone-200 dark:border-stone-700 transition-all flex items-center gap-2"
            >
              <BookOpen size={16} />
              Browse Oral Legends
            </Link>

            <Link
              to="/login"
              className="px-4 py-3 rounded-xl text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 text-xs font-semibold"
            >
              Visitor Sign In →
            </Link>
          </div>
        </div>

        {/* Hero Decorative Silhouette Visual (Story Reactive) */}
        <div className="absolute right-4 bottom-4 sm:right-8 sm:bottom-8 opacity-15 dark:opacity-20 pointer-events-none select-none">
          <svg width="220" height="220" viewBox="0 0 200 200" fill="none" stroke="currentColor" className="text-stone-800 dark:text-stone-200">
            {/* Rigid coat outline */}
            <path d="M 100 40 L 70 90 L 50 180 L 150 180 L 130 90 Z" strokeWidth="2" strokeDasharray={activeEnding === 'ENDING_B_FACE' ? 'none' : '4 3'} />
            {/* High collar */}
            <path d="M 85 45 L 85 20 L 115 20 L 115 45 Z" strokeWidth="2.5" />
            {/* Head oval / Face vector */}
            {activeEnding === 'ENDING_B_FACE' ? (
              <g>
                <ellipse cx="100" cy="22" rx="14" ry="18" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
                <path d="M 94 20 Q 100 24 106 20" strokeWidth="1.5" />
                <circle cx="95" cy="16" r="1.5" fill="currentColor" />
                <circle cx="105" cy="16" r="1.5" fill="currentColor" />
              </g>
            ) : (
              <ellipse cx="100" cy="22" rx="14" ry="18" strokeWidth="1.5" strokeDasharray="3 3" />
            )}
            {/* 44.2km baseline axis */}
            <line x1="20" y1="180" x2="180" y2="40" strokeWidth="1" strokeOpacity="0.4" />
          </svg>
        </div>
      </section>

      {/* Terminal Telemetry Banner if Ending Reached */}
      {activeEnding !== 'NONE' && (
        <section className="p-6 rounded-2xl bg-stone-950 text-stone-100 border border-amber-900/60 font-mono text-xs space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2">
            <span className="text-amber-400 font-bold">SYNTHESIS TERMINAL TELEMETRY</span>
            <span className="text-stone-400">ACTIVE STATE: {activeEnding}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px]">
            <div>
              <div className="text-stone-500">CONVERGENCE:</div>
              <div className="text-base font-bold text-amber-400">{finalTelemetry.convergenceRate}</div>
            </div>
            <div>
              <div className="text-stone-500">ANATOMICAL CONSISTENCY:</div>
              <div className="text-base font-bold text-stone-200">{finalTelemetry.anatomicalConsistency}</div>
            </div>
            <div>
              <div className="text-stone-500">FACIAL CONSISTENCY:</div>
              <div className="text-base font-bold text-emerald-400">{finalTelemetry.facialConsistency}</div>
            </div>
            <div>
              <div className="text-stone-500">REPORTS CONTRADICTING:</div>
              <div className="text-base font-bold text-rose-400">{finalTelemetry.reportsContradicting} / {finalTelemetry.newReportsCount}</div>
            </div>
          </div>
          <div className="p-3 rounded-lg bg-stone-900 border border-stone-800 text-stone-300">
            <div className="italic">"{finalTelemetry.lastCommunityPost}"</div>
            <div className="text-amber-400 mt-1 font-bold">— @jonah_p: "{finalTelemetry.lastReply}"</div>
          </div>
        </section>
      )}

      {/* Interactive Atlas Preview Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
              The 8 Regional Cadastres
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 font-sans mt-0.5">
              Explore interconnected townships, surveyor triangulation benchmarks, and reported sightings.
            </p>
          </div>
          <Link
            to="/atlas"
            className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
          >
            Full Atlas View <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {mockTowns.slice(0, 4).map(town => (
            <Link
              key={town.id}
              to={`/atlas/town/${town.id}`}
              className="p-4 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600/80 transition-all space-y-2 group"
            >
              <div className="flex items-center justify-between text-xs font-mono text-stone-400">
                <span>{town.region.split('(')[0]}</span>
              </div>
              <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                {town.name}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed font-sans">
                {town.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Rotating Featured Legend Corpus */}
      <section className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl p-6 sm:p-8 shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 dark:border-stone-800 pb-4">
          <div>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              FEATURED LORE ENTRY
            </span>
            <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
              {activeLegend.title}
            </h2>
            <div className="text-xs font-mono text-stone-500 mt-0.5">
              First Recorded: {activeLegend.firstRecorded} • Regional Names: {activeLegend.localNames.slice(0, 3).join(', ')}
            </div>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            {mockLegends.map((l, idx) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setSelectedLegendIndex(idx)}
                className={`px-3 py-1 text-xs font-mono rounded-lg transition-colors ${
                  selectedLegendIndex === idx
                    ? 'bg-amber-700 text-white font-bold'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-serif">
              {activeLegend.fullText}
            </p>

            {activeLegend.operationalInstructionNote && (
              <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-amber-950 dark:text-amber-200 text-xs font-mono">
                {activeLegend.operationalInstructionNote}
              </div>
            )}
          </div>

          <div className="space-y-4 bg-stone-50 dark:bg-stone-950/60 p-5 rounded-2xl border border-stone-100 dark:border-stone-800">
            <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300">
              Documented Taboos & Rules
            </h4>
            <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-400 font-sans">
              {activeLegend.rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                to={`/legends/${activeLegend.id}`}
                className="w-full py-2 rounded-xl bg-stone-200 dark:bg-stone-800 hover:bg-amber-700 hover:text-white text-stone-800 dark:text-stone-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                Inspect Archival Record <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community & Methodology Callout */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400">
              <MessagesSquare size={22} />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                Community Discussion Rooms
              </h3>
              <p className="text-xs text-stone-500 font-sans">
                Exchange field reports, hydrophone captures, and oral histories.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {mockThreads.slice(0, 2).map(th => (
              <Link
                key={th.id}
                to={`/community/thread/${th.id}`}
                className="block p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800 hover:border-amber-600 transition-colors"
              >
                <div className="text-xs font-bold text-stone-900 dark:text-stone-100 line-clamp-1">
                  {th.title}
                </div>
                <div className="text-[11px] text-stone-500 font-mono mt-0.5">
                  @{th.authorHandle} • {th.posts.length} replies
                </div>
              </Link>
            ))}
          </div>

          <Link
            to="/community"
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
          >
            Enter Discussion Rooms <ArrowRight size={13} />
          </Link>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                  Archival Methodology & Context
                </h3>
                <p className="text-xs text-stone-500 font-sans">
                  The Rule of Contradiction Retention and oral history ethics.
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed font-sans">
              Unlike encyclopedic databases that harmonize discrepancies, Hearthline explicitly preserves dissenting witness details. Contradiction is not an error—it is the foundational boundary that maintains cultural memory.
            </p>
          </div>

          <div className="pt-2">
            <Link
              to="/methodology"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Read Verification Standards <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
