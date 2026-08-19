export interface HelpArticle {
  id: string;
  category: 'Methodology' | 'Guidelines' | 'Technical' | 'Features' | 'Archival Policy';
  title: string;
  author: string;
  lastUpdated: string;
  summary: string;
  content: string;
  relatedArticleIds: string[];
}

export interface StatusIncident {
  id: string;
  date: string;
  title: string;
  severity: 'Operational' | 'Degraded' | 'Investigating' | 'Resolved' | 'Quarantined';
  affectedSystem: string;
  description: string;
  resolution?: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  highlights: string[];
  category: 'Platform' | 'Cartography' | 'Pattern Lab' | 'Accessibility';
}

export const mockHelpArticles: HelpArticle[] = [
  {
    id: 'help-concordance-principle',
    category: 'Methodology',
    title: 'The Concordance Principle: Why Hearthline Preserves Local Names',
    author: 'Dr. Celia Rusk (1984) / Edited by Imani Vey (2026)',
    lastUpdated: '2026-01-10',
    summary: 'A foundational overview of why Hearthline strictly refuses automated deduplication and preserves conflicting regional names.',
    content: `When documenting oral histories, the instinct of modern database engineering is to standardize: to locate every instance of a tall roadside walker in five adjacent counties and consolidate them into a single authoritative entry.

At Hearthline, we strictly reject this practice.

1. ORAL VARIANCE IS CULTURAL MEMORY
In Greywake, the figure is 'The High-Coat on Watergate.' In Ash River, it is 'The Mile 12 Traveler.' In Black Hollow, it is 'The Ash-Rake.' These names are not sloppy synonyms; they are distinct community memories that reflect local ecology, industrial history, and rural customs.

2. PREVENTING ARTIFICIAL COLLAPSE
Standardization does not uncover a true creature—it constructs one. When an indexer forces two stories with conflicting button counts to share a single description, the specific testimony of both informants is erased.

3. OUR EDITORIAL RULE
If two accounts from different parishes describe similar behavior, they must remain in separate records with their specific dialect terms preserved. Contradiction is not an error in our archive; it is the fundamental structure of living folklore.`,
    relatedArticleIds: ['help-oral-documentation', 'help-uncertain-sources']
  },
  {
    id: 'help-oral-documentation',
    category: 'Guidelines',
    title: 'How to Document Oral Histories and Field Interviews',
    author: 'Mireya Solis',
    lastUpdated: '2025-11-20',
    summary: 'Best practices for recording, transcribing, and cataloging elder testimonies and rural folklore.',
    content: `1. RECORD VERBATIM DIALECT
Do not translate local colloquialisms into standardized academic prose. If an informant describes a figure as "clacking like slate," do not replace it with "metallic resonance."

2. PRESERVE UNCERTAINTIES
If an informant is unsure whether an event occurred in 1938 or 1942, record both years. Never smooth over chronological uncertainty to create a neat timeline.

3. RESPECT RETICENCE AND TABOOS
Many rural communities observe strict rules regarding when certain stories may be spoken. If an informant asks that a story not be told after sunset, respect their wishes.`,
    relatedArticleIds: ['help-concordance-principle', 'help-reporting-hoaxes']
  },
  {
    id: 'help-device-font',
    category: 'Technical',
    title: 'Device Font, Contrast Modes & Accessibility Settings',
    author: 'Tomas Grell',
    lastUpdated: '2026-02-01',
    summary: 'How to customize typography, themes, and screen-reader optimizations in Hearthline.',
    content: `Hearthline is built for long-form reading across all devices and accessibility requirements.

- FONT MODES: Choose between Editorial Serif (default for historical archives), Sans-Serif (high legibility), or Mono (terminal and cadastre ledger view).
- DEVICE FONT: Enable "Device Font" in your preferences to bypass web font loading and render the platform using your operating system\'s native system fonts.
- HIGH CONTRAST: Toggle high contrast mode for elevated text borders and heightened WCAG AAA compliance.
- PROCEDURAL AUDIO: All audio feedback (wooden acoustic cues, hydrophone spectrograms) includes visual waveform alternatives. No puzzle requires audio perception.`,
    relatedArticleIds: ['help-theme-modes']
  },
  {
    id: 'help-theme-modes',
    category: 'Technical',
    title: 'Theme Customization: Archive Dark, Parchment & Paper',
    author: 'Tomas Grell',
    lastUpdated: '2026-02-05',
    summary: 'Guide to dark mode, parchment themes, and ambient audio controls.',
    content: `Hearthline supports multiple visual and auditory atmospheres designed for immersive research:
- ARCHIVE DARK: High contrast dark theme optimized for low-light nocturnal reading.
- PARCHMENT: Warm, low-blue-light paper theme reminiscent of aged library ledgers.
- AMBIENT AUDIO: Procedural low-frequency synthesized room tone (CRT hum, autumn wind, hydrophone pulse) that generates zero network bandwidth.`,
    relatedArticleIds: ['help-device-font']
  },
  {
    id: 'help-story-access',
    category: 'Technical',
    title: 'How Story Access Modes Work (Standard, Preview, Full-Access)',
    author: 'Imani Vey',
    lastUpdated: '2026-02-15',
    summary: 'Understanding investigation gating, preview modes, and unrestricted archival access.',
    content: `Hearthline features an integrated investigative storyline that unfolds across Stages 0 through 8:
- STANDARD MODE: Progressive discovery through solving field puzzles and uncovering archived citations.
- LORE PREVIEW: Unlocks mid-story archives (Stage 4) for quick narrative sampling without solving early puzzles.
- FULL ACCESS: Bypasses all archive locks for academic researchers and accessibility reviewers without marking individual puzzles solved.
- REPLAY & RESET: Puzzles can be freely replayed from Case Notes without wiping your personal user profile.`,
    relatedArticleIds: ['help-concordance-principle']
  }
];

export const mockStatusIncidents: StatusIncident[] = [
  {
    id: 'inc-01',
    date: '2026-03-01 14:22',
    title: 'SYNTHESIS Automated Clustering Warning',
    severity: 'Quarantined',
    affectedSystem: 'Pattern Lab / Descriptor Matrix',
    description: 'Automated clustering algorithm attempted to merge 12 regional facial sketches into a single vector mesh. Process was automatically halted by the Anti-Synthesis firewall.',
    resolution: 'Facial descriptors quarantined in unindexed partition.'
  },
  {
    id: 'inc-02',
    date: '2026-02-24 09:10',
    title: 'Folklore Atlas Map Tile Cache Refresh',
    severity: 'Resolved',
    affectedSystem: 'GIS Vector Server',
    description: 'Updated 44.2 km corridor survey baseline overlay with high-resolution geodetic tiles.',
    resolution: 'Cache purged and re-indexed across all CDN nodes.'
  },
  {
    id: 'inc-03',
    date: '2026-02-18 18:45',
    title: 'Community Comment Rate Limiting',
    severity: 'Resolved',
    affectedSystem: 'Community Forum Websockets',
    description: 'High traffic on the 2001 Townmouth archive thread caused temporary reply delays.',
    resolution: 'Websocket connection pool scaled up.'
  },
  {
    id: 'inc-04',
    date: '2026-02-10 11:30',
    title: 'Media Archive 4800 DPI Scan Upload Delays',
    severity: 'Resolved',
    affectedSystem: 'Media Processing Pipeline',
    description: 'Restored 1938 Ash River viaduct glass plate scans queued for optical noise reduction.',
    resolution: 'Batch processing completed.'
  }
];

export const mockChangelog: ChangelogEntry[] = [
  {
    version: 'v2.4.0',
    date: '2026-03-01',
    title: 'SYNTHESIS Beta & Evidence Board Master Update',
    category: 'Pattern Lab',
    highlights: [
      'Added interactive 21-puzzle progression system across Stages 0 through 8.',
      'Implemented full 10-category interactive Evidence Board with confidence sliders and researcher field notes.',
      'Added procedural Web Audio acoustic feedback (three-note wooden cue for success, quiet low tap for failure).',
      'Enabled complete 4-tier hint engine on all field investigations.'
    ]
  },
  {
    version: 'v2.3.0',
    date: '2026-02-15',
    title: 'Expanded Cadastre Atlas & 30-Town Database',
    category: 'Cartography',
    highlights: [
      'Populated all 30 fictional regional townships with detailed custom histories, customs, and anatomical zones.',
      'Added non-Euclidean 6-layer body map overlay engine to Folklore Atlas.',
      'Integrated mobile touch steppers and accessible alternatives for all drag-and-drop games.'
    ]
  },
  {
    version: 'v2.2.0',
    date: '2026-02-01',
    title: 'Accessibility & Typography Overhaul',
    category: 'Accessibility',
    highlights: [
      'Added native Device Font toggle in user preferences.',
      'Implemented WCAG AAA high contrast theme mode.',
      'Added accessible text alternatives and 1-click auto-solves for all interactive puzzles.'
    ]
  },
  {
    version: 'v2.1.0',
    date: '2026-01-15',
    title: 'Multi-Era Legacy Archive Restoration',
    category: 'Platform',
    highlights: [
      'Restored 1997 Backroad BBS digest, 2001 Townmouth forum cache, and 2007 Lantern board archives.',
      'Added Ansel Blythe 2004 35mm contact sheet viewer with interactive film light table.',
      'Integrated Dr. Celia Rusk\'s 2003 Anti-Synthesis field notebooks.'
    ]
  }
];
