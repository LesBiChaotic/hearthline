import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthProfile } from '../../context/AuthProfileContext';
import { AvatarBuilder } from '../../components/profile/AvatarBuilder';
import { ArrowLeft } from 'lucide-react';

export const AvatarCustomizerPage: React.FC = () => {
  const { visitor, updateAvatar } = useAuthProfile();
  const navigate = useNavigate();

  return (
    <div className="py-8 px-4 max-w-3xl mx-auto space-y-6">
      <Link
        to="/profile"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Profile
      </Link>

      <AvatarBuilder
        initialAvatar={visitor?.avatar}
        onSave={avatar => {
          updateAvatar(avatar);
          navigate('/profile');
        }}
        onCancel={() => navigate('/profile')}
      />
    </div>
  );
};
