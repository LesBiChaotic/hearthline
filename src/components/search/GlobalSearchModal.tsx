import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearchModal } from '../../context/SearchModalContext';
import { useSound } from '../../context/SoundContext';
import { mockTowns } from '../../mockData/towns';
import { mockLegends } from '../../mockData/legends';
import { mockCreatures } from '../../mockData/creatures';
import { mockSightings } from '../../mockData/sightings';
import { mockThreads } from '../../mockData/communityData';
import { mockArchiveItems } from '../../mockData/legacyArchives';
import { mockHelpArticles } from '../../mockData/helpAndSystemData';
import { Search, X, MapPin, BookOpen, Eye, Radio, MessagesSquare, Archive, ArrowRight } from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const { isOpen, closeSearch } = useSearchModal();
  const { playUiSound } = useSound();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const items: Array<{ id: string; title: string; subtitle: string; type: string; link: string; icon: any }> = [];

    if (filterType === 'all' || filterType === 'towns') {
      mockTowns.forEach(t => {
        if (t.name.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q) || t.region.toLowerCase().includes(q)) {
          items.push({
            id: t.id,
            title: t.name,
            subtitle: `${t.region} • ${t.populationText}`,
            type: 'Town',
            link: `/atlas/town/${t.id}`,
            icon: MapPin
          });
        }
      });
    }

    if (filterType === 'all' || filterType === 'legends') {
      mockLegends.forEach(l => {
        if (l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q) || l.tags.some(tag => tag.includes(q))) {
          items.push({
            id: l.id,
            title: l.title,
            subtitle: l.summary.slice(0, 80) + '...',
            type: 'Legend',
            link: `/legends/${l.id}`,
            icon: BookOpen
          });
        }
      });
    }

    if (filterType === 'all' || filterType === 'creatures') {
      mockCreatures.forEach(c => {
        if (c.name.toLowerCase().includes(q) || c.behavior.toLowerCase().includes(q) || c.aliases.some(a => a.toLowerCase().includes(q))) {
          items.push({
            id: c.id,
            title: c.name,
            subtitle: `Reported Size: ${c.reportedSize}`,
            type: 'Creature',
            link: `/creatures/${c.id}`,
            icon: Eye
          });
        }
      });
    }

    if (filterType === 'all' || filterType === 'sightings') {
      mockSightings.forEach(s => {
        if (s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.witnessName.toLowerCase().includes(q)) {
          items.push({
            id: s.id,
            title: s.title,
            subtitle: `${s.witnessName} (${s.witnessRole}) • ${s.date}`,
            type: 'Sighting',
            link: `/sightings/${s.id}`,
            icon: Radio
          });
        }
      });
    }

    if (filterType === 'all' || filterType === 'community') {
      mockThreads.forEach(th => {
        if (th.title.toLowerCase().includes(q) || th.excerpt.toLowerCase().includes(q)) {
          items.push({
            id: th.id,
            title: th.title,
            subtitle: `By ${th.authorName} • ${th.postCount} posts`,
            type: 'Thread',
            link: `/community/thread/${th.id}`,
            icon: MessagesSquare
          });
        }
      });
    }

    if (filterType === 'all' || filterType === 'archive') {
      mockArchiveItems.forEach(arch => {
        if (arch.title.toLowerCase().includes(q) || arch.textContent.toLowerCase().includes(q)) {
          items.push({
            id: arch.id,
            title: arch.title,
            subtitle: `${arch.era.toUpperCase()} Archive • ${arch.author}`,
            type: 'Archive',
            link: `/archive`,
            icon: Archive
          });
        }
      });
    }

    if (filterType === 'all' || filterType === 'help') {
      mockHelpArticles.forEach(h => {
        if (h.title.toLowerCase().includes(q) || h.content.toLowerCase().includes(q) || h.summary.toLowerCase().includes(q)) {
          items.push({
            id: h.id,
            title: h.title,
            subtitle: `${h.category} • By ${h.author}`,
            type: 'Help & Methodology',
            link: `/about`,
            icon: BookOpen
          });
        }
      });
    }

    return items;
  }, [query, filterType]);

  if (!isOpen) return null;

  const handleSelect = (link: string) => {
    playUiSound('open');
    closeSearch();
    navigate(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-20 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="w-full max-w-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Search header */}
        <div className="flex items-center px-4 py-3 border-b border-stone-200 dark:border-stone-800 gap-3">
          <Search size={20} className="text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search towns, folklore, sightings, archives, threads..."
            className="flex-1 bg-transparent border-none outline-none text-stone-900 dark:text-stone-100 placeholder-stone-400 text-sm sm:text-base font-sans"
            autoFocus
          />
          <button
            type="button"
            onClick={closeSearch}
            className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Filter tags */}
        <div className="flex items-center gap-2 px-4 py-2 bg-stone-100 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 text-xs overflow-x-auto">
          {['all', 'towns', 'legends', 'creatures', 'sightings', 'community', 'archive'].map(f => (
            <button
              key={f}
              type="button"
              onClick={() => {
                playUiSound('pin');
                setFilterType(f);
              }}
              className={`px-3 py-1 rounded-full uppercase tracking-wider font-semibold transition-colors whitespace-nowrap ${
                filterType === f
                  ? 'bg-amber-700 text-white'
                  : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 divide-y divide-stone-100 dark:divide-stone-800/50">
          {query.trim() === '' ? (
            <div className="py-12 text-center text-stone-400 text-xs font-mono">
              Type keywords above to search the Hearthline Living Atlas.
              <div className="mt-2 text-stone-500">Shortcut: Press ESC to exit</div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center text-stone-400 text-sm">
              No matching archival entries found for "{query}".
            </div>
          ) : (
            results.map(item => {
              const IconComponent = item.icon;
              return (
                <button
                  key={`${item.type}-${item.id}`}
                  onClick={() => handleSelect(item.link)}
                  className="w-full text-left p-3 hover:bg-stone-200/60 dark:hover:bg-stone-800/60 rounded-xl flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 mt-0.5">
                      <IconComponent size={16} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-stone-900 dark:text-stone-100 group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                          {item.type}
                        </span>
                      </div>
                      <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 line-clamp-1">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
