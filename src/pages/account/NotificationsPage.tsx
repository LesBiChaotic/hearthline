import React from 'react';
import { Link } from 'react-router-dom';
import { useStoryArg } from '../../context/StoryArgContext';
import { useSound } from '../../context/SoundContext';
import { Bell, CheckCheck, Sparkles, MessageCircle, Radio, ShieldCheck, ArrowRight } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useStoryArg();
  const { playUiSound } = useSound();

  const getIcon = (category: string) => {
    switch (category) {
      case 'reply':
        return MessageCircle;
      case 'sighting':
        return Radio;
      case 'unlock':
      case 'story':
        return Sparkles;
      default:
        return Bell;
    }
  };

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
            TELEMETRY DISPATCHES
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Station Notifications
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Live replies from fellow researchers, verified sightings alerts, and archival synthesis events.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playUiSound('pin');
            markAllNotificationsRead();
          }}
          className="px-3.5 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-xs font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-1.5"
        >
          <CheckCheck size={15} /> Mark All Read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map(n => {
          const Icon = getIcon(n.category);
          return (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                !n.read
                  ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-300 dark:border-amber-900/60 shadow-sm'
                  : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800'
              }`}
            >
              <div className="flex items-start gap-3 flex-1">
                <div className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-amber-700 dark:text-amber-400 mt-0.5">
                  <Icon size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100">
                      {n.title}
                    </h3>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                    )}
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                    {n.message}
                  </p>
                  <div className="text-[10px] font-mono text-stone-400 mt-2">
                    {n.timestamp}
                  </div>
                </div>
              </div>

              <Link
                to={n.link}
                className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors self-center"
              >
                <ArrowRight size={16} />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};
