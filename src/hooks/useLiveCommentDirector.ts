import { useState, useRef } from 'react';
import { CommunityPost } from '../types';
import { useSound } from '../context/SoundContext';
import { useStoryArg } from '../context/StoryArgContext';

export interface AuthoredReplyTemplate {
  triggerKeywords: string[];
  delayMs: number;
  author: {
    name: string;
    handle: string;
    avatar: string;
    role: string;
  };
  contentTemplate: (userText: string) => string;
  minStoryTier?: number;
}

export const authoredReplyLibrary: AuthoredReplyTemplate[] = [
  // --- NORMAL FOLKLORE CASCADES ---
  {
    triggerKeywords: ['source', 'citation', 'newsletter', 'book', 'scan', 'parish', 'where did this come from', 'gorsebridge', 'archive', 'reference'],
    delayMs: 4500,
    author: {
      name: 'Old Mile 9',
      handle: 'oldmile9',
      avatar: 'compass',
      role: 'Turnpike Historian'
    },
    contentTemplate: () =>
      `I have a 1988 parish newsletter scan in my cabinet that matches this. Uploading the citation to the archival room now.`
  },
  {
    triggerKeywords: ['source', 'citation', 'newsletter', 'book', 'scan', 'parish', 'where did this come from', 'gorsebridge', 'archive', 'reference'],
    delayMs: 9500,
    author: {
      name: 'One Bad Map',
      handle: 'onebadmap',
      avatar: 'pin',
      role: 'Cartographic Researcher'
    },
    contentTemplate: () =>
      `Keep in mind the road and boundary names changed in 1992 after the county realignment, so older accounts will look like a completely different parish.`
  },
  {
    triggerKeywords: ['source', 'citation', 'newsletter', 'book', 'scan', 'parish', 'where did this come from', 'gorsebridge', 'archive', 'reference'],
    delayMs: 15500,
    author: {
      name: 'Imani Vey',
      handle: 'mod_imani',
      avatar: 'layers',
      role: 'Community Director'
    },
    contentTemplate: () =>
      `Added the cross-reference to the township dossier and marked the newer blog retelling as secondary. Thanks for catching that!`
  },
  {
    triggerKeywords: ['source', 'citation', 'newsletter', 'book', 'scan', 'parish', 'where did this come from', 'gorsebridge', 'archive', 'reference'],
    delayMs: 22000,
    author: {
      name: 'Mill Ghost Wife',
      handle: 'millghostwife',
      avatar: 'quill',
      role: 'Textile Archivist'
    },
    contentTemplate: () =>
      `My grandmother used the older parish name when she lived near the flumes. I can ask her if she still remembers the oral nursery rhyme.`
  },

  // --- ARG / ANOMALY CASCADES ---
  {
    triggerKeywords: ['shoulder', 'angle', 'why do they look the same', 'same creature', 'same monster', 'identical', 'composite', 'pins', 'collar', 'hollow man', '14.2'],
    delayMs: 5000,
    author: {
      name: 'Eamon Price',
      handle: 'skepticaleamon',
      avatar: 'compass',
      role: 'Volunteer Mod'
    },
    contentTemplate: (userText: string) =>
      `Because people copy monster descriptions online. When one person posts about a dropped shoulder, three others remember their own sighting that way.`
  },
  {
    triggerKeywords: ['shoulder', 'angle', 'why do they look the same', 'same creature', 'same monster', 'identical', 'composite', 'pins', 'collar', 'hollow man', '14.2'],
    delayMs: 11000,
    author: {
      name: 'Lucia Mendez',
      handle: 'luciawalkshome',
      avatar: 'radio',
      role: 'Oral History Fellow'
    },
    contentTemplate: () =>
      `Eamon, the older report predates the forum by forty years. The 1938 glass plate negative in Ash River has the exact same 14-degree angle.`
  },
  {
    triggerKeywords: ['shoulder', 'angle', 'why do they look the same', 'same creature', 'same monster', 'identical', 'composite', 'pins', 'collar', 'hollow man', '14.2'],
    delayMs: 17500,
    author: {
      name: 'Imani Vey',
      handle: 'mod_imani',
      avatar: 'layers',
      role: 'Community Director'
    },
    contentTemplate: () =>
      `Please stop merging these entries in Pattern Lab until we've checked the complete source chain. We don't want automated reconciliation running unchecked.`
  },
  {
    triggerKeywords: ['shoulder', 'angle', 'why do they look the same', 'same creature', 'same monster', 'identical', 'composite', 'pins', 'collar', 'hollow man', '14.2'],
    delayMs: 24000,
    author: {
      name: 'Jonah Pell',
      handle: 'jonah_p',
      avatar: 'key',
      role: 'Inactive Founder (1997)'
    },
    minStoryTier: 2,
    contentTemplate: () =>
      `you checked this in 2002`
  }
];

export const useLiveCommentDirector = (threadId: string, onReplyArrived?: (reply: CommunityPost) => void) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const { playUiSound } = useSound();
  const { addNotification, storyTier } = useStoryArg();
  const hasPlayedSoundRef = useRef(false);

  const triggerDirectorCascade = (userContent: string, userPostId: string) => {
    const textLower = userContent.toLowerCase();
    setIsSimulating(true);
    hasPlayedSoundRef.current = false;

    // Filter matched replies based on keywords and storyTier
    let matchedReplies = authoredReplyLibrary.filter((item: AuthoredReplyTemplate) => {
      const keywordMatch = item.triggerKeywords.some((k: string) => textLower.includes(k));
      const tierMatch = item.minStoryTier === undefined || storyTier >= item.minStoryTier;
      return keywordMatch && tierMatch;
    });

    if (matchedReplies.length === 0) {
      matchedReplies = authoredReplyLibrary.slice(0, 3);
    }

    setPendingCount(matchedReplies.length);

    // Deliver matched replies sequentially with delays
    matchedReplies.forEach((template: AuthoredReplyTemplate, index: number) => {
      const delay = template.delayMs;
      setTimeout(() => {
        const replyPost: CommunityPost = {
          id: `post-reply-${Date.now()}-${index}`,
          threadId,
          authorId: template.author.handle,
          authorName: template.author.name,
          authorHandle: template.author.handle,
          authorAvatar: template.author.avatar,
          authorRole: template.author.role,
          createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
          content: template.contentTemplate(userContent),
          reactions: { agree: 2, insightful: 4 }
        };

        // CRITICAL RULE: Play sound ONLY on first live reply, not every one of 5
        if (!hasPlayedSoundRef.current) {
          playUiSound('notify');
          hasPlayedSoundRef.current = true;
        }

        addNotification({
          title: `Reply from ${template.author.name}`,
          message: `${template.author.name} commented: "${replyPost.content.slice(0, 60)}..."`,
          link: `/community/thread/${threadId}`,
          category: 'reply'
        });

        if (onReplyArrived) {
          onReplyArrived(replyPost);
        }

        setPendingCount(prev => Math.max(0, prev - 1));

        if (index === matchedReplies.length - 1) {
          setIsSimulating(false);
        }
      }, delay);
    });
  };

  return {
    isSimulating,
    pendingCount,
    triggerDirectorCascade
  };
};
