import React from 'react';
import { Link } from 'react-router-dom';
import { useStoryArg } from '../../context/StoryArgContext';
import { ShieldCheck, Radio, Wifi, WifiOff } from 'lucide-react';

export const Footer: React.FC = () => {
  const { storyTier, storyAccessMode } = useStoryArg();
  const [isOnline, setIsOnline] = React.useState(navigator.onLine);

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <footer className="bg-stone-100 dark:bg-stone-950 border-t border-stone-200 dark:border-stone-800 py-8 px-4 text-stone-500 text-xs transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
        <div>
          <h4 className="font-serif font-bold text-stone-900 dark:text-stone-100 mb-3 text-sm">
            Hearthline Atlas
          </h4>
          <ul className="space-y-1.5">
            <li><Link to="/atlas" className="hover:text-amber-700 dark:hover:text-amber-400">Interactive Map</Link></li>
            <li><Link to="/legends" className="hover:text-amber-700 dark:hover:text-amber-400">Regional Legends</Link></li>
            <li><Link to="/creatures" className="hover:text-amber-700 dark:hover:text-amber-400">Creature Index</Link></li>
            <li><Link to="/sightings" className="hover:text-amber-700 dark:hover:text-amber-400">Eyewitness Sightings</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-bold text-stone-900 dark:text-stone-100 mb-3 text-sm">
            Community & Lab
          </h4>
          <ul className="space-y-1.5">
            <li><Link to="/community" className="hover:text-amber-700 dark:hover:text-amber-400">Discussion Rooms</Link></li>
            <li><Link to="/pattern-lab" className="hover:text-amber-700 dark:hover:text-amber-400">Pattern Lab (Beta)</Link></li>
            <li><Link to="/archive" className="hover:text-amber-700 dark:hover:text-amber-400">Legacy Multi-Era Archive</Link></li>
            <li><Link to="/contributors" className="hover:text-amber-700 dark:hover:text-amber-400">Contributors Directory</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-bold text-stone-900 dark:text-stone-100 mb-3 text-sm">
            Documentation
          </h4>
          <ul className="space-y-1.5">
            <li><Link to="/about" className="hover:text-amber-700 dark:hover:text-amber-400">About the Project</Link></li>
            <li><Link to="/methodology" className="hover:text-amber-700 dark:hover:text-amber-400">Archival Methodology</Link></li>
            <li><Link to="/guidelines" className="hover:text-amber-700 dark:hover:text-amber-400">Community Guidelines</Link></li>
            <li><Link to="/changelog" className="hover:text-amber-700 dark:hover:text-amber-400">Changelog & Builds</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif font-bold text-stone-900 dark:text-stone-100 mb-3 text-sm">
            Station Status
          </h4>
          <div className="space-y-2 text-[11px] font-mono">
            <div className="flex items-center gap-1.5">
              {isOnline ? (
                <><Wifi size={13} className="text-emerald-500" /> <span>LOCAL STATION ACTIVE</span></>
              ) : (
                <><WifiOff size={13} className="text-amber-500" /> <span>OFFLINE / CACHED</span></>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-stone-400">
              <ShieldCheck size={13} />
              <span>STORY MODE: {storyAccessMode.toUpperCase()}</span>
            </div>
            <div>BUILD: 2026.08.19-RELEASE</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-4 border-t border-stone-200 dark:border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
        <div>
          © 2026 HEARTHLINE Folklore Research Collaborative. Local simulation mode.
        </div>
        <div className="flex gap-4">
          <Link to="/help" className="hover:underline">Help Center</Link>
          <Link to="/status" className="hover:underline">System Status</Link>
          <Link to="/settings" className="hover:underline">Preferences</Link>
        </div>
      </div>
    </footer>
  );
};
