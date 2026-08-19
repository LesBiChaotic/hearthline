import React from 'react';
import { useStoryArg } from '../../context/StoryArgContext';
import { ShieldCheck, Cpu, Database, Radio, CheckCircle, Wifi } from 'lucide-react';

export const StatusPage: React.FC = () => {
  const { storyTier, storyAccessMode, storyFlags } = useStoryArg();

  const subsystems = [
    { name: 'Folklore Coordinate Atlas', status: 'OPERATIONAL', icon: Radio, latency: '4ms' },
    { name: 'Local IndexedDB Archival Store', status: 'SYNCHRONIZED', icon: Database, latency: '1ms' },
    { name: 'Pattern Lab Vector Synthesis Engine', status: 'ONLINE', icon: Cpu, latency: '8ms' },
    { name: 'Live Comment Director Cascade', status: 'ACTIVE', icon: CheckCircle, latency: '3500ms sim' },
    { name: 'Web Audio Procedural Soundscape', status: 'READY', icon: Radio, latency: '0ms' },
  ];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-bold">
          SYSTEM TELEMETRY
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Hearthline Station Status
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Live client subsystem health, local database status, and story convergence flags.
        </p>
      </div>

      <div className="space-y-6">
        {/* Core Subsystem Health */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
            Station Engine Nodes
          </h2>
          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {subsystems.map(sub => {
              const Icon = sub.icon;
              return (
                <div key={sub.name} className="py-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="font-semibold text-stone-900 dark:text-stone-100">{sub.name}</div>
                      <div className="text-[10px] font-mono text-stone-400">Response: {sub.latency}</div>
                    </div>
                  </div>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold text-[11px] px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40">
                    {sub.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ARG State & Convergence Telemetry */}
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-subtle space-y-4">
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
            Story State & Synthesis Flags
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800">
              <div className="text-stone-400 text-[10px]">CURRENT TIER</div>
              <div className="text-lg font-bold text-amber-600 mt-0.5">TIER {storyTier}</div>
            </div>
            <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800">
              <div className="text-stone-400 text-[10px]">ACCESS MODE</div>
              <div className="text-xs font-bold text-stone-700 dark:text-stone-300 mt-1 uppercase">{storyAccessMode}</div>
            </div>
            <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-100 dark:border-stone-800">
              <div className="text-stone-400 text-[10px]">ACTIVE FLAGS</div>
              <div className="text-lg font-bold text-stone-900 dark:text-stone-100 mt-0.5">{storyFlags.length}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
