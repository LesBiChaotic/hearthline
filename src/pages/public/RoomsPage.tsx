import React from 'react';
import { Link } from 'react-router-dom';
import { mockRooms, mockThreads } from '../../mockData/communityData';
import {
  MessagesSquare,
  Compass,
  BookOpen,
  FileText,
  Radio,
  MapPin,
  ArrowRight
} from 'lucide-react';

export const RoomsPage: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'field-reports':
        return Compass;
      case 'archival':
        return BookOpen;
      case 'linguistic':
        return FileText;
      case 'audio-media':
        return Radio;
      case 'town-mysteries':
        return MapPin;
      default:
        return MessagesSquare;
    }
  };

  return (
    <div className="py-8 px-4 max-w-5xl mx-auto space-y-8">
      <div className="border-b border-stone-200 dark:border-stone-800 pb-4">
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
          ROOMS DIRECTORY
        </span>
        <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
          Research Discussion Rooms
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Specialized discussion channels organized by research discipline and evidence category.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {mockRooms.map(room => {
          const Icon = getIcon(room.id);
          const roomThreads = mockThreads.filter(t => t.roomId === room.id);

          return (
            <div
              key={room.id}
              className="p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle flex flex-col justify-between hover:border-amber-600/60 transition-all"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                      {room.name}
                    </h3>
                    <span className="text-xs font-mono text-stone-500">
                      {roomThreads.length} ACTIVE THREADS
                    </span>
                  </div>
                </div>

                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {room.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex justify-end">
                <Link
                  to={`/community`}
                  className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-700 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  Enter Room <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
