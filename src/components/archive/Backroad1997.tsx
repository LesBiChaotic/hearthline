import React from 'react';
import { ArchiveItem } from '../../types';

interface Backroad1997Props {
  item: ArchiveItem;
}

export const Backroad1997: React.FC<Backroad1997Props> = ({ item }) => {
  return (
    <div className="skin-backroad-1997 p-6 rounded-lg border-4 border-stone-400 max-w-3xl mx-auto shadow-md">
      <div className="border-b-2 border-navy-900 pb-2 mb-4">
        <h2 className="text-xl font-bold font-serif text-blue-900 uppercase">
          Backroad Folklore Exchange (BBS Digest v1.4)
        </h2>
        <div className="text-xs text-stone-700 font-mono">
          HOST: dialup.backroad-exchange.org | PORT 23 | DATE: 12-OCT-1997
        </div>
      </div>

      <div className="retro-box p-4 text-sm text-blue-950 font-serif leading-relaxed space-y-4">
        <div className="bg-stone-200 p-2 border border-stone-400 text-xs">
          <strong>THREAD #104:</strong> The Figure with No Throat (Route 9)<br />
          <strong>ORIGIN:</strong> K_Vane_97 (Greywake Sluice Basin)
        </div>

        <div className="italic border-l-4 border-stone-400 pl-3">
          "My uncle was driving the gravel truck from the quarry past the old church foundation. He says he saw a man standing in the brush with a collar so high it covered the back of his ears. He stopped and yelled out the window to ask if his car broke down. The man did not speak. Uncle says when his headlights hit the coat, there was no neck inside the collar—just two dark vertical wires like a tailor's dummy."
        </div>

        <div className="bg-stone-100 p-2 border border-stone-300 text-xs mt-4">
          <strong>REPLY:</strong> Oakhaven_Watcher (13-Oct-1997 01:05 EST)<br />
          "We have that story in Oakhaven too, but here we call him the Frame Man. The old folks say he won't come onto your porch if you leave a tallow candle on the step."
        </div>
      </div>

      <div className="mt-4 pt-2 border-t border-stone-400 text-[11px] text-stone-600 font-mono flex justify-between">
        <span>STATUS: ARCHIVE COPY 1997</span>
        <span>RECOVERED: 2018 BY E. VANCE</span>
      </div>
    </div>
  );
};
