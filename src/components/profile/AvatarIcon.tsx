import React from 'react';
import { VisitorAvatar } from '../../types';
import {
  Eye,
  Compass,
  BookOpen,
  Feather,
  Key,
  Radio,
  Layers,
  Search,
  Flame,
  Bug,
  Disc,
  Mic,
  MapPin,
  FileText,
  TowerControl,
  Sparkles,
  Mountain,
  TreePine,
  Shield,
  Stamp
} from 'lucide-react';

interface AvatarIconProps {
  avatar?: VisitorAvatar;
  size?: number;
  className?: string;
}

export const AvatarIcon: React.FC<AvatarIconProps> = ({
  avatar,
  size = 40,
  className = ''
}) => {
  const primary = avatar?.colors?.primary || '#be895b';
  const secondary = avatar?.colors?.secondary || '#341f17';
  const background = avatar?.colors?.background || '#f5f0e6';
  const symbol = avatar?.faceOrSymbol || 'lantern';
  const frame = avatar?.frame || 'circle';

  const renderSymbol = () => {
    const iconSize = Math.max(14, Math.floor(size * 0.52));
    switch (symbol) {
      case 'lantern':
      case 'flame':
        return <Flame size={iconSize} color={secondary} strokeWidth={2} />;
      case 'moth':
      case 'butterfly':
        return <Bug size={iconSize} color={secondary} strokeWidth={2} />;
      case 'river stone':
      case 'stone':
        return <Disc size={iconSize} color={secondary} strokeWidth={2} />;
      case 'field recorder':
      case 'recorder':
      case 'mic':
        return <Mic size={iconSize} color={secondary} strokeWidth={2} />;
      case 'old key':
      case 'key':
        return <Key size={iconSize} color={secondary} strokeWidth={2} />;
      case 'fox':
      case 'animal':
        return <Sparkles size={iconSize} color={secondary} strokeWidth={2} />;
      case 'map pin':
      case 'pin':
        return <MapPin size={iconSize} color={secondary} strokeWidth={2} />;
      case 'notebook':
      case 'book':
        return <BookOpen size={iconSize} color={secondary} strokeWidth={2} />;
      case 'radio tower':
      case 'tower':
      case 'radio':
        return <TowerControl size={iconSize} color={secondary} strokeWidth={2} />;
      case 'compass':
        return <Compass size={iconSize} color={secondary} strokeWidth={2} />;
      case 'eye':
        return <Eye size={iconSize} color={secondary} strokeWidth={2} />;
      case 'feather':
      case 'quill':
        return <Feather size={iconSize} color={secondary} strokeWidth={2} />;
      case 'mountain':
      case 'ridge':
        return <Mountain size={iconSize} color={secondary} strokeWidth={2} />;
      case 'pine':
      case 'tree':
        return <TreePine size={iconSize} color={secondary} strokeWidth={2} />;
      case 'folk-seal':
      case 'layers':
      default:
        return <Layers size={iconSize} color={secondary} strokeWidth={2} />;
    }
  };

  const getFrameClasses = () => {
    switch (frame) {
      case 'square':
        return 'rounded-xl';
      case 'octagon':
        return 'rounded-2xl rotate-45';
      case 'shield':
        return 'rounded-t-lg rounded-b-3xl';
      case 'lens':
        return 'rounded-full ring-2 ring-stone-400/40 ring-offset-1';
      case 'stamp':
        return 'rounded-md border-dashed';
      case 'double-ring':
        return 'rounded-full ring-2 ring-amber-600/30';
      case 'circle':
      default:
        return 'rounded-full';
    }
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden border-2 flex-shrink-0 transition-transform ${getFrameClasses()} ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderColor: primary,
        backgroundColor: background
      }}
    >
      <div className={`flex items-center justify-center ${frame === 'octagon' ? '-rotate-45' : ''}`}>
        {renderSymbol()}
      </div>
    </div>
  );
};
