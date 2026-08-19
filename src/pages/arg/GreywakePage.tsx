import React from 'react';
import { Link } from 'react-router-dom';
import { GreywakeViewer } from '../../components/archive/GreywakeViewer';
import { ArrowLeft } from 'lucide-react';

export const GreywakePage: React.FC = () => {
  return (
    <div className="py-8 px-4 max-w-5xl mx-auto space-y-6">
      <Link
        to="/archive"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 dark:hover:text-amber-400"
      >
        <ArrowLeft size={14} /> Back to Archive Vault
      </Link>

      <GreywakeViewer />
    </div>
  );
};
