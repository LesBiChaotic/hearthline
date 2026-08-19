import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockThreads, mockRooms } from '../../mockData/communityData';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import {
  MessagesSquare,
  Search,
  Plus,
  Pin,
  Tag,
  MessageCircle,
  Filter,
  ArrowRight
} from 'lucide-react';

export const CommunityPage: React.FC = () => {
  const { isAuthenticated, visitor } = useAuthProfile();
  const { playUiSound } = useSound();

  const [selectedRoom, setSelectedRoom] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [showNewThreadModal, setShowNewThreadModal] = useState(false);
  const [threads, setThreads] = useState(mockThreads);

  // New Thread Form State
  const [newTitle, setNewTitle] = useState('');
  const [newRoomId, setNewRoomId] = useState('field-reports');
  const [newContent, setNewContent] = useState('');

  const filteredThreads = threads.filter(th => {
    const matchesRoom = selectedRoom === 'all' || th.roomId === selectedRoom;
    const matchesQuery =
      th.title.toLowerCase().includes(query.toLowerCase()) ||
      th.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      th.authorName.toLowerCase().includes(query.toLowerCase());
    return matchesRoom && matchesQuery;
  });

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    playUiSound('comment');
    const newThread = {
      id: `thread-${Date.now()}`,
      roomId: newRoomId,
      title: newTitle,
      authorId: visitor?.handle || 'guest',
      authorName: visitor?.displayName || 'Folklore Observer',
      authorHandle: visitor?.handle || 'guest',
      authorAvatar: visitor?.avatar?.faceOrSymbol || 'lantern',
      authorRole: visitor?.researchStyle || 'Field Researcher',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      pin: false,
      tags: ['field-observation', newRoomId],
      postCount: 1,
      excerpt: newContent.slice(0, 120) + '...',
      posts: [
        {
          id: `post-${Date.now()}`,
          threadId: `thread-${Date.now()}`,
          authorId: visitor?.handle || 'guest',
          authorName: visitor?.displayName || 'Folklore Observer',
          authorHandle: visitor?.handle || 'guest',
          authorAvatar: visitor?.avatar?.faceOrSymbol || 'lantern',
          authorRole: visitor?.researchStyle || 'Field Researcher',
          createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
          content: newContent,
          reactions: { agree: 1 }
        }
      ]
    };

    setThreads([newThread, ...threads]);
    setShowNewThreadModal(false);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="py-8 px-4 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold">
            COLLABORATIVE FORUM
          </span>
          <h1 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
            Community Research Threads
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Peer analysis, transcription debate, and cross-county concordance verification.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playUiSound('open');
            setShowNewThreadModal(true);
          }}
          className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-sm self-start sm:self-auto"
        >
          <Plus size={16} />
          New Field Thread
        </button>
      </div>

      {/* Room Tabs & Search */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedRoom('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
              selectedRoom === 'all'
                ? 'bg-amber-700 text-white shadow-sm'
                : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200'
            }`}
          >
            All Rooms
          </button>
          {mockRooms.map(r => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRoom(r.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                selectedRoom === r.id
                  ? 'bg-amber-700 text-white shadow-sm'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 hover:bg-stone-200'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search discussion threads, authors, keywords..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
          />
        </div>
      </div>

      {/* Threads List */}
      <div className="space-y-4">
        {filteredThreads.map(th => (
          <Link
            key={th.id}
            to={`/community/thread/${th.id}`}
            className="block p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle hover:border-amber-600/60 transition-all group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  {th.pin && (
                    <span className="flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
                      <Pin size={11} /> PINNED
                    </span>
                  )}
                  <span className="text-xs font-mono text-stone-500 uppercase">
                    ROOM: {th.roomId}
                  </span>
                  <span className="text-xs font-mono text-stone-400">
                    • {th.createdAt}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 dark:text-stone-100 group-hover:text-amber-600 transition-colors">
                  {th.title}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
                  {th.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-stone-500">
                  <span className="font-semibold text-stone-700 dark:text-stone-300">
                    By {th.authorName} ({th.authorRole})
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={14} /> {th.postCount} replies
                  </span>
                </div>
              </div>

              <div className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-400 group-hover:text-amber-600 group-hover:bg-amber-50 dark:group-hover:bg-amber-950/40 transition-colors self-center">
                <ArrowRight size={18} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* New Thread Modal */}
      {showNewThreadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
              Start a New Research Discussion
            </h3>

            <form onSubmit={handleCreateThread} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  Target Room
                </label>
                <select
                  value={newRoomId}
                  onChange={e => setNewRoomId(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none"
                >
                  {mockRooms.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  Thread Title
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="Summarize your observation or hypothesis..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  Observation / Analysis Body
                </label>
                <textarea
                  value={newContent}
                  onChange={e => setNewContent(e.target.value)}
                  placeholder="Provide timestamps, location coordinates, or archival citations..."
                  rows={5}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600 font-sans"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewThreadModal(false)}
                  className="px-4 py-2 text-xs font-medium rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-600 text-white shadow-sm"
                >
                  Publish Field Thread
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
