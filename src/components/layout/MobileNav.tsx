import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { Home, Map, MessagesSquare, Bookmark, User } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { isAuthenticated } = useAuthProfile();
  const { playUiSound } = useSound();

  const items = [
    { to: isAuthenticated ? '/home' : '/', label: 'Home', icon: Home },
    { to: '/atlas', label: 'Atlas', icon: Map },
    { to: '/community', label: 'Community', icon: MessagesSquare },
    { to: '/saved', label: 'Saved', icon: Bookmark },
    { to: isAuthenticated ? '/profile' : '/login', label: 'Profile', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-stone-50/95 dark:bg-stone-950/95 backdrop-blur border-t border-stone-200 dark:border-stone-800 pb-safe">
      <div className="flex items-center justify-around h-14 max-w-md mx-auto px-2">
        {items.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => playUiSound('open')}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-14 py-1 text-[10px] font-medium transition-colors ${
                  isActive
                    ? 'text-amber-700 dark:text-amber-400 font-bold'
                    : 'text-stone-500 hover:text-stone-900 dark:hover:text-stone-200'
                }`
              }
            >
              <Icon size={20} className="mb-0.5" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
