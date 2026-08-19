import React from 'react';
import { ArchiveItem } from '../../types';

interface Lantern2007Props {
  item: ArchiveItem;
}

export const Lantern2007: React.FC<Lantern2007Props> = ({ item }) => {
  return (
    <div className="skin-lantern-2007 p-6 rounded border border-[#d9bfb7] max-w-3xl mx-auto shadow-sm text-xs">
      <div className="text-center font-bold text-base text-[#800000] mb-4">
        /f/ - Folklore & Local Encounters
      </div>

      <div className="space-y-4">
        {/* OP Post */}
        <div className="post-block p-3 rounded">
          <div className="text-[#117743] font-bold">
            Anonymous <span className="font-normal text-stone-600">09/28/07(Fri)02:14:55 No. 8812</span>
          </div>

          <div className="mt-2 text-stone-800 space-y-1 font-mono leading-relaxed">
            <div className="text-[#789922]">&gt;be me</div>
            <div className="text-[#789922]">&gt;driving back from college past Oakhaven at 2 AM</div>
            <div className="text-[#789922]">&gt;see tall dude in long coat standing by the mile 14 marker</div>
            <div className="text-[#789922]">&gt;pull over thinking it's a hitchhiker</div>
            <div className="text-[#789922]">&gt;he doesn't move</div>
            <div className="text-[#789922]">&gt;take a photo with my flip phone</div>
            <div className="text-[#789922]">&gt;when flash goes off, his coat is open</div>
            <div className="text-red-800 font-bold">&gt;THERE ARE NO RIBS OR CHEST INSIDE</div>
            <div className="text-[#789922]">&gt;just wooden lathe strips like an unfinished plaster wall</div>
            <div className="text-[#789922]">&gt;floor it and don't look back</div>
          </div>
        </div>

        {/* Reply 1 */}
        <div className="post-block p-3 rounded ml-6">
          <div className="text-[#117743] font-bold">
            Anonymous <span className="font-normal text-stone-600">09/28/07(Fri)02:22:10 No. 8815</span>
          </div>
          <div className="mt-2 text-stone-800 space-y-1 font-mono">
            <div className="text-[#d00] font-semibold">&gt;&gt;8812</div>
            <div>Fake and wood-pilled.</div>
            <div>Wait, my granddad in Black Hollow told me about the "Willow Man" who lives in the coal vents. Said he was made of surveyor laths and dry twine.</div>
          </div>
        </div>
      </div>
    </div>
  );
};
