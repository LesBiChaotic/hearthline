import React from 'react';
import { ArchiveItem } from '../../types';

interface Townmouth2001Props {
  item: ArchiveItem;
}

export const Townmouth2001: React.FC<Townmouth2001Props> = ({ item }) => {
  return (
    <div className="skin-townmouth-2001 p-4 rounded-lg border-2 border-stone-400 max-w-3xl mx-auto shadow-md">
      {/* vBulletin Header Bar */}
      <div className="forum-header p-2.5 rounded-t font-sans flex items-center justify-between text-xs font-bold shadow-sm">
        <span>Townmouth Discussion Network &gt; Regional Lore &gt; Cadastre Anomalies</span>
        <span>Thread #4092</span>
      </div>

      <div className="bg-white border-x border-b border-stone-300 p-4 space-y-4">
        {/* Post 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pb-4 border-b border-stone-200">
          {/* User info left */}
          <div className="sm:col-span-1 bg-stone-100 p-2 border border-stone-200 rounded text-center text-xs">
            <div className="font-bold text-blue-900">Transit_Watcher_01</div>
            <div className="text-[10px] text-stone-500">Senior Member</div>
            <div className="w-12 h-12 bg-stone-300 mx-auto my-2 rounded flex items-center justify-center font-bold text-stone-600">
              TW
            </div>
            <div className="text-[10px] text-stone-500">
              Posts: 54<br />
              Joined: Aug 2001<br />
              Location: Ash River
            </div>
          </div>

          {/* Post content right */}
          <div className="sm:col-span-3 text-xs leading-relaxed text-stone-800 space-y-2">
            <div className="text-[10px] text-stone-400 pb-1 border-b border-stone-100 flex justify-between">
              <span>Post Date: 11-04-2001, 11:42 PM</span>
              <span>#1</span>
            </div>
            <p>
              I found fresh surveyor benchmarks hammered into three oak trees behind the abandoned schoolhouse. They aren't state DOT brass caps; they're lead discs stamped with five small punched circles.
            </p>
            <p>
              When you sight along the three trees with a compass, the line points directly at the chimney of the old miller's cottage in Millers Creek.
            </p>
            <p>
              Has anyone seen the guy walking with the wooden tripod around dusk? He was wearing a dark trench coat with the collar flipped up so high you couldn't see his jaw.
            </p>
            <div className="pt-3 mt-4 border-t border-stone-200 text-[10px] text-stone-400 italic">
              __________________<br />
              "The boundary is measured by those who keep it."
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
