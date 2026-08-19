import React from 'react';
import { Link } from 'react-router-dom';
import { mockArchiveItems } from '../../mockData/legacyArchives';
import { Backroad1997 } from '../../components/archive/Backroad1997';
import { ArrowLeft } from 'lucide-react';

export const BackroadPage: React.FC = () => {
  const item = mockArchiveItems.find(a => a.era === '1997') || mockArchiveItems[0];

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto space-y-6">
      <Link
        to="/archive"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Archive Vault
      </Link>

      <Backroad1997 item={item} />
    </div>
  );
};
