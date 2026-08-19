export interface GreywakeNotebookEntry {
  id: string;
  pageNumber: number;
  date: string;
  location: string;
  title: string;
  content: string;
  sketchLabel?: string;
  marginalia: string;
  coordinates: { x: number; y: number };
  clues: string[];
}

export const mockGreywakeNotebook: GreywakeNotebookEntry[] = [
  {
    id: 'gw-page-12',
    pageNumber: 12,
    date: '2025-10-04',
    location: 'Greywake Lower Sluice',
    title: 'The Measurement of the Five Taps',
    content: 'Standing on the weir catwalk at 21:00. The acoustic cadence of the five taps matches exactly 1.05 seconds per interval. Measured the vibration amplitude on the cast iron gate with an accelerometer: peak acceleration 0.14 g. The gate was not moving from water pressure. It was vibrating from internal structural stress as if being struck from inside the metal matrix.',
    sketchLabel: 'Oscilloscope waveform of 5-stroke pulse',
    marginalia: 'Compare with Tariq\'s Kettle Lake sonar recordings from July.',
    coordinates: { x: 285, y: 165 },
    clues: ['CADENCE_105', 'SLUICE_FIVE_BEAT']
  },
  {
    id: 'gw-page-44',
    pageNumber: 44,
    date: '2025-11-12',
    location: 'Ash River / Pine Kiln Crossing',
    title: 'The Geometry of the Overcoat',
    content: 'Encountered the subject at Mile 14. Stood still for 14 minutes. I illuminated the collar with my headlamp. The collar is folded inward in three distinct pleats, secured by three flat brass drafting pins. When I spoke the word "Hearthline," the upper hem of the collar stiffened and lifted 3 inches, exposing the upper cervical spine. There were no vertebrae; instead, four parallel cords of braided surveyor\'s linen under high tension.',
    sketchLabel: 'Cervical tension cord diagram',
    marginalia: 'He hears the platform name. The platform is the armature.',
    coordinates: { x: 395, y: 315 },
    clues: ['BRAIDED_LINEN', 'NAME_RESONANCE']
  },
  {
    id: 'gw-page-89',
    pageNumber: 89,
    date: '2025-12-01',
    location: 'Oakhaven Boundary Woods',
    title: 'The Synthesis Paradox',
    content: 'Every time an editor resolves a contradiction in the database, the physical specimen loses a point of variance. Last year, three towns disputed whether he wore four buttons or six. Today, all eight towns report six brass buttons. The contradiction was eliminated by database consensus—and last night, a witness in Black Hollow clearly counted six buttons for the first time.',
    sketchLabel: 'Contradiction collapse curve',
    marginalia: 'To stop him from finishing his face, we must introduce disagreement.',
    coordinates: { x: 540, y: 210 },
    clues: ['CONTRADICTION_COLLAPSE', 'FACIAL_PREVENTION']
  }
];

export const mockContactSheetFrames = [
  { frame: 1, title: 'Frame 1: 35mm Tri-X - Sluice Catwalk (Empty)', time: '21:10:04', desc: 'Baseline exposure. Catwalk wet with river spray.' },
  { frame: 2, title: 'Frame 2: 35mm Tri-X - Figure appears at railing', time: '21:14:12', desc: 'Tall silhouette standing perpendicular to watergate handwheel.' },
  { frame: 3, title: 'Frame 3: 35mm Tri-X - High Collar Zoom (50mm f/1.4)', time: '21:15:30', desc: 'Detail of brass pins and unyielding canvas folds.' },
  { frame: 4, title: 'Frame 4: 35mm Tri-X - Crosslight exposure', time: '21:16:05', desc: 'Flash reveals hollow volume beneath lapel; ambient light passes through without shadow.' }
];
