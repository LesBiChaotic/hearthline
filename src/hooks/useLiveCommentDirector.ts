import { useState } from 'react';
import { CommunityPost } from '../types';
import { authoredReplyLibrary, AuthoredReplyTemplate } from '../mockData/communityData';
import { useSound } from '../context/SoundContext';
import { useStoryArg } from '../context/StoryArgContext';

export const useLiveCommentDirector = (threadId: string, onReplyArrived?: (reply: CommunityPost) => void) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const { playUiSound } = useSound();
  const { addNotification } = useStoryArg();

  const triggerDirectorCascade = (userContent: string, userPostId: string) => {
    const textLower = userContent.toLowerCase();
    setIsSimulating(true);

    // Select matched replies based on keywords
    let matchedReplies = authoredReplyLibrary.filter((item: AuthoredReplyTemplate) =>
      item.triggerKeywords.some((k: string) => textLower.includes(k))
    );

    if (matchedReplies.length === 0) {
      matchedReplies = [authoredReplyLibrary[0]];
    }

    // Deliver matched replies sequentially with delays
    matchedReplies.forEach((template: AuthoredReplyTemplate, index: number) => {
      const delay = (template.delayMs || 3200) + index * 2500;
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

        playUiSound('notify');
        addNotification({
          title: `Reply from ${template.author.name}`,
          message: `${template.author.name} commented on your thread observation.`,
          link: `/community/thread/${threadId}`,
          category: 'reply'
        });

        if (onReplyArrived) {
          onReplyArrived(replyPost);
        }

        if (index === matchedReplies.length - 1) {
          setIsSimulating(false);
        }
      }, delay);
    });
  };

  return {
    isSimulating,
    triggerDirectorCascade
  };
};
