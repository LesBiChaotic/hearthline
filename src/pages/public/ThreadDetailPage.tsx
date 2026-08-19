import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockThreads } from '../../mockData/communityData';
import { CommunityPost } from '../../types';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { useSound } from '../../context/SoundContext';
import { useLiveCommentDirector } from '../../hooks/useLiveCommentDirector';
import { AvatarIcon } from '../../components/profile/AvatarIcon';
import {
  MessagesSquare,
  Send,
  ThumbsUp,
  Sparkles,
  AlertCircle,
  Pin,
  ArrowLeft,
  Loader2,
  Bookmark,
  ChevronDown,
  ArrowDown
} from 'lucide-react';

export const ThreadDetailPage: React.FC = () => {
  const { threadId } = useParams<{ threadId: string }>();
  const { visitor, isAuthenticated, toggleFollowItem, isFollowing, recordAccountHistory } = useAuthProfile();
  const { playUiSound } = useSound();

  const initialThread = mockThreads.find(t => t.id === threadId) || mockThreads[0];
  const [thread, setThread] = useState(initialThread);
  const [newCommentText, setNewCommentText] = useState('');
  const [unreadRepliesCount, setUnreadRepliesCount] = useState(0);

  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);

  // Check scroll position to avoid yanking user when reading above
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const distanceFromBottom = documentHeight - (scrollTop + windowHeight);

      const near = distanceFromBottom < 220;
      isNearBottomRef.current = near;

      if (near) {
        setUnreadRepliesCount(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Live Comment Director hook
  const { isSimulating, triggerDirectorCascade } = useLiveCommentDirector(
    thread.id,
    (arrivedReply: CommunityPost) => {
      setThread(prev => ({
        ...prev,
        postCount: prev.postCount + 1,
        posts: [...prev.posts, arrivedReply]
      }));

      // Scroll safely based on user reading position
      if (isNearBottomRef.current) {
        setTimeout(() => {
          bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setUnreadRepliesCount(prev => prev + 1);
      }
    }
  );

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    playUiSound('comment');
    const userPost: CommunityPost = {
      id: `post-user-${Date.now()}`,
      threadId: thread.id,
      authorId: visitor?.handle || 'guest_observer',
      authorName: visitor?.displayName || 'Local Observer',
      authorHandle: visitor?.handle || 'guest_observer',
      authorAvatar: visitor?.avatar?.faceOrSymbol || 'lantern',
      authorRole: visitor?.researchStyle || 'Field Observer',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      content: newCommentText,
      reactions: { agree: 1 }
    };

    setThread(prev => ({
      ...prev,
      postCount: prev.postCount + 1,
      posts: [...prev.posts, userPost]
    }));

    recordAccountHistory('comment', `Commented on "${thread.title}"`, `Contributed field observation to room ${thread.roomId}.`);

    const textToCascade = newCommentText;
    setNewCommentText('');

    // Smooth scroll down for own comment
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    // Trigger the authored reply cascade!
    triggerDirectorCascade(textToCascade, userPost.id);
  };

  const handleReaction = (postId: string, type: 'agree' | 'insightful' | 'disturbed') => {
    playUiSound('pin');
    setThread(prev => ({
      ...prev,
      posts: prev.posts.map(p => {
        if (p.id !== postId) return p;
        const currentCount = p.reactions[type] || 0;
        return {
          ...p,
          reactions: {
            ...p.reactions,
            [type]: currentCount + 1
          }
        };
      })
    }));
  };

  const scrollToBottom = () => {
    playUiSound('pin');
    setUnreadRepliesCount(0);
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const following = isFollowing('thread', thread.id);

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-6 relative">
      {/* Back Link & Follow Toggle */}
      <div className="flex items-center justify-between">
        <Link
          to="/community"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
        >
          <ArrowLeft size={14} /> Back to Discussion Rooms
        </Link>

        <button
          type="button"
          onClick={() => {
            playUiSound('save');
            toggleFollowItem({
              type: 'thread',
              id: thread.id,
              title: thread.title,
              followedAt: new Date().toISOString()
            });
          }}
          className={`px-3 py-1 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-colors ${
            following
              ? 'border-amber-600 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold'
              : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400'
          }`}
        >
          <Bookmark size={13} className={following ? 'fill-current' : ''} />
          {following ? 'Following Thread' : 'Follow Thread'}
        </button>
      </div>

      {/* Thread Title Header */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-subtle space-y-3">
        <div className="flex items-center gap-2">
          {thread.pin && (
            <span className="flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
              <Pin size={11} /> PINNED
            </span>
          )}
          <span className="text-xs font-mono text-stone-500 uppercase">
            ROOM: {thread.roomId}
          </span>
          <span className="text-xs font-mono text-stone-400">
            • {thread.createdAt}
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 leading-snug">
          {thread.title}
        </h1>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {thread.tags.map(tag => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Posts & Comments Stream */}
      <div className="space-y-4">
        {thread.posts.map((post, idx) => (
          <div
            key={post.id}
            className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-subtle space-y-3 transition-colors"
          >
            <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-3">
              <div className="flex items-center gap-3">
                <AvatarIcon
                  avatar={{
                    iconStyle: 'folk-seal',
                    faceOrSymbol: post.authorAvatar,
                    colors: { primary: '#be895b', secondary: '#341f17', background: '#f5f0e6' },
                    frame: 'circle',
                    background: 'solid',
                    badge: post.authorRole,
                    expression: 'observant'
                  }}
                  size={36}
                />
                <div>
                  <div className="text-xs font-bold text-stone-900 dark:text-stone-100">
                    {post.authorName}
                  </div>
                  <div className="text-[10px] font-mono text-stone-500">
                    @{post.authorHandle} • {post.authorRole}
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-mono text-stone-400">
                #{idx + 1} • {post.createdAt}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-line">
              {post.content}
            </p>

            {/* Post Reactions */}
            <div className="flex items-center gap-2 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs">
              <button
                type="button"
                onClick={() => handleReaction(post.id, 'agree')}
                className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-100 text-stone-700 dark:text-stone-300 flex items-center gap-1 text-[11px] transition-colors"
              >
                <ThumbsUp size={12} />
                <span>Agree ({post.reactions.agree || 0})</span>
              </button>

              <button
                type="button"
                onClick={() => handleReaction(post.id, 'insightful')}
                className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-amber-100 text-stone-700 dark:text-stone-300 flex items-center gap-1 text-[11px] transition-colors"
              >
                <Sparkles size={12} className="text-amber-500" />
                <span>Insightful ({post.reactions.insightful || 0})</span>
              </button>

              <button
                type="button"
                onClick={() => handleReaction(post.id, 'disturbed')}
                className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-rose-100 text-stone-700 dark:text-stone-300 flex items-center gap-1 text-[11px] transition-colors"
              >
                <AlertCircle size={12} className="text-rose-500" />
                <span>Disturbed ({post.reactions.disturbed || 0})</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Live Simulation Indicator */}
      {isSimulating && (
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-800 dark:text-amber-300 flex items-center gap-2 animate-pulse">
          <Loader2 size={15} className="animate-spin text-amber-600" />
          <span>Regional contributors are reviewing your observation...</span>
        </div>
      )}

      {/* Anchor for smooth scroll append */}
      <div ref={bottomRef} />

      {/* Floating Pill when User is Reading Above */}
      {unreadRepliesCount > 0 && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <button
            type="button"
            onClick={scrollToBottom}
            className="px-4 py-2 rounded-full bg-amber-700 hover:bg-amber-600 text-white font-sans text-xs font-bold shadow-xl border border-amber-500/40 flex items-center gap-2"
          >
            <ArrowDown size={14} className="animate-bounce" />
            <span>{unreadRepliesCount} new {unreadRepliesCount === 1 ? 'reply' : 'replies'} — Tap to jump</span>
          </button>
        </div>
      )}

      {/* Reply Input Box */}
      <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl p-4 sm:p-6 shadow-elevation space-y-3 sticky bottom-2 z-30">
        <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold">
          Submit Observation or Counter-Evidence
        </h4>
        <form onSubmit={handleAddComment} className="space-y-3">
          <textarea
            value={newCommentText}
            onChange={e => setNewCommentText(e.target.value)}
            placeholder="Contribute your field observation, citation, or acoustic analysis..."
            rows={2}
            className="w-full p-3 text-xs sm:text-sm rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 outline-none focus:border-amber-600 font-sans"
            required
          />
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-stone-400 font-mono truncate max-w-[200px]">
              Posting as: @{visitor?.handle || 'guest_observer'}
            </span>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-sm flex-shrink-0"
            >
              <Send size={14} />
              Post Reply
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
