import React from 'react';
import { Link } from 'react-router-dom';
import { mockArchiveItems } from '../../mockData/legacyArchives';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import { Archive, Lock, ArrowRight, ShieldCheck, Clock, FileText } from 'lucide-react';

export const ArchivePage: React.FC = () => {
  const { storyTier, isUnlocked } = useStoryArg();
  const { playUiSound, setAmbientTone } = useSound();

  React.useEffect(() => {
    setAmbientTone('archive');
    return () => setAmbientTone('none');
  }, []);

  const microsites = [
    {
      id: 'backroad',
      era: '1997',
      title: 'Backroad Folklore Exchange (HTML 3.2 BBS)',
      desc: 'Early dialup mailing list digest and US-ASCII logs capturing the earliest Route 9 sightings.',
      link: '/archive/backroad',
      unlocked: true,
      color: 'bg-stone-300 dark:bg-stone-800 text-blue-900 dark:text-blue-300'
    },
    {
      id: 'townmouth',
      era: '2001',
      title: 'Townmouth Regional Forum (vBulletin v2.2.1)',
      desc: 'Database dump of regional forum threads regarding the lead surveyor benchmarks.',
      link: '/archive/townmouth',
      unlocked: true,
      color: 'bg-blue-100 dark:bg-blue-950/60 text-blue-900 dark:text-blue-200'
    },
    {
      id: 'lantern',
      era: '2007',
      title: 'Lantern Board (Imageboard /f/ Folklore)',
      desc: 'Archived textboard threads discussing the "Willow Man" and flip phone photographs.',
      link: '/archive/lantern',
      unlocked: true,
      color: 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200'
    },
    {
      id: 'greywake',
      era: '2025',
      title: 'Greywake Archive (Blythe\'s Field Notebook VII & Contact Sheets)',
      desc: 'Field notes, marginalia, and 35mm Tri-X film exposure sequences from the sluice gate.',
      link: '/archive/greywake',
      unlocked: true,
      color: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
    },
    {
      id: 'moderation',
      era: '2026',
      title: 'Internal Moderation Quarantine Logs',
      desc: 'Auto-quarantined submission tickets and vector parameter alerts.',
      link: '/archive/moderation',
      unlocked: isUnlocked(3, 'FLAG_CORRIDOR_ALIGNED'),
      color: 'bg-rose-100 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200'
    },
    {
      id: 'founders',
      era: '1899',
      title: 'Founders\' Cadastre Correspondence (Thaddeus Moore)',
      desc: 'Original letters between County Surveyor Thaddeus Moore and Commissioner Vance.',
      link: '/archive/founders',
      unlocked: isUnlocked(3, 'FLAG_CIPHER_SOLVED'),
      color: 'bg-purple-100 dark:bg-purple-950/60 text-purple-900 dark:text-purple-200'
    }
  ];

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          LEGACY VAULT
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Multi-Era Digital Folklore Archive
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Recovered digital artifacts spanning 1899 to 2026, preserving authentic legacy layouts, BBS digests, and field records.
        </p>
      </div>

      {/* Microsites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {microsites.map(site => (
          <div
            key={site.id}
            className={`p-6 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
              site.unlocked
                ? 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600'
                : 'bg-stone-100 dark:bg-stone-950/50 border-stone-200 dark:border-stone-800/60 opacity-60'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${site.color}`}>
                  ERA {site.era}
                </span>
                {!site.unlocked && (
                  <span className="flex items-center gap-1 text-[10px] font-mono text-rose-600 font-bold">
                    <Lock size={12} /> LOCKED (Tier Restricted)
                  </span>
                )}
              </div>

              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                {site.title}
              </h3>

              <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
                {site.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex justify-end">
              {site.unlocked ? (
                <Link
                  to={site.link}
                  className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm"
                >
                  Enter Legacy Terminal <ArrowRight size={14} />
                </Link>
              ) : (
                <span className="text-xs font-mono text-stone-400">
                  Prerequisites required to decrypt
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
