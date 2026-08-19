import { CommunityThread } from '../types';

export const mockRooms = [
  { id: 'general', name: 'General Discussion', description: 'Cross-regional folklore theories, methodology, and platform announcements', icon: 'MessagesSquare', color: 'amber' },
  { id: 'field-reports', name: 'Field Reports & Sightings', description: 'Firsthand observations, GPS benchmarks, and ongoing physical monitoring', icon: 'Compass', color: 'emerald' },
  { id: 'archival', name: 'Archival Recoveries', description: 'Transcripts, census slips, scanned ledgers, and microfilm fragments', icon: 'BookOpen', color: 'blue' },
  { id: 'linguistic', name: 'Linguistic & Dialect Analysis', description: 'Recurring phrases, dialect rhymes, verbal rules, and phrasing anomalies', icon: 'FileText', color: 'purple' },
  { id: 'audio-media', name: 'Audio & Sensor Verification', description: 'Hydrophone captures, thermal frames, acoustic analysis, and spectrography', icon: 'Radio', color: 'rose' },
  { id: 'town-mysteries', name: 'Town Mysteries & Local Cadastres', description: 'Disputed boundary lines, missing streets, and local parish contradictions', icon: 'MapPin', color: 'stone' }
];

export const mockThreads: CommunityThread[] = [
  {
    id: 'thread-01',
    roomId: 'field-reports',
    title: 'Regarding the High-Collar observations between Ash River and Greywake (Winter 2025/2026)',
    authorId: 'user-blythe-r',
    authorName: 'Blythe R.',
    authorHandle: 'blythe_greywake',
    authorAvatar: 'eye',
    authorRole: 'Field Researcher',
    createdAt: '2026-01-14 14:22',
    pin: true,
    tags: ['ash-river', 'greywake', 'high-collar', 'cadastre', 'boundary'],
    postCount: 6,
    excerpt: 'I have compiled seventeen GPS-tagged sightings from the Route 9 bypass. What concerns me is not the frequency of sightings, but the narrowing distance between the observer and the figure...',
    posts: [
      {
        id: 'post-01-1',
        threadId: 'thread-01',
        authorId: 'user-blythe-r',
        authorName: 'Blythe R.',
        authorHandle: 'blythe_greywake',
        authorAvatar: 'eye',
        authorRole: 'Field Researcher',
        createdAt: '2026-01-14 14:22',
        content: `I have compiled seventeen GPS-tagged sightings from the Route 9 bypass between November and January.

What concerns me is not the frequency of sightings, but the narrowing distance between the observer and the figure. In 1997 (Backroad forum archives), the average reported sighting distance was 120 paces (approx 90 meters). By 2014, it was 45 meters.

During my observation on Jan 8th at the Mile 11 culvert, the subject was 18 paces away. The fabric of the coat collar is no longer described as "blurry" or "ill-defined." It has crisp weave patterns, four brass pins with round heads, and visible vertical stitching.

Has anyone in Oakhaven or Black Hollow noticed this increased physical resolution?`,
        reactions: { 'agree': 14, 'insightful': 22, 'disturbed': 19 }
      },
      {
        id: 'post-01-2',
        threadId: 'thread-01',
        authorId: 'user-dr-sean-albright',
        authorName: 'Dr. Sean Albright',
        authorHandle: 'salbright_geo',
        authorAvatar: 'compass',
        authorRole: 'Lead Geologist',
        createdAt: '2026-01-14 15:08',
        content: `Blythe, look at the 1902 glass plate from Oakhaven (media-oh-photo-01). If you run edge-detection filtering across the shadow boundary, the contour is jagged and inconsistent with an optical shadow.

In my thermal scans from Black Hollow Shaft 4 (media-bh-photo-01), the perimeter of the torso is knife-edge sharp. The data is becoming less noisy over time. In statistics, this usually means an increasing sample size, but here it feels like the physical object is conforming to the documentation.`,
        reactions: { 'agree': 9, 'insightful': 15 }
      },
      {
        id: 'post-01-3',
        threadId: 'thread-01',
        authorId: 'user-elena-vance',
        authorName: 'Elena Vance',
        authorHandle: 'evance_archive',
        authorAvatar: 'lantern',
        authorRole: 'Staff Archivist',
        createdAt: '2026-01-14 16:45',
        content: `Reminder from moderation: please keep theoretical speculation grounded in verifiable ledger citations.

That said, I cross-checked the 1874 Greywake Gazette clipping. The author Heinrich Vane was not a folklorist; he was the head timber scaler. Scalers were trained to measure board-feet to the eighth of an inch. His description of the collar matches modern reports to within 2 millimeters.`,
        reactions: { 'insightful': 11 }
      },
      {
        id: 'post-01-4',
        threadId: 'thread-01',
        authorId: 'user-marcus-zhou',
        authorName: 'Marcus Zhou',
        authorHandle: 'm_zhou_cadastre',
        authorAvatar: 'branch',
        authorRole: 'Cartographer',
        createdAt: '2026-01-14 18:20',
        content: `I plotted Blythe's seventeen coordinates in QGIS against the 1888 triangulation benchmarks. All 17 points lie on the exact line of sight between the Needle Point sea stack and the Black Hollow portal.

It's a single straight geometric corridor 44.2 kilometers long. It doesn't follow roads or riverbanks; it cuts through farm fields and forest tracts.`,
        reactions: { 'agree': 18, 'disturbed': 12 }
      },
      {
        id: 'post-01-5',
        threadId: 'thread-01',
        authorId: 'user-sarah-holloway',
        authorName: 'Sarah Holloway',
        authorHandle: 'holloway_tales',
        authorAvatar: 'folk-seal',
        authorRole: 'Oral Historian',
        createdAt: '2026-01-14 20:11',
        content: `Old Mrs. Callow in Ash River has a nursery rhyme she taught her grandchildren in the 1960s:
"One pace for the stone, two paces for the tree, three paces for the coat that looks at thee."

She always insisted the rhyme must end on the third pace, never the fourth.`,
        reactions: { 'disturbed': 8, 'insightful': 6 }
      }
    ]
  },
  {
    id: 'thread-02',
    roomId: 'audio-media',
    title: 'Analysis of the 5-stroke acoustic pattern across Greywake Sluice and Kettle Lake',
    authorId: 'user-tariq-chen',
    authorName: 'Tariq Chen',
    authorHandle: 'tariq_hydro',
    authorAvatar: 'spiral',
    authorRole: 'Acoustics Lead',
    createdAt: '2026-01-10 11:30',
    pin: false,
    tags: ['kettle-lake', 'greywake', 'hydrophone', 'percussion', 'five-taps'],
    postCount: 3,
    excerpt: 'The acoustic recordings from Spillway 3 in Greywake and the central Kettle Lake hydrophone show identical cadence (1.05s intervals, 5 beats per cycle)...',
    posts: [
      {
        id: 'post-02-1',
        threadId: 'thread-02',
        authorId: 'user-tariq-chen',
        authorName: 'Tariq Chen',
        authorHandle: 'tariq_hydro',
        authorAvatar: 'spiral',
        authorRole: 'Acoustics Lead',
        createdAt: '2026-01-10 11:30',
        content: `I aligned the hydrophone waveform from Greywake Sluice Gate 3 (recorded Oct 2024) against the underwater probe recording from Kettle Lake (July 2024).

Both recordings feature five sharp metallic transients spaced exactly 1.05 seconds apart, followed by a 5-second silence and a low harmonic sweep at 440 Hz.

What makes this impossible from an acoustic engineering perspective is that the Greywake gate is solid cast iron, while the Kettle Lake probe was in open water over timber poles. The material resonance should be completely different, yet the spectral timbre is indistinguishable.`,
        reactions: { 'insightful': 19, 'agree': 8 }
      },
      {
        id: 'post-02-2',
        threadId: 'thread-02',
        authorId: 'user-dr-sean-albright',
        authorName: 'Dr. Sean Albright',
        authorHandle: 'salbright_geo',
        authorAvatar: 'compass',
        authorRole: 'Lead Geologist',
        createdAt: '2026-01-10 13:40',
        content: `Tariq, have you compared the interval to the seismic velocity through the regional limestone bedrock? 1.05 seconds corresponds to the acoustic travel time across the 3.8-kilometer fault plane separating the two basins.`,
        reactions: { 'insightful': 14 }
      }
    ]
  },
  {
    id: 'thread-03',
    roomId: 'archival',
    title: 'Founders\' Archive: Uncatalogued 1999 correspondence between Thaddeus Moore and County Surveyor',
    authorId: 'user-elena-vance',
    authorName: 'Elena Vance',
    authorHandle: 'evance_archive',
    authorAvatar: 'lantern',
    authorRole: 'Staff Archivist',
    createdAt: '2026-01-05 09:15',
    pin: false,
    tags: ['founders', '1899', 'thaddeus-moore', 'survey', 'willow-frame'],
    postCount: 2,
    excerpt: 'We have digitized box 14-B from the State Archives containing Thaddeus Moore\'s original transit notes...',
    posts: [
      {
        id: 'post-03-1',
        threadId: 'thread-03',
        authorId: 'user-elena-vance',
        authorName: 'Elena Vance',
        authorHandle: 'evance_archive',
        authorAvatar: 'lantern',
        authorRole: 'Staff Archivist',
        createdAt: '2026-01-05 09:15',
        content: `Digitized Box 14-B containing surveyor Thaddeus Moore's original 1899 notebooks.

One passage on page 42 is heavily underscored in red pencil:
"The frame does not assemble itself from wood or iron. It gathers when the towns agree upon the boundary. If Oakhaven and Greywake agree upon the line, the figure receives its shoulders. If they dispute the river crossing, the waist dissolves."

This is the earliest known written hypothesis linking communal folklore consensus directly to anatomical manifestation.`,
        reactions: { 'insightful': 27, 'disturbed': 16 }
      }
    ]
  }
];

// Pre-authored scripted replies for the Live Comment Director
export const authoredReplyLibrary = [
  {
    triggerKeywords: ['collar', 'coat', 'pins', 'high-collar', 'fabric', 'brass'],
    author: { name: 'Elena Vance', handle: 'evance_archive', role: 'Staff Archivist', avatar: 'lantern' },
    content: 'Checked the 1902 glass plate again following your point. The brass pin heads are distinctly hexagonal in the original negative. That matches the 1874 timber scaler specifications exactly.',
    delayMs: 3500
  },
  {
    triggerKeywords: ['gps', 'map', 'coordinates', 'distance', 'paces', 'corridor', 'line'],
    author: { name: 'Marcus Zhou', handle: 'm_zhou_cadastre', role: 'Cartographer', avatar: 'branch' },
    content: 'Running those coordinates through the spatial interpolation model right now. The convergence point lands within 40 meters of the old foundation stones.',
    delayMs: 4200
  },
  {
    triggerKeywords: ['audio', 'sound', 'hydrophone', 'taps', 'cadence', 'acoustic', 'pulse'],
    author: { name: 'Tariq Chen', handle: 'tariq_hydro', role: 'Acoustics Lead', avatar: 'spiral' },
    content: 'The 1.05s pulse interval is consistent across three separate recording setups. Whatever is generating that transient isn\'t mechanical reverberation; it\'s an intentional rhythmic pulse.',
    delayMs: 5000
  },
  {
    triggerKeywords: ['face', 'eyes', 'skin', 'tissue', 'feature', 'blank', 'head'],
    author: { name: 'Dr. Sean Albright', handle: 'salbright_geo', role: 'Lead Geologist', avatar: 'compass' },
    content: 'Notice that across the historical timeline, facial features are the absolute last anatomical tier to resolve. As long as individual towns disagree on eye color or jaw shape, the facial plane remains diffuse.',
    delayMs: 4800
  },
  {
    triggerKeywords: ['default'],
    author: { name: 'Sarah Holloway', handle: 'holloway_tales', role: 'Oral Historian', avatar: 'folk-seal' },
    content: 'Documenting this observation in the cross-county concordance index. The consistency across these reports is significantly higher than standard folklore variance.',
    delayMs: 3800
  }
];
