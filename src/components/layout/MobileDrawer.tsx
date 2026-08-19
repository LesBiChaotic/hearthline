import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import { AvatarIcon } from '../profile/AvatarIcon';
import {
  X,
  BookOpen,
  Eye,
  Radio,
  FileEdit,
  Cpu,
  Archive,
  FolderKanban,
  Users,
  FolderTree,
  HelpCircle,
  Settings,
  Info,
  ShieldCheck,
  LogOut
} from 'lucide-react';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { visitor, isAuthenticated, logout } = useAuthProfile();
  const { playUiSound } = useSound();
  const { storyTier, storyAccessMode } = useStoryArg();

  if (!isOpen) return null;

  const links = [
    { to: '/legends', label: 'Folklore Legends', icon: BookOpen },
    { to: '/creatures', label: 'Creature Index', icon: Eye },
    { to: '/sightings', label: 'Eyewitness Sightings', icon: Radio },
    { to: '/media', label: 'Media & Transcripts', icon: Archive },
    { to: '/field-notes', label: 'Field Journal', icon: FileEdit },
    { to: '/pattern-lab', label: 'Pattern Lab Beta', icon: Cpu, badge: 'ARG' },
    { to: '/archive', label: 'Legacy Multi-Era Archive', icon: Archive },
    { to: '/case-notes', label: 'Case Notes & Theories', icon: FolderKanban },
    { to: '/contributors', label: 'Contributors Directory', icon: Users },
    { to: '/collections', label: 'Curated Collections', icon: FolderTree },
    { to: '/about', label: 'About & Methodology', icon: Info },
    { to: '/help', label: 'Field Research Help', icon: HelpCircle },
    { to: '/settings', label: 'Settings & Appearance', icon: Settings },
  ];

  return (
    <div className="md:hidden fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="relative w-4/5 max-w-xs bg-stone-50 dark:bg-stone-900 border-r border-stone-200 dark:border-stone-800 h-full flex flex-col z-10 shadow-2xl overflow-y-auto">
        {/* Header */}
        <div className="p-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-amber-700 text-white flex items-center justify-center font-bold text-xs">
              H
            </div>
            <div>
              <div className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
                HEARTHLINE
              </div>
              <div className="text-[9px] font-mono text-stone-500 uppercase">
                Living Folklore Atlas
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-stone-500 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Card if Authenticated */}
        {isAuthenticated && visitor && (
          <div className="p-3 m-3 rounded-xl bg-stone-100 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 flex items-center gap-3">
            <AvatarIcon avatar={visitor.avatar} size={36} />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate">
                {visitor.displayName}
              </div>
              <div className="text-[10px] font-mono text-stone-500 truncate">
                @{visitor.handle}
              </div>
            </div>
          </div>
        )}

        {/* Links */}
        <div className="flex-1 py-2 px-3 space-y-1">
          {links.map(link => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => {
                  playUiSound('open');
                  onClose();
                }}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-600/15 text-amber-900 dark:text-amber-300 font-bold'
                      : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800/60'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon size={17} className="text-stone-500" />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Footer info in drawer */}
        <div className="p-4 border-t border-stone-200 dark:border-stone-800 text-stone-500 text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase">Story Access</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              {storyAccessMode.toUpperCase()}
            </span>
          </div>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => {
                logout();
                onClose();
              }}
              className="w-full mt-2 py-1.5 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-lg flex items-center justify-center gap-1.5"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Link
                to="/login"
                onClick={onClose}
                className="text-center py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-lg"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                onClick={onClose}
                className="text-center py-1.5 text-xs font-semibold bg-amber-700 text-white rounded-lg"
              >
                Join
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
