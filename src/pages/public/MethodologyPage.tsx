import React from 'react';
import { FileText, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

export const MethodologyPage: React.FC = () => {
  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          EMPIRICAL PROTOCOL
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Archival Methodology
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Verification standards, transcription fidelity, and contradiction retention guidelines.
        </p>
      </div>

      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-6 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <div>
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            1. Source Verification & Microfilm Corroboration
          </h2>
          <p>
            Every folklore entry must cite a verifiable physical or digital artifact: newspaper microfilm, municipal meeting minutes, surveyor transit logs, or hydrophone acoustic recordings. Oral folklore without municipal corroboration is cataloged under Disputed status until secondary evidence is submitted.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            2. The Rule of Contradiction Retention
          </h2>
          <p>
            Unlike conventional reference encyclopedias that smooth over conflicting witness reports to produce a harmonized summary, Hearthline explicitly preserves dissenting descriptors.
          </p>
          <div className="p-4 my-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 text-rose-900 dark:text-rose-300">
            <strong>Critical Archival Directive:</strong> Do not artificially resolve contradictions in button counts, collar measurements, or sighting heights. Retaining discrepancies maintains narrative superposition.
          </div>
        </div>

        <div>
          <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">
            3. Acoustic & Sensor Calibration
          </h2>
          <p>
            Hydrophone recordings from Kettle Lake and the Greywake weir must adhere to 96 kHz / 24-bit PCM capture standards with simultaneous ambient baseline subtraction. All thermal imaging frames must display Germanium lens calibration and temperature delta metrics.
          </p>
        </div>
      </div>
    </div>
  );
};
