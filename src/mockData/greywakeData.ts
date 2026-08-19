export interface NotebookEntry {
  pageNumber: number;
  date: string;
  location: string;
  notes: string;
  marginalia?: string;
  sketchLabel?: string;
}

export interface ContactSheetFrame {
  frameNumber: number;
  timestamp: string;
  lens: string;
  subject: string;
  coherenceScore: number;
  anomalyDescription: string;
}

export const mockNotebookEntries: NotebookEntry[] = [
  {
    pageNumber: 12,
    date: '1998-10-14',
    location: 'Greywake Lower Watergate',
    notes: 'The old timber cribbing under the sluice gate shows signs of manual tooling that doesn\'t match 19th-century county records. Five notches carved into the hemlock beam at 14-inch intervals. Sluice operator stated nobody has worked that beam since 1888.',
    marginalia: '"Keep the watergate notes out of the state index. The rivermen know why."'
  },
  {
    pageNumber: 44,
    date: '2001-09-02',
    location: 'Turnpike Mile 14 Boundary Marker',
    notes: 'Comparing the Ash River collar descriptions with the Greywake floodwall figure. Both mention the four brass drafting pins holding the throat flap closed. If you plot the sightings on a 1:24,000 USGS topographic quadrangle, they fall along the 1888 triangulation corridor.',
    marginalia: '"Jonah is right about the map, but Celia is right about the danger. When you measure him, he steps closer."'
  },
  {
    pageNumber: 89,
    date: '2004-11-08',
    location: 'Greywake Unindexed Basin (Final Field Entry)',
    notes: 'The town center does not exist on modern state highway maps. When you walk past the old church, the parish registers end in 1899 with the same sentence repeated on every line: "The walker has received his form." The light here is flat. The camera captures what the eye refuses to see.',
    marginalia: '"The face is not missing. It is waiting for the archive to finish."',
    sketchLabel: 'Anatomical superposition sketch — cranial boundary vs. facial void'
  }
];

export const mockContactFrames: ContactSheetFrame[] = [
  { frameNumber: 1, timestamp: '11/07 07:15', lens: '50mm f/1.8', subject: 'Greywake Watergate Sluice 1', coherenceScore: 12, anomalyDescription: 'Diffuse dark shadow on wet limestone wall.' },
  { frameNumber: 12, timestamp: '11/07 11:30', lens: '50mm f/1.8', subject: 'Abandoned Canal Towpath', coherenceScore: 38, anomalyDescription: 'Figure standing in empty timber doorway; outline shows distinct collar.' },
  { frameNumber: 24, timestamp: '11/08 14:20', lens: '85mm f/2.0', subject: 'Mile 14 Cadastre Benchmark', coherenceScore: 68, anomalyDescription: 'Four brass drafting pins on coat collar clearly reflecting sunlight.' },
  { frameNumber: 36, timestamp: '11/08 17:45', lens: '50mm f/1.8', subject: 'Lower Sluice Catwalk (Final Frame)', coherenceScore: 94, anomalyDescription: 'Full anatomical silhouette with elongated right arm and rigid posture. Facial plane is a superposed vortex.' }
];

export const mockGreywakeNotebook = mockNotebookEntries;
export const mockContactSheetFrames = mockContactFrames;
