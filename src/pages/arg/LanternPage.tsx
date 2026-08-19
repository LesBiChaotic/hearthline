import React from 'react';
import { Link } from 'react-router-dom';
import { mockArchiveItems } from '../../mockData/legacyArchives';
import { Lantern2007 } from '../../components/archive/Lantern2007';
import { useSound } from '../../context/SoundContext';
import { ArrowLeft } from 'lucide-react';

export const LanternPage: React.FC = () => {
  const { setAmbientTone } = useSound();
  const item = mockArchiveItems.find(a => a.era === '2007') || mockArchiveItems[2];

  React.useEffect(() => {
    setAmbientTone('lantern');
    return () => setAmbientTone('none');
  }, []);

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-6">
      <Link
        to="/archive"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Archive Vault
      </Link>

      <Lantern2007 item={item} />
    </div>
  );
};
