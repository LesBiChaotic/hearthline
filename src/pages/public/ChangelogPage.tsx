import React from 'react';

export const ChangelogPage: React.FC = () => {
  const releases = [
    {
      version: 'v1.0.0 (Master Release 2026)',
      date: '2026-08-19',
      notes: [
        'Complete Living Folklore Atlas with interactive pan/zoom, layer filters, and accessible list alternative.',
        'Pattern Lab beta tools: Multi-legend comparison matrix, tag distribution, body correspondence graph, and vector face synthesizer.',
        'Multi-Era Archive system supporting 1997 Backroad BBS, 2001 Townmouth Forum, 2007 Lantern Board, and Greywake field notebook.',
        'Live Comment Director cascade simulating authentic contributor replies to user observations.',
        'Procedural Web Audio sound generator with quiet room, wind, CRT hum, and archive HVAC room tones.',
        'Comprehensive visitor profile customizer with multi-element SVG glyph generator.',
        'Full Light/Dark/Device theming and Hearthline vs Device Font toggles.'
      ]
    },
    {
      version: 'v0.9.4 (Cadastre Preview)',
      date: '2025-11-14',
      notes: [
        'Initial triangulation benchmark corridor plotted across Needle Point and Black Hollow.',
        'Added hydrophone audio waveform transcription from Greywake Spillway 3.'
      ]
    }
  ];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          RELEASE LOGS
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Hearthline Changelog
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Documented platform releases, cartographic updates, and archival integrations.
        </p>
      </div>

      <div className="space-y-6">
        {releases.map(rel => (
          <div
            key={rel.version}
            className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-4"
          >
            <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
              <h2 className="text-lg font-serif font-bold text-stone-900 dark:text-stone-100">
                {rel.version}
              </h2>
              <span className="text-xs font-mono text-stone-400">{rel.date}</span>
            </div>

            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {rel.notes.map((note, i) => (
                <li key={i} className="leading-relaxed">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
