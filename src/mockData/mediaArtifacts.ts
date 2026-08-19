import { MediaArtifact } from '../types';

export const mockMediaArtifacts: MediaArtifact[] = [
  {
    id: 'media-gw-scan-01',
    title: '1874 Sluice Basin Ledger Fragment (Page 44)',
    type: 'scan',
    townId: 'greywake',
    legendId: 'legend-man-folded-collar',
    date: '1874-11-04',
    description: 'High-resolution archival scan of the municipal sluice record book showing handwritten accounts of "The High-Coat" standing on the gravel boom.',
    transcript: '[Transcribed text]\nNov. 4th, 1874 - Water gauge at 14 ft. 2 in. The watchman reports an uninvited person standing upon the western cribbing from twilight until the nine o\'clock bell. He wore no hat, but a coat pinned past his chin. When hail began, no ice lodged upon his shoulders. He walked upon the water-gate rail without leaning.',
    metadata: {
      'Source': 'Greywake Municipal Records, Box 3',
      'Resolution': '1200 DPI Flatbed Scan',
      'Archivist': 'Blythe R.',
      'Integrity': 'Intact with slight water-staining at lower margin'
    },
    tags: ['scan', '1874', 'ledger', 'watergate', 'high-coat']
  },
  {
    id: 'media-bh-photo-01',
    title: 'Thermal Imaging Sequence - Shaft 4 Scree Slope',
    type: 'photo',
    townId: 'black-hollow',
    legendId: 'legend-hollow-man-road',
    date: '2025-08-12',
    description: 'Calibrated FLIR thermal frame captured during acoustic survey. Shows upright figure with zero thermal variance from ambient rock background.',
    transcript: '[Sensor Metadata Log]\nTarget Height: 214.8 cm | Target Width (Shoulders): 31.2 cm\nAmbient Temperature: 11.8°C | Target Core Temperature: 11.8°C (Delta T = 0.0°C)\nOptical Lens: 50mm Germanium f/1.2\nObserver Notes: Target lacks human thermal signature in cranial or thoracic regions.',
    metadata: {
      'Camera': 'FLIR T1020 HD Thermal',
      'Operator': 'Dr. Sean Albright',
      'Location': 'Black Hollow Portal 4 (Elev. 410m)'
    },
    tags: ['thermal', 'flir', 'shaft-4', 'ambient-signature']
  },
  {
    id: 'media-ar-sketch-01',
    title: 'Field Sketch: Boundary Collar & Drafting Grid',
    type: 'sketch',
    townId: 'ash-river',
    legendId: 'legend-man-folded-collar',
    date: '2025-02-19',
    description: 'Pencil on archival rag paper. Detailed structural study of the coat collar, brass fastening pins, and grid-like fiber weave observed at Pine Kiln Crossing.',
    transcript: '[Field Sketch Notes by Blythe R.]\n"Notice how the collar does not bend with atmospheric wind. The fabric texture is identical to blue-line drafting linen, with 0.25 inch grid squares faintly visible beneath the surface glaze. Where the neck should meet the clavicle, there is only a tensioned cord of dry flax string."',
    metadata: {
      'Medium': 'Graphite & Ink on 300gsm Rag Paper',
      'Artist': 'Blythe R.',
      'Field Kit': 'Notebook VII, p. 89'
    },
    tags: ['sketch', 'collar', 'drafting-grid', 'field-notes']
  },
  {
    id: 'media-gw-audio-01',
    title: 'Hydrophone Audio Transcription - Spillway 3 Resonance',
    type: 'audio_transcript',
    townId: 'greywake',
    legendId: 'legend-sluice-bell',
    date: '2024-10-18',
    description: 'Acoustic waveform capture and rhythmic pattern transcript recorded by underwater piezoelectric transducer positioned near the cast iron sluice gate.',
    transcript: `[AUDIO TIME LOG - REC 2024-10-18 21:14:30 EST]
00:00 - Baseline river turbulence (35-40 dB).
00:12 - [METALLIC TAP] 520 Hz fundamental, sharp transient.
00:13 - [METALLIC TAP] identical transient (interval: 1.05s).
00:14 - [METALLIC TAP] identical transient (interval: 1.05s).
00:15 - [METALLIC TAP] identical transient (interval: 1.05s).
00:16 - [METALLIC TAP] identical transient (interval: 1.05s).
00:17 - [5-second silence; river turbulence resumes].
00:23 - Low frequency harmonic sweep (42 Hz - 88 Hz) lasting 3.4 seconds.
00:27 - End of anomalous burst. Rhythmic pattern repeats at 21:19:30.`,
    metadata: {
      'Hydrophone': 'Aquarian Audio H2a-XLR',
      'Sample Rate': '96 kHz / 24-bit PCM',
      'Analyst': 'Tariq Chen'
    },
    tags: ['audio-transcript', 'hydrophone', 'resonance', 'five-taps']
  },
  {
    id: 'media-oh-photo-01',
    title: 'Archival Plate: Oakhaven Boundary Stone Gathering (1902)',
    type: 'photo',
    townId: 'oakhaven',
    legendId: 'legend-hollow-man-road',
    date: '1902-10-14',
    description: 'Glass plate photograph of the annual Lantern Fair procession. An uninvited, exceptionally tall spectator in a high collar stands at the far left edge of the frame.',
    transcript: '[Historical Society Plate Caption]\nAnnual Walnut Grove Gathering, Oct 14, 1902. Photo by G. H. Vance. Note the unidentified figure on the periphery near Boundary Stone 4. When the negative was enlarged in 1978, the figure\'s shadow was found to fall toward the sunset, contrary to all other participants.',
    metadata: {
      'Format': '8x10 Glass Plate Negative',
      'Location': 'Oakhaven Historical Society Vault',
      'Restoration': 'Digitally stabilized in 2023'
    },
    tags: ['archival-photo', 'glass-plate', '1902', 'shadow-anomaly']
  },
  {
    id: 'media-kl-scan-01',
    title: 'Sonar Bathymetry Plot - Central Kettle Basin Rings',
    type: 'map',
    townId: 'kettle-lake',
    legendId: 'legend-kettle-bellman',
    date: '2024-07-29',
    description: 'Side-scan sonar imagery depicting three concentric rings of submerged timber piles arranged at the bottom of the 140-foot deep kettle hole.',
    transcript: '[Bathymetry Survey Report]\nInner Ring Diameter: 24.2m (12 timber posts)\nMiddle Ring Diameter: 48.4m (24 timber posts)\nOuter Ring Diameter: 96.8m (48 timber posts)\nAll timber posts are white oak, 40-50cm diameter, standing perpendicular to the silty bottom with no sediment accumulation on top surfaces.',
    metadata: {
      'Sonar': 'Humminbird Mega Side Imaging',
      'Survey Lead': 'Tariq Chen',
      'Bathymetric Depth': '42.6 meters max'
    },
    tags: ['sonar', 'bathymetry', 'timber-rings', 'kettle-lake']
  }
];
