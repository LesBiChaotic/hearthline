import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useThemeFont } from '../../context/ThemeFontContext';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSearchModal } from '../../context/SearchModalContext';
import { AvatarIcon } from '../profile/AvatarIcon';
import { Search, Bell, Sun, Moon, Volume2, VolumeX, Menu, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenMobileDrawer?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileDrawer }) => {
  const { visitor, isAuthenticated } = useAuthProfile();
  const { theme, setTheme } = useThemeFont();
  const { uiSoundEnabled, setUiSoundEnabled, playUiSound } = useSound();
  const { unreadNotificationCount, storyTier, storyAccessMode } = useStoryArg();
  const { openSearch } = useSearchModal();
  const navigate = useNavigate();

  const toggleTheme = () => {
    playUiSound('pin');
    if (theme === 'dark') {
      setTheme('light');
    } else if (theme === 'light') {
      setTheme('dark');
    } else {
      setTheme('dark');
    }
  };

  const toggleSound = () => {
    const next = !uiSoundEnabled;
    setUiSoundEnabled(next);
    if (next) playUiSound('notify');
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur border-b border-stone-200 dark:border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
        {/* Left: Mobile Drawer Trigger + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileDrawer}
            className="md:hidden p-1.5 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800"
            aria-label="Open Navigation Drawer"
          >
            <Menu size={22} />
          </button>

          <Link
            to={isAuthenticated ? '/home' : '/'}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-700 dark:bg-amber-600 flex items-center justify-center text-white shadow-sm flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth="2.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3v18" strokeDasharray="2 2" />
                <polygon points="12,6 17,17 7,17" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-base sm:text-lg tracking-tight text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                HEARTHLINE
              </span>
              <span className="hidden sm:inline text-[9px] font-mono uppercase tracking-widest text-stone-500 -mt-1">
                Living Folklore Atlas
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Search trigger bar */}
        <div className="flex-1 max-w-md mx-2 sm:mx-4">
          <button
            type="button"
            onClick={() => {
              playUiSound('open');
              openSearch();
            }}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:border-amber-600/50 text-xs sm:text-sm transition-all"
          >
            <div className="flex items-center gap-2 truncate">
              <Search size={15} />
              <span className="truncate">Search folklore, towns, sightings...</span>
            </div>
            <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] font-mono bg-stone-200 dark:bg-stone-800 rounded text-stone-500">
              Ctrl+K
            </kbd>
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Story Access Tier indicator if mid-game or preview */}
          {storyTier > 0 && (
            <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
              <ShieldCheck size={12} />
              <span>TIER {storyTier}</span>
            </div>
          )}

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            className={`p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors ${
              uiSoundEnabled ? 'text-amber-600 dark:text-amber-400' : 'text-stone-400'
            }`}
            title={uiSoundEnabled ? 'Sound Enabled' : 'Sound Muted'}
            aria-label="Toggle Sound"
          >
            {uiSoundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors"
            title="Toggle Light/Dark Theme"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notifications */}
          <Link
            to="/notifications"
            className="relative p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-bold flex items-center justify-center animate-pulse">
                {unreadNotificationCount}
              </span>
            )}
          </Link>

          {/* Profile / Auth Button */}
          {isAuthenticated && visitor ? (
            <Link
              to="/profile"
              className="flex items-center gap-2 pl-1 sm:pl-2 hover:opacity-85 transition-opacity"
            >
              <AvatarIcon avatar={visitor.avatar} size={30} />
              <span className="hidden sm:inline text-xs font-semibold text-stone-800 dark:text-stone-200 max-w-[100px] truncate">
                {visitor.displayName}
              </span>
            </Link>
          ) : (
            <div className="flex items-center gap-1.5 ml-1">
              <Link
                to="/login"
                className="px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 rounded-md"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-2.5 py-1 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-600 rounded-md shadow-sm hidden xs:inline-block"
              >
                Join
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
