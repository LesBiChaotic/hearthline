import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockTowns } from '../../mockData/towns';
import { mockLegends } from '../../mockData/legends';
import { mockSightings } from '../../mockData/sightings';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import {
  Map,
  BookOpen,
  ArrowRight,
  UserPlus,
  LogIn,
  Search,
  BookMarked
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { storyTier, activeEnding, finalTelemetry, storyFlags } = useStoryArg();
  const { playUiSound } = useSound();
  
  const hasGreywakeUnlocked = storyFlags.includes('FLAG_CORRIDOR_ALIGNED') || storyTier >= 4;

  return (
    <div className="space-y-16 pb-16 w-full">
      {/* Hero Section - 44/56 Desktop Split */}
      <section className="flex flex-col lg:flex-row gap-8 lg:gap-12 min-h-[85vh] lg:h-[700px]">
        {/* Left 44%: Typography & Actions */}
        <div className="w-full lg:w-[44%] flex flex-col justify-center space-y-8 px-4 sm:px-8 lg:pr-8 py-8 lg:py-0">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-500 font-serif">
              {/* Logo Mark */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 20 L8 12 L16 12 L20 4" />
                <path d="M12 4 L12 8" />
                <path d="M12 16 L12 20" />
              </svg>
              <span className="font-bold tracking-widest uppercase text-xs">Hearthline</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 dark:text-stone-100 leading-[1.1] tracking-tight">
              Every place remembers something.
            </h1>
            
            <p className="text-lg text-stone-600 dark:text-stone-400 font-sans leading-relaxed max-w-md">
              Map the stories people tell about where they live. A collaborative digital folklore atlas and archival repository.
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <Link
              to="/signup"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 font-semibold text-sm shadow-elevation hover:-translate-y-[2px] transition-all duration-220 flex items-center justify-center sm:inline-flex gap-2"
            >
              <UserPlus size={18} />
              Create Local Profile
            </Link>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/atlas"
                onClick={() => playUiSound('pin')}
                className="flex-1 px-6 py-3.5 rounded-xl bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 font-semibold text-sm border border-stone-200 dark:border-stone-700 shadow-subtle hover:-translate-y-[2px] hover:border-emerald-600/50 transition-all duration-220 flex items-center justify-center gap-2"
              >
                <Map size={18} />
                Browse Public Atlas
              </Link>
              
              <Link
                to="/login"
                className="flex-1 px-6 py-3.5 rounded-xl bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 font-semibold text-sm hover:text-stone-900 dark:hover:text-stone-100 transition-colors flex items-center justify-center gap-2"
              >
                <LogIn size={18} />
                Sign In
              </Link>
            </div>
          </div>

          {/* Evolving Core Quote */}
          <div className="pt-8 border-t border-stone-200 dark:border-stone-800">
            <div className="text-sm font-serif italic text-stone-500 dark:text-stone-400 border-l-2 border-amber-500/50 pl-4 py-1">
              {storyTier >= 6
                ? '"They\'re starting to describe the exact same thing."'
                : '"A story can matter without being literally true."'}
            </div>
          </div>
        </div>

        {/* Right 56%: Map Preview Canvas */}
        <div className="w-full lg:w-[56%] relative bg-stone-200 dark:bg-[#151a17] rounded-none lg:rounded-l-3xl border-y lg:border-y-0 lg:border-l border-stone-300 dark:border-stone-800 overflow-hidden min-h-[400px] shadow-inner">
          {/* Topographic Background */}
          <div className="absolute inset-0 opacity-20 dark:opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }} />
          
          <svg className="absolute inset-0 w-full h-full text-emerald-900/10 dark:text-emerald-500/10" preserveAspectRatio="none">
            <path d="M0,100 Q150,150 250,50 T500,100 T800,50" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M0,200 Q200,250 350,150 T600,200 T1000,150" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M100,0 L150,400" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
          </svg>

          {/* Fictional Map Focus Markers */}
          <div className="absolute top-[20%] left-[30%] flex flex-col items-center">
            <div className="w-3 h-3 rounded-full border-2 border-emerald-600 bg-white dark:bg-stone-900 shadow-sm" />
            <span className="mt-1 text-[10px] font-mono text-stone-600 dark:text-stone-400 bg-white/80 dark:bg-stone-900/80 px-1 rounded">Blackwood</span>
          </div>

          <div className="absolute bottom-[30%] right-[25%] flex flex-col items-center">
            <div className="w-3 h-3 rounded-full border-2 border-amber-600 bg-white dark:bg-stone-900 shadow-sm" />
            <span className="mt-1 text-[10px] font-mono text-stone-600 dark:text-stone-400 bg-white/80 dark:bg-stone-900/80 px-1 rounded">Oakhaven</span>
          </div>

          {/* Story Reactive Silhouette (Stage 8) */}
          {(activeEnding === 'ENDING_B_FACE' || storyTier >= 8) && (
            <svg className="absolute inset-0 w-full h-full text-stone-900 dark:text-stone-100 opacity-5 pointer-events-none">
              <path d="M300,50 C400,50 450,150 450,300 C450,450 350,550 300,600 C250,550 150,450 150,300 C150,150 200,50 300,50 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          )}

          {/* Floating Folklore Cards */}
          <div className="absolute top-12 right-8 w-64 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm border border-stone-200 dark:border-stone-700 p-4 rounded-2xl shadow-elevation hidden sm:block transition-transform hover:-translate-y-1 duration-220">
            <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-500 mb-1 uppercase tracking-wider">Recent Sighting</div>
            <div className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 mb-2">The High-Coat</div>
            <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">"It stood by the treeline. Taller than a man, wrapped in what looked like heavy canvas..."</p>
          </div>

          <div className="absolute bottom-16 left-8 w-72 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm border border-stone-200 dark:border-stone-700 p-4 rounded-2xl shadow-elevation hidden md:block transition-transform hover:-translate-y-1 duration-220">
            <div className="text-[10px] font-mono text-amber-600 dark:text-amber-500 mb-1 uppercase tracking-wider">Historical Record</div>
            <div className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 mb-2">1997 Corridor Anomaly</div>
            <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">Multiple triangulated reports matching the acoustic profile recorded near Townmouth.</p>
          </div>
        </div>
      </section>

      {/* Terminal Telemetry Banner if Ending Reached */}
      {activeEnding !== 'NONE' && (
        <section className="px-4 sm:px-8 max-w-[1600px] mx-auto">
          <div className="p-6 rounded-2xl bg-stone-900 dark:bg-[#0b0e0c] text-stone-100 border border-amber-900/60 font-mono text-xs space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-stone-800 pb-2">
              <span className="text-amber-500 font-bold">SYNTHESIS TERMINAL TELEMETRY</span>
              <span className="text-stone-500">ACTIVE STATE: {activeEnding}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px]">
              <div>
                <div className="text-stone-500 mb-1">CONVERGENCE:</div>
                <div className="text-base font-bold text-amber-500">{finalTelemetry.convergenceRate}</div>
              </div>
              <div>
                <div className="text-stone-500 mb-1">ANATOMICAL CONSISTENCY:</div>
                <div className="text-base font-bold text-stone-200">{finalTelemetry.anatomicalConsistency}</div>
              </div>
              <div>
                <div className="text-stone-500 mb-1">FACIAL CONSISTENCY:</div>
                <div className="text-base font-bold text-emerald-500">{finalTelemetry.facialConsistency}</div>
              </div>
              <div>
                <div className="text-stone-500 mb-1">REPORTS CONTRADICTING:</div>
                <div className="text-base font-bold text-rose-500">{finalTelemetry.reportsContradicting} / {finalTelemetry.newReportsCount}</div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#131815] border border-stone-800 text-stone-300 mt-2">
              <div className="italic">"{finalTelemetry.lastCommunityPost}"</div>
              <div className="text-amber-500 mt-2 font-bold">— @jonah_p: "{finalTelemetry.lastReply}"</div>
            </div>
          </div>
        </section>
      )}

      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 space-y-16">
        {/* Featured Towns */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">Regional Cadastres</h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">Explore interconnected townships and recorded anomalies.</p>
            </div>
            <Link to="/atlas" className="text-sm font-semibold text-emerald-700 dark:text-emerald-500 hover:text-emerald-800 dark:hover:text-emerald-400 flex items-center gap-1 transition-colors">
              Full Atlas <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {mockTowns.slice(0, 4).map(town => (
              <Link
                key={town.id}
                to={`/atlas/town/${town.id}`}
                className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:shadow-elevation hover:-translate-y-1 transition-all duration-220 group flex flex-col h-full"
              >
                <div className="text-[10px] font-mono text-stone-500 dark:text-stone-400 mb-2 uppercase tracking-wider">
                  {town.region.split('(')[0]}
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-500 transition-colors mb-2">
                  {town.name}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-3 leading-relaxed flex-1">
                  {town.summary}
                </p>
                <div className="mt-4 pt-4 border-t border-stone-100 dark:border-stone-800 text-xs font-mono text-stone-500 flex justify-between">
                  <span>{mockLegends.filter(l => l.townIds.includes(town.id)).length} Legends</span>
                  <span>{mockSightings.filter(s => s.townId === town.id).length} Reports</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recently Added Legends */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">Oral Collections</h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">Recently transcribed interviews and field recordings.</p>
            </div>
            <Link to="/legends" className="text-sm font-semibold text-emerald-700 dark:text-emerald-500 hover:text-emerald-800 flex items-center gap-1 transition-colors">
              Browse Directory <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {mockLegends.slice(0, 3).map((legend, idx) => (
              <div key={legend.id} className="p-6 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 flex flex-col h-full">
                <div className="flex items-center gap-2 mb-3">
                  <BookMarked size={16} className="text-rose-600 dark:text-rose-500" />
                  <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">Reference {legend.id}</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100 mb-3">
                  {storyTier >= 2 && idx === 0 ? 'The High-Coat' : legend.title}
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-4 leading-relaxed mb-6 flex-1">
                  {legend.fullText}
                </p>
                <Link to={`/legends/${legend.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-stone-900 dark:text-stone-100 hover:text-amber-700 dark:hover:text-amber-500 transition-colors">
                  Read Full Text <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works / Methodology */}
        <section className="bg-emerald-900 dark:bg-[#101c15] rounded-3xl p-8 sm:p-12 text-stone-100 shadow-elevation overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800/30 dark:bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10 max-w-2xl space-y-6">
            <h2 className="text-3xl font-serif font-bold text-white">Methodology & Ethics</h2>
            <p className="text-emerald-100/80 leading-relaxed">
              Hearthline employs a multi-disciplinary approach to regional folklore. We do not verify the literal truth of anomalies; rather, we index the consistency of the human experience across geographic and temporal bounds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/methodology" className="px-6 py-3 rounded-xl bg-white text-emerald-900 font-semibold text-sm hover:bg-stone-100 transition-colors inline-flex justify-center items-center">
                Read Publication Guide
              </Link>
              <Link to="/about" className="px-6 py-3 rounded-xl bg-emerald-800/50 text-white font-semibold text-sm border border-emerald-700 hover:bg-emerald-800 transition-colors inline-flex justify-center items-center">
                About the Archive
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
