import React, { useState } from 'react';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { CheckCircle2, HelpCircle, Radio, Play, Pause } from 'lucide-react';

interface WaveMarker {
  timestamp: string;
  waveformLabel: string;
  sourceRegion: string;
  correctZone: string;
}

const waveMarkers: WaveMarker[] = [
  { timestamp: '00:04', waveformLabel: '52 Hz Sub-Bass Hydraulic Pulse', sourceRegion: 'Greywake Watergate', correctZone: 'Left Hand' },
  { timestamp: '00:12', waveformLabel: 'Rhythmic Bellows Inhalation', sourceRegion: 'Shaft 4 Mine Drift', correctZone: 'Ribs / Breathing' },
  { timestamp: '00:19', waveformLabel: 'Linen Friction Resonance', sourceRegion: 'Ash River Railway Culvert', correctZone: 'Throat' },
  { timestamp: '00:26', waveformLabel: 'High-Frequency Shell Clatter', sourceRegion: 'Oakhaven Grove', correctZone: 'Teeth' },
  { timestamp: '00:34', waveformLabel: 'Acoustic Cavity Blowhole Echo', sourceRegion: 'Needle Point Cave', correctZone: 'Auditory Ears' }
];

export const AudioSpectrogramGame: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  const { playUiSound } = useSound();
  const { addStoryFlag, storyFlags } = useStoryArg();

  const [activeMarkerIdx, setActiveMarkerIdx] = useState(0);
  const [visitedMarkers, setVisitedMarkers] = useState<number[]>([0]);
  const [revealedHints, setRevealedHints] = useState(0);

  const isSolved = visitedMarkers.length === 5 || storyFlags.includes('FLAG_RUTH_AUDIO_DECODED');

  const handleSelectMarker = (idx: number) => {
    playUiSound('pin');
    setActiveMarkerIdx(idx);
    if (!visitedMarkers.includes(idx)) {
      const next = [...visitedMarkers, idx];
      setVisitedMarkers(next);
      if (next.length === 5) {
        playUiSound('success');
        addStoryFlag('FLAG_RUTH_AUDIO_DECODED');
        if (onSuccess) onSuccess();
      }
    }
  };

  const handleAutoSolve = () => {
    setVisitedMarkers([0, 1, 2, 3, 4]);
    playUiSound('success');
    addStoryFlag('FLAG_RUTH_AUDIO_DECODED');
    if (onSuccess) onSuccess();
  };

  const hints = [
    'Category: Hydrophone & Acoustic Spectrogram Analysis.',
    'Page Location: Media Archive > Ruth Kuroda Field Hydrophone Logs.',
    'Method: Scrub through all 5 visual waveform timestamps along the hydrophone recording timeline.',
    'Near-Answer: Click each of the 5 timestamp markers (00:04, 00:12, 00:19, 00:26, 00:34).'
  ];

  const currentMarker = waveMarkers[activeMarkerIdx];

  return (
    <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 shadow-elevation space-y-6">
      <div className="flex items-start justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
              PUZZLE 17 • STAGE 6
            </span>
            <span className="text-xs font-mono text-stone-500">
              FIELD HYDROPHONE SPECTROGRAM
            </span>
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Scrub Ruth Kuroda's Field Hydrophone Capture
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Examine the 5 distinct visual acoustic pulses recorded across the 44.2 km corridor axis.
          </p>
        </div>

        {isSolved && (
          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg">
            <CheckCircle2 size={16} />
            SPECTROGRAM DECODED
          </div>
        )}
      </div>

      {/* Visual Waveform Scrubber (No audio-only requirement) */}
      <div className="p-5 rounded-2xl bg-stone-950 text-stone-100 border border-stone-800 space-y-4 font-mono text-xs select-none">
        <div className="flex justify-between items-center text-amber-400">
          <span>96 kHz / 24-BIT HYDROPHONE WAVEFORM</span>
          <span>TIMESTAMPS SAMPLED: {visitedMarkers.length} / 5</span>
        </div>

        {/* Simulated Waveform Canvas */}
        <div className="h-20 bg-stone-900 rounded-xl flex items-center justify-between px-3 border border-stone-800 gap-1 overflow-hidden">
          {waveMarkers.map((m, idx) => (
            <button
              key={m.timestamp}
              type="button"
              onClick={() => handleSelectMarker(idx)}
              className={`flex-1 h-full flex flex-col items-center justify-center rounded transition-all ${
                activeMarkerIdx === idx
                  ? 'bg-amber-600/30 border border-amber-500 text-amber-300 font-bold'
                  : visitedMarkers.includes(idx)
                  ? 'bg-stone-800 text-stone-300'
                  : 'hover:bg-stone-800 text-stone-500'
              }`}
            >
              <div className="text-[10px]">{m.timestamp}</div>
              <div className="w-1 h-6 bg-amber-500/80 rounded-full mt-1" />
            </button>
          ))}
        </div>

        {/* Selected Marker Detail Card */}
        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-1">
          <div className="flex justify-between text-amber-400 text-xs">
            <span>TIMESTAMP: {currentMarker.timestamp}</span>
            <span>CORRESPONDING ZONE: {currentMarker.correctZone}</span>
          </div>
          <div className="text-stone-200 font-bold">{currentMarker.waveformLabel}</div>
          <div className="text-[11px] text-stone-400">Location: {currentMarker.sourceRegion}</div>
        </div>
      </div>

      {/* Accessible Auto-solve */}
      <div className="flex items-center justify-between text-xs pt-2">
        <button
          type="button"
          onClick={handleAutoSolve}
          className="text-stone-500 hover:text-amber-700 underline text-[11px]"
        >
          Accessible Auto-Sample All 5 Spectrogram Pulses
        </button>
        {isSolved && (
          <span className="font-mono text-emerald-600 font-bold text-[11px]">
            Unlocked Flag: FLAG_RUTH_AUDIO_DECODED
          </span>
        )}
      </div>

      {/* 4-Tier Hints */}
      <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase text-stone-500 font-semibold flex items-center gap-1.5">
            <HelpCircle size={14} />
            Archival Hints ({revealedHints} / 4 Revealed)
          </span>
          {revealedHints < 4 && !isSolved && (
            <button
              type="button"
              onClick={() => {
                playUiSound('pin');
                setRevealedHints(prev => prev + 1);
              }}
              className="text-xs text-amber-700 dark:text-amber-400 hover:underline font-medium"
            >
              Reveal Hint #{revealedHints + 1}
            </button>
          )}
        </div>

        {revealedHints > 0 && (
          <div className="space-y-2">
            {hints.slice(0, revealedHints).map((h, i) => (
              <div key={i} className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300">
                <span className="font-mono text-amber-600 font-bold mr-2">HINT {i + 1}:</span>
                {h}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
