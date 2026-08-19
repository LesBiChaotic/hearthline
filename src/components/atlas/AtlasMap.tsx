import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Town, Legend, Sighting, MediaArtifact } from '../../types';
import { useSound } from '../../context/SoundContext';
import { useStoryArg } from '../../context/StoryArgContext';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Layers,
  MapPin,
  Radio,
  BookOpen,
  Camera,
  Compass,
  ArrowRight,
  X,
  Eye
} from 'lucide-react';

interface AtlasMapProps {
  towns: Town[];
  legends: Legend[];
  sightings: Sighting[];
  mediaArtifacts: MediaArtifact[];
  onSelectTown?: (town: Town) => void;
}

export const AtlasMap: React.FC<AtlasMapProps> = ({
  towns,
  legends,
  sightings,
  mediaArtifacts,
  onSelectTown
}) => {
  const { playUiSound } = useSound();
  const { storyTier } = useStoryArg();

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Layer filters
  const [showTowns, setShowTowns] = useState(true);
  const [showSightings, setShowSightings] = useState(true);
  const [showRituals, setShowRituals] = useState(true);
  const [showHistorical, setShowHistorical] = useState(true);
  const [showCorridor, setShowCorridor] = useState(storyTier >= 2);

  // Selected item modal
  const [selectedItem, setSelectedItem] = useState<{
    type: 'town' | 'sighting' | 'media';
    data: any;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleZoomIn = () => {
    playUiSound('pin');
    setZoom(prev => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = () => {
    playUiSound('pin');
    setZoom(prev => Math.max(prev - 0.25, 0.75));
  };

  const handleResetView = () => {
    playUiSound('pin');
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSelectedItem(null);
  };

  const handleTownClick = (town: Town) => {
    playUiSound('pin');
    setSelectedItem({ type: 'town', data: town });
    if (onSelectTown) onSelectTown(town);
  };

  const handleSightingClick = (sighting: Sighting) => {
    playUiSound('pin');
    setSelectedItem({ type: 'sighting', data: sighting });
  };

  return (
    <div className="relative w-full h-[600px] sm:h-[720px] bg-stone-100 dark:bg-[#111317] rounded-2xl border border-stone-300 dark:border-stone-800 overflow-hidden select-none">
      {/* Map Control Toolbar */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 bg-white/90 dark:bg-stone-900/90 backdrop-blur border border-stone-200 dark:border-stone-800 p-1.5 rounded-xl shadow-lg">
        <button
          type="button"
          onClick={handleZoomIn}
          className="p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
          title="Zoom In"
        >
          <ZoomIn size={18} />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
          title="Zoom Out"
        >
          <ZoomOut size={18} />
        </button>
        <button
          type="button"
          onClick={handleResetView}
          className="p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
          title="Reset Center"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Layer Controls Dropdown / Panel */}
      <div className="absolute top-4 right-4 z-20 bg-white/90 dark:bg-stone-900/90 backdrop-blur border border-stone-200 dark:border-stone-800 p-3 rounded-xl shadow-lg max-w-[200px] text-xs">
        <div className="flex items-center gap-2 font-semibold text-stone-900 dark:text-stone-100 pb-2 border-b border-stone-200 dark:border-stone-800 mb-2">
          <Layers size={14} className="text-amber-600" />
          <span>Map Layers</span>
        </div>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2 cursor-pointer text-stone-700 dark:text-stone-300">
            <input
              type="checkbox"
              checked={showTowns}
              onChange={e => setShowTowns(e.target.checked)}
              className="rounded accent-amber-600"
            />
            <span>Town Cadastres</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-stone-700 dark:text-stone-300">
            <input
              type="checkbox"
              checked={showSightings}
              onChange={e => setShowSightings(e.target.checked)}
              className="rounded accent-rose-600"
            />
            <span>Sightings ({sightings.length})</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-stone-700 dark:text-stone-300">
            <input
              type="checkbox"
              checked={showHistorical}
              onChange={e => setShowHistorical(e.target.checked)}
              className="rounded accent-blue-600"
            />
            <span>1888 Survey Lines</span>
          </label>
          {storyTier >= 2 && (
            <label className="flex items-center gap-2 cursor-pointer text-amber-800 dark:text-amber-300 font-semibold animate-pulse">
              <input
                type="checkbox"
                checked={showCorridor}
                onChange={e => setShowCorridor(e.target.checked)}
                className="rounded accent-amber-500"
              />
              <span>44.2km Corridor Axis</span>
            </label>
          )}
        </div>
      </div>

      {/* SVG Canvas Map Area */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center"
      >
        <svg
          viewBox="0 0 900 600"
          className="w-full h-full transition-transform duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center'
          }}
        >
          {/* Background Grid & Topographical Contour Emulation */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-stone-300 dark:text-stone-800/60" />
            </pattern>
            <radialGradient id="lakeGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.7" />
            </radialGradient>
          </defs>

          <rect width="900" height="600" fill="url(#grid)" />

          {/* Fictional River & Estuary */}
          <path
            d="M 120,40 C 200,120 270,160 380,300 C 450,390 580,420 740,290"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="8"
            strokeOpacity="0.25"
            strokeLinecap="round"
          />

          {/* Kettle Lake Circular Basin */}
          <circle
            cx="670"
            cy="390"
            r="45"
            fill="url(#lakeGrad)"
            stroke="#60a5fa"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <circle cx="670" cy="390" r="28" fill="none" stroke="#93c5fd" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
          <circle cx="670" cy="390" r="14" fill="none" stroke="#bfdbfe" strokeWidth="1" opacity="0.8" />

          {/* 1888 Survey Triangulation Grid Lines */}
          {showHistorical && (
            <g stroke="#94a3b8" strokeWidth="1" strokeDasharray="5 5" opacity="0.4">
              <line x1="150" y1="110" x2="280" y2="160" />
              <line x1="280" y1="160" x2="540" y2="210" />
              <line x1="540" y1="210" x2="740" y2="290" />
              <line x1="740" y1="290" x2="670" y2="390" />
              <line x1="670" y1="390" x2="210" y2="440" />
              <line x1="210" y1="440" x2="390" y2="310" />
            </g>
          )}

          {/* 44.2km Geometric Corridor Axis (Late Story Alignment) */}
          {showCorridor && (
            <g>
              <line
                x1="150"
                y1="110"
                x2="540"
                y2="510"
                stroke="#f59e0b"
                strokeWidth="3"
                strokeDasharray="8 4"
                className="animate-pulse"
                opacity="0.85"
              />
              <text x="320" y="270" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">
                [44.2 KM TRANSIT CORRIDOR]
              </text>
            </g>
          )}

          {/* Sighting Markers */}
          {showSightings && sightings.map(s => (
            <g
              key={s.id}
              onClick={() => handleSightingClick(s)}
              className="cursor-pointer group"
            >
              <circle
                cx={s.coordinates.x}
                cy={s.coordinates.y}
                r="7"
                fill="#e11d48"
                className="group-hover:scale-125 transition-transform"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <circle
                cx={s.coordinates.x}
                cy={s.coordinates.y}
                r="14"
                fill="none"
                stroke="#e11d48"
                strokeWidth="1"
                opacity="0.5"
                className="animate-ping"
              />
            </g>
          ))}

          {/* Town Cadastre Markers */}
          {showTowns && towns.map(town => (
            <g
              key={town.id}
              onClick={() => handleTownClick(town)}
              className="cursor-pointer group"
            >
              <circle
                cx={town.coordinates.x}
                cy={town.coordinates.y}
                r="10"
                fill="#d97706"
                stroke="#ffffff"
                strokeWidth="2"
                className="group-hover:scale-110 transition-transform shadow-md"
              />
              <circle
                cx={town.coordinates.x}
                cy={town.coordinates.y}
                r="4"
                fill="#ffffff"
              />
              <text
                x={town.coordinates.x}
                y={town.coordinates.y + 22}
                textAnchor="middle"
                className="text-[12px] font-serif font-bold fill-stone-800 dark:fill-stone-200 pointer-events-none drop-shadow-sm"
              >
                {town.name}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Selected Item Detail Card / Bottom Sheet */}
      {selectedItem && (
        <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-30 bg-white/95 dark:bg-stone-900/95 backdrop-blur border border-stone-200 dark:border-stone-800 rounded-xl p-4 shadow-2xl animate-in slide-in-from-bottom duration-200">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-semibold">
                  {selectedItem.type.toUpperCase()}
                </span>
                <span className="text-xs text-stone-500 font-mono">
                  {selectedItem.data.region || selectedItem.data.date}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-stone-900 dark:text-stone-100 mt-1">
                {selectedItem.data.name || selectedItem.data.title}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="p-1 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200"
            >
              <X size={16} />
            </button>
          </div>

          <p className="text-xs text-stone-600 dark:text-stone-400 mt-2 line-clamp-3">
            {selectedItem.data.summary || selectedItem.data.description}
          </p>

          <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800 flex justify-end">
            {selectedItem.type === 'town' ? (
              <Link
                to={`/atlas/town/${selectedItem.data.id}`}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-600 text-white flex items-center gap-1.5 shadow-sm"
              >
                Inspect Town Dossier <ArrowRight size={14} />
              </Link>
            ) : (
              <Link
                to={`/sightings/${selectedItem.data.id}`}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-700 hover:bg-amber-600 text-white flex items-center gap-1.5 shadow-sm"
              >
                View Full Witness Report <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
