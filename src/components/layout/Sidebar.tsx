import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import {
  Home,
  Map,
  BookOpen,
  Eye,
  Radio,
  MessagesSquare,
  FileEdit,
  Cpu,
  Archive,
  FolderKanban,
  Bookmark,
  Bell,
  HelpCircle,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  LogOut
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { visitor, logout } = useAuthProfile();
  const { playUiSound } = useSound();
  const { unreadNotificationCount, storyTier } = useStoryArg();
  const navigate = useNavigate();

  const primaryNav = [
    { to: '/home', label: 'Home', icon: Home },
    { to: '/atlas', label: 'Atlas', icon: Map },
    { to: '/legends', label: 'Legends', icon: BookOpen },
    { to: '/creatures', label: 'Creatures', icon: Eye },
    { to: '/sightings', label: 'Sightings', icon: Radio },
    { to: '/community', label: 'Community', icon: MessagesSquare },
    { to: '/field-notes', label: 'Field Notes', icon: FileEdit },
    { to: '/pattern-lab', label: 'Pattern Lab', icon: Cpu, badge: storyTier >= 1 ? 'ACTIVE' : undefined },
    { to: '/archive', label: 'Archive', icon: Archive },
    { to: '/case-notes', label: 'Case Notes', icon: FolderKanban },
    { to: '/saved', label: 'Saved', icon: Bookmark },
  ];

  const bottomNav = [
    { to: '/notifications', label: 'Notifications', icon: Bell, count: unreadNotificationCount },
    { to: '/help', label: 'Help', icon: HelpCircle },
    { to: '/profile', label: 'Profile', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = () => {
    playUiSound('open');
  };

  return (
    <aside
      className={`hidden md:flex flex-col bg-stone-50/70 dark:bg-stone-950/70 backdrop-blur border-r border-stone-200 dark:border-stone-800 transition-all duration-200 z-30 ${
        collapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Top Collapse Toggle */}
      <div className="flex items-center justify-between p-3 border-b border-stone-200 dark:border-stone-800">
        {!collapsed && (
          <span className="text-[11px] font-mono uppercase tracking-widest text-stone-500 font-semibold px-2">
            Workspace
          </span>
        )}
        <button
          type="button"
          onClick={() => {
            playUiSound('pin');
            setCollapsed(!collapsed);
          }}
          className="p-1.5 rounded-md text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors ml-auto"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Primary Links */}
      <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {primaryNav.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all group relative ${
                  isActive
                    ? 'bg-amber-600/10 dark:bg-amber-500/15 text-amber-900 dark:text-amber-300 font-semibold shadow-sm'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/60 hover:text-stone-900 dark:hover:text-stone-100'
                }`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && (
                <span className="truncate flex-1">{item.label}</span>
              )}
              {!collapsed && item.badge && (
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="p-2 border-t border-stone-200 dark:border-stone-800 space-y-0.5">
        {bottomNav.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={handleNavClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors relative ${
                  isActive
                    ? 'bg-amber-600/10 text-amber-900 dark:text-amber-300 font-semibold'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/60 hover:text-stone-900 dark:hover:text-stone-100'
                }`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon size={16} className="flex-shrink-0" />
              {!collapsed && <span className="truncate flex-1">{item.label}</span>}
              {item.count !== undefined && item.count > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[9px] font-bold">
                  {item.count}
                </span>
              )}
            </NavLink>
          );
        })}

        {/* Logout */}
        <button
          type="button"
          onClick={() => {
            playUiSound('open');
            logout();
            navigate('/');
          }}
          className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-xs font-medium text-stone-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/60 transition-colors"
          title={collapsed ? 'Sign Out' : undefined}
        >
          <LogOut size={16} className="flex-shrink-0" />
          {!collapsed && <span className="truncate">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};
