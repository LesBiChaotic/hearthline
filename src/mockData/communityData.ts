import { CommunityThread, CommunityPost } from '../types';

export const mockRooms = [
  { id: 'field-reports', name: 'Field Reports & Sighting Logs', description: 'Real-time observation notes, GPS coordinates, and raw witness testimonies from regional counties.' },
  { id: 'archival', name: 'Archival & Document Recovery', description: 'Scans, microfilm transcripts, municipal surveyor logs, and estate record cross-referencing.' },
  { id: 'linguistic', name: 'Linguistic & Oral History', description: 'Dialect maps, etymology of localized creature names, phonetic drift, and recording transcripts.' },
  { id: 'audio-media', name: 'Audio, Hydrophones & Thermal Media', description: 'Spectral analysis of field audio, acoustic resonance tests in sinkholes, and thermal captures.' },
  { id: 'town-mysteries', name: 'Township Lore & Boundary Studies', description: 'Parish border disputes, historical cadastre surveys, and municipal meeting minutes.' }
];

export const mockThreads: CommunityThread[] = [
  {
    id: 'thread-hollow-man-origins',
    roomId: 'town-mysteries',
    title: 'The 2001 Townmouth Forum aphorism: "Every town has a hollow man"',
    authorId: 'user-lucia-mendez',
    authorName: 'Lucia Mendez',
    authorHandle: 'luciawalkshome',
    authorAvatar: 'radio',
    authorRole: 'Top Contributor',
    createdAt: '2026-01-14 11:20',
    pin: true,
    tags: ['hollow-man', 'townmouth', 'archive-history', 'convergence'],
    postCount: 4,
    excerpt: 'Looking back through the 2001 Townmouth message board dumps, that famous quote wasn\'t a spooky slogan—it started as a bitter joke between two moderators trying to categorize 40+ contradictory roadside figures.',
    posts: [
      {
        id: 'post-hm-01',
        threadId: 'thread-hollow-man-origins',
        authorId: 'user-lucia-mendez',
        authorName: 'Lucia Mendez',
        authorHandle: 'luciawalkshome',
        authorAvatar: 'radio',
        authorRole: 'Top Contributor',
        createdAt: '2026-01-14 11:20',
        content: `I was going through the archived HTML dumps from the 2001 Townmouth board. That recurring phrase—"Every town has a hollow man. You just haven't worked out which story is his"—wasn't coined as a myth. It was posted by Jonah Pell after an argument with Celia Rusk about why 41 different parish stories shared identical button spacing and gait descriptions.

Celia wanted to keep every town's description strictly separated in the index. Jonah wanted to merge them into a single taxon. Has anyone noticed that the more we cross-reference these entries, the more the current witness reports sound identical?`,
        reactions: { agree: 18, insightful: 24, disturbed: 12 },
        userReactions: []
      },
      {
        id: 'post-hm-02',
        threadId: 'thread-hollow-man-origins',
        authorId: 'user-eamon-price',
        authorName: 'Eamon Price',
        authorHandle: 'skepticaleamon',
        authorAvatar: 'feather',
        authorRole: 'Staff Moderator',
        createdAt: '2026-01-14 12:45',
        content: `Let's be careful with confirmation bias here. When folklorists create standardized questionnaires, witnesses naturally adopt the vocabulary of the interviewer. The 'Hollow Man' is an artifact of taxonomy, not a physical being assembling in the woods.`,
        reactions: { agree: 14, insightful: 8, disturbed: 2 },
        userReactions: []
      },
      {
        id: 'post-hm-03',
        threadId: 'thread-hollow-man-origins',
        authorId: 'user-mireya-solis',
        authorName: 'Mireya Solis',
        authorHandle: 'archive_mireya',
        authorAvatar: 'lantern',
        authorRole: 'Board Emeritus',
        createdAt: '2026-01-14 14:02',
        content: `Eamon, Celia's warning was very specific: "We are not cataloguing variations; we are maintaining them. Keep the elbow rural. Never let the coast meet the mines."

The old folklore taboos (never draw him whole, never tell the miller what the ditch man looks like) were operational rules. When you merge duplicate entries in a database, you resolve the contradiction that was keeping the thing dispersed.`,
        reactions: { agree: 31, insightful: 45, disturbed: 28 },
        userReactions: []
      }
    ]
  },
  {
    id: 'thread-nine-day-2010',
    roomId: 'archival',
    title: 'The 2010 "Nine-Day Thread" and the removed national body map',
    authorId: 'user-onebadmap',
    authorName: 'One Bad Map',
    authorHandle: 'onebadmap',
    authorAvatar: 'compass',
    authorRole: 'Cartographer',
    createdAt: '2026-01-18 09:15',
    pin: false,
    tags: ['lantern-board', 'body-map', 'censorship', 'moderation'],
    postCount: 3,
    excerpt: 'On the 2007-2012 Lantern Board, there was a famous 9-day thread where users plotted recurring anatomy (ribs in Black Hollow, throat in Ash River, left hand in Greywake). Why was it wiped?',
    posts: [
      {
        id: 'post-nd-01',
        threadId: 'thread-nine-day-2010',
        authorId: 'user-onebadmap',
        authorName: 'One Bad Map',
        authorHandle: 'onebadmap',
        authorAvatar: 'compass',
        authorRole: 'Cartographer',
        createdAt: '2026-01-18 09:15',
        content: `In October 2010 on Lantern Board /f/, about thirty users compiled an anatomical map of the state based on 300+ local creature descriptions.

Flooded northern towns = tactile left hand.
Mining belt = ribs/breathing.
Railway corridor = throat.
Orchard belt = teeth/feeding.
Coastal caves = ears.
Old road = spine.

On day 9, the thread was deleted without explanation. That night, three separate moderator accounts posted the exact same four words: "the shoulder is wrong." Does anyone still have the original SVG?`,
        reactions: { agree: 22, insightful: 36, disturbed: 19 },
        userReactions: []
      },
      {
        id: 'post-nd-02',
        threadId: 'thread-nine-day-2010',
        authorId: 'user-imani-vey',
        authorName: 'Imani Vey',
        authorHandle: 'mod_imani',
        authorAvatar: 'folk-seal',
        authorRole: 'Community Director',
        createdAt: '2026-01-18 10:30',
        content: `As community director, I can confirm that old moderation protocols from the Lantern era had strict guidelines against 'composite mapping'. The moderation system in 2026 is automated, but we still see quarantine alerts triggered if users try to run full-body anatomical alignment.`,
        reactions: { agree: 15, insightful: 20, disturbed: 11 },
        userReactions: []
      }
    ]
  },
  {
    id: 'thread-synthesis-beta-feedback',
    roomId: 'archival',
    title: 'SYNTHESIS Beta: Are we forcing correlation across independent lore?',
    authorId: 'user-ruth-kuroda',
    authorName: 'Ruth Kuroda',
    authorHandle: 'fieldruth',
    authorAvatar: 'compass',
    authorRole: 'Field Editor',
    createdAt: '2026-01-20 15:40',
    pin: true,
    tags: ['synthesis', 'pattern-lab', 'fieldwork', 'consensus'],
    postCount: 3,
    excerpt: 'I took the SYNTHESIS beta output into the field last weekend. The eyewitness descriptions from three people in different valleys matched the software\'s generated composite down to the millimeter. That should be impossible.',
    posts: [
      {
        id: 'post-syn-01',
        threadId: 'thread-synthesis-beta-feedback',
        authorId: 'user-ruth-kuroda',
        authorName: 'Ruth Kuroda',
        authorHandle: 'fieldruth',
        authorAvatar: 'compass',
        authorRole: 'Field Editor',
        createdAt: '2026-01-20 15:40',
        content: `Before SYNTHESIS was enabled, Greywake said he was 5'10", Black Hollow said 7'2", and Ash River said he had no neck.

Last Saturday, I interviewed two independent witnesses at the Route 9 junction. Both described a 6'3" man with a 4-inch stiffened collar and an elongated right arm. That is the EXACT composite generated by SYNTHESIS on Friday night.

The software isn't getting better at finding the truth. The creature is adapting to match what the archive outputs.`,
        reactions: { agree: 29, insightful: 38, disturbed: 42 },
        userReactions: []
      },
      {
        id: 'post-syn-02',
        threadId: 'thread-synthesis-beta-feedback',
        authorId: 'user-nadia-feren',
        authorName: 'Nadia Feren',
        authorHandle: 'nadia_synthesis',
        authorAvatar: 'spiral',
        authorRole: 'SYNTHESIS Lead',
        createdAt: '2026-01-20 16:15',
        content: `We are monitoring the model weights closely. The system is designed to identify shared clusters without enforcing uniformity. If anyone sees abnormal convergence in facial or cranial parameters, please use the Contradiction Override button in Pattern Lab.`,
        reactions: { agree: 18, insightful: 12, disturbed: 25 },
        userReactions: []
      }
    ]
  }
];

export const authoredReplyLibrary = [
  {
    triggerKeywords: ['collar', 'coat', 'pins', 'greywake', 'high-coat'],
    author: {
      id: 'user-lucia-mendez',
      name: 'Lucia Mendez',
      handle: 'luciawalkshome',
      role: 'Top Contributor',
      avatar: 'radio'
    },
    delayMs: 3200,
    contentTemplate: (userComment: string) =>
      `Good catch on the collar pins. In the 1874 Greywake ledger, Heinrich Vane counted four brass drafting tacks. But in Ash River in 1938, Clara Miller insisted there were six with no side seams. As long as those numbers disagree, he stays pinned to the crossroads.`
  },
  {
    triggerKeywords: ['map', 'corridor', 'coordinates', '44.2', 'line', 'survey'],
    author: {
      id: 'user-onebadmap',
      name: 'One Bad Map',
      handle: 'onebadmap',
      role: 'Cartographer',
      avatar: 'compass',
      delayMs: 4100
    },
    delayMs: 4100,
    contentTemplate: (userComment: string) =>
      `I ran your coordinates against the 1888 Thaddeus Moore survey corridor. The 44.2 km corridor line connects Greywake, Ash River, and Black Hollow in a precise mathematical axis. Moore called it 'the stride of the stranger'.`
  },
  {
    triggerKeywords: ['hollow', 'armature', 'willow', 'parchment', 'inside'],
    author: {
      id: 'user-mireya-solis',
      name: 'Mireya Solis',
      handle: 'archive_mireya',
      role: 'Board Emeritus',
      avatar: 'lantern'
    },
    delayMs: 3800,
    contentTemplate: (userComment: string) =>
      `That hollow willow armature was noted in 1899. If you see the frame, remember the old rule: never speak of both the wood and the string in the same parish. Contradiction is our only real firewall.`
  },
  {
    triggerKeywords: ['face', 'synthesis', 'features', 'eyes', 'mask', 'photo'],
    author: {
      id: 'user-tomas-grell',
      name: 'Tomas Grell',
      handle: 'tomas_image_lab',
      role: 'Image Archive Lead',
      avatar: 'camera'
    },
    delayMs: 3500,
    contentTemplate: (userComment: string) =>
      `Every historical photo from 1897 to 2004 has an unresolvable blur over the facial plane. If SYNTHESIS generates a stable facial vector, the system warning flags will trip across the entire moderation queue.`
  }
];
