import React from 'react';
import { VisitorAvatar } from '../../types';
import { Eye, Compass, BookOpen, Feather, Key, Radio, Layers, Search } from 'lucide-react';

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
    const iconSize = Math.floor(size * 0.52);
    switch (symbol) {
      case 'compass':
        return <Compass size={iconSize} color={secondary} strokeWidth={2} />;
      case 'eye':
        return <Eye size={iconSize} color={secondary} strokeWidth={2} />;
      case 'branch':
      case 'feather':
        return <Feather size={iconSize} color={secondary} strokeWidth={2} />;
      case 'key':
        return <Key size={iconSize} color={secondary} strokeWidth={2} />;
      case 'spiral':
      case 'radio':
        return <Radio size={iconSize} color={secondary} strokeWidth={2} />;
      case 'folk-seal':
        return <Layers size={iconSize} color={secondary} strokeWidth={2} />;
      case 'lantern':
      default:
        return <Search size={iconSize} color={secondary} strokeWidth={2} />;
    }
  };

  const getBorderRadius = () => {
    switch (frame) {
      case 'square':
        return 'rounded-md';
      case 'octagon':
        return 'rounded-xl rotate-45';
      case 'shield':
        return 'rounded-t-lg rounded-b-3xl';
      case 'double-ring':
      case 'circle':
      default:
        return 'rounded-full';
    }
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden border-2 flex-shrink-0 transition-transform ${getBorderRadius()} ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderColor: primary,
        backgroundColor: background
      }}
    >
      <div className="flex items-center justify-center">{renderSymbol()}</div>
    </div>
  );
};
