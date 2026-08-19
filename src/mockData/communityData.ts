import { CommunityThread, CommunityPost } from '../types';

export interface AuthoredReplyTemplate {
  triggerKeywords: string[];
  delayMs: number;
  author: {
    name: string;
    handle: string;
    avatar: string;
    role: string;
  };
  contentTemplate: (userText: string) => string;
}

export const authoredReplyLibrary: AuthoredReplyTemplate[] = [
  {
    triggerKeywords: ['identical', 'same creature', 'same monster', 'merge', 'collapse', 'hollow man'],
    delayMs: 2500,
    author: {
      name: 'Eamon Price',
      handle: 'skepticaleamon',
      avatar: 'compass',
      role: 'Volunteer Mod'
    },
    contentTemplate: (userText: string) =>
      `Be careful about collapsing these entries into one. When you say "${userText.slice(0, 40)}...", you're falling into the database trap. Two towns describing a tall figure in a coat is an industrial archetype, not proof of a shared biological entity.`
  },
  {
    triggerKeywords: ['collar', 'pins', 'brass', 'throat', 'fastener'],
    delayMs: 4000,
    author: {
      name: 'Tomas Grell',
      handle: 'tomas_image_lab',
      avatar: 'camera',
      role: 'Image Lab Lead'
    },
    contentTemplate: () =>
      `The four-pin brass fastener appears in both the 1874 Greywake harbor log and the 1938 Ash River negative. The spacing between the pins is identical down to 0.4 mm in optical projection.`
  },
  {
    triggerKeywords: ['shoulder', 'angle', 'gait', 'drop', 'walk'],
    delayMs: 5500,
    author: {
      name: 'Ruth Kuroda',
      handle: 'fieldruth',
      avatar: 'soundwave',
      role: 'Field-Research Editor'
    },
    contentTemplate: () =>
      `Notice how the left shoulder drop is always 14.2 degrees. In the 2010 Nine-Day thread, witnesses reported that exact abnormal angle right before the moderator purge.`
  },
  {
    triggerKeywords: ['jonah', 'celia', 'founder', '1999', '2002'],
    delayMs: 7000,
    author: {
      name: 'Mireya Solis',
      handle: 'archive_mireya',
      avatar: 'quill',
      role: 'Board Emeritus'
    },
    contentTemplate: () =>
      `We tried merging the records in 2002. Celia deleted the entire index within four hours because the new eyewitness reports were matching Jonah's sketch in real time. We are maintaining variations for a reason.`
  }
];

export const mockRooms = [
  { id: 'field-reports', name: 'Field Reports & Sighting Logs', description: 'Real-time observation notes, GPS coordinates, and raw witness testimonies from regional counties.' },
  { id: 'archival', name: 'Archival & Document Recovery', description: 'Scans, microfilm transcripts, municipal surveyor logs, and estate record cross-referencing.' },
  { id: 'linguistic', name: 'Linguistic & Oral History', description: 'Dialect maps, etymology of localized creature names, phonetic drift, and recording transcripts.' },
  { id: 'audio-media', name: 'Audio, Hydrophones & Thermal Media', description: 'Spectral analysis of field audio, acoustic resonance tests in sinkholes, and thermal captures.' },
  { id: 'town-mysteries', name: 'Township Lore & Boundary Studies', description: 'Parish border disputes, historical cadastre surveys, and municipal meeting minutes.' },
  { id: 'general-discussion', name: 'General Folklore & Community Lounge', description: 'Informal discussions, family stories, source etiquette, website feedback, and folklore humor.' }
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
        authorAvatar: 'compass',
        authorRole: 'Volunteer Mod',
        createdAt: '2026-01-14 12:45',
        content: `@luciawalkshome It's standard narrative drift. People travel along Route 9, hear a story in Ash River about a tall man with a cane, and retell it in Black Hollow with minor details swapped. The similarity is sociological, not supernatural. When an indexer clumps them together, of course witnesses start using the standardized vocabulary. It's confirmation bias.`,
        reactions: { skeptical: 15, agree: 9 },
        userReactions: []
      },
      {
        id: 'post-hm-03',
        threadId: 'thread-hollow-man-origins',
        authorId: 'user-ruth-kuroda',
        authorName: 'Ruth Kuroda',
        authorHandle: 'fieldruth',
        authorAvatar: 'soundwave',
        authorRole: 'Field-Research Editor',
        createdAt: '2026-01-14 14:10',
        content: `Except Eamon, look at the hydrophone captures from Kettle Lake and the Shaft 4 recordings. The acoustic impulses in Black Hollow cycle at 14-second intervals. In Greywake, the watergate pulses cycle at 14 seconds. These two towns have zero shared infrastructure. Why are two non-communicating physical environments registering the same biological rhythm?`,
        reactions: { insightful: 31, disturbed: 19 },
        userReactions: []
      },
      {
        id: 'post-hm-04',
        threadId: 'thread-hollow-man-origins',
        authorId: 'user-ditchlight',
        authorName: 'Ditchlight',
        authorHandle: 'ditchlight',
        authorAvatar: 'camera',
        authorRole: 'Contributor',
        createdAt: '2026-01-14 16:30',
        content: `I remember the 2002 thread before it was deleted. Jonah posted a composite drawing made in MS Paint. Within three hours, someone in Ash River posted that they'd seen a man standing by the viaduct wearing the exact collar Jonah had drawn. Celia deleted the entire board database that evening.`,
        reactions: { agree: 14, shocked: 22 },
        userReactions: []
      }
    ]
  },
  {
    id: 'thread-source-etiquette',
    roomId: 'general-discussion',
    title: 'Source Etiquette: How to document family folklore without editorializing',
    authorId: 'user-imani-vey',
    authorName: 'Imani Vey',
    authorHandle: 'mod_imani',
    authorAvatar: 'admin',
    authorRole: 'Community Director',
    createdAt: '2026-02-01 09:30',
    pin: true,
    tags: ['guidelines', 'oral-history', 'methodology', 'community'],
    postCount: 2,
    excerpt: 'A reminder on how Hearthline handles oral testimony: preserve the exact dialect, do not smooth over chronological contradictions, and never correct unusual terminology.',
    posts: [
      {
        id: 'post-se-01',
        threadId: 'thread-source-etiquette',
        authorId: 'user-imani-vey',
        authorName: 'Imani Vey',
        authorHandle: 'mod_imani',
        authorAvatar: 'admin',
        authorRole: 'Community Director',
        createdAt: '2026-02-01 09:30',
        content: `Welcome new contributors! As our archive expands, please keep in mind our core editorial principle:

1. Record verbatim terms. If an informant calls it a "water-gate tenant" instead of a ghost, use their exact phrasing.
2. Preserve contradictions. If grandfather says the bridge fell in 1912 and county records say 1914, keep both dates in the notes.
3. A story can matter without being literally true. We are here to record what people remember, not force consensus.`,
        reactions: { agree: 45, heart: 28 },
        userReactions: []
      },
      {
        id: 'post-se-02',
        threadId: 'thread-source-etiquette',
        authorId: 'user-fen-thatcher',
        authorName: 'Fen Thatcher',
        authorHandle: 'fen_thatcher',
        authorAvatar: 'reed',
        authorRole: 'Contributor',
        createdAt: '2026-02-01 10:15',
        content: `Thank you for this, Imani. In Larkwater, the older marshmen refuse to say "The Man Under the Floodwall"—they call him "The One by the Sluice." When outsiders correct them, it shuts down the whole conversation. Respecting local names is everything.`,
        reactions: { agree: 19, insightful: 12 },
        userReactions: []
      }
    ]
  },
  {
    id: 'thread-ash-river-viaduct-debunk',
    roomId: 'field-reports',
    title: 'The 1938 Ash River Viaduct Photo — Optical Analysis & Debunking',
    authorId: 'user-eamon-price',
    authorName: 'Eamon Price',
    authorHandle: 'skepticaleamon',
    authorAvatar: 'compass',
    authorRole: 'Volunteer Mod',
    createdAt: '2026-02-10 14:00',
    pin: false,
    tags: ['ash-river', 'debunking', 'photo-analysis', 'mile-12'],
    postCount: 2,
    excerpt: 'Let\'s look closely at the famous 1938 Mile 12 scan. The "dropped shoulder" is almost certainly a lens aberration combined with a weeping willow branch in the foreground.',
    posts: [
      {
        id: 'post-ar-deb-01',
        threadId: 'thread-ash-river-viaduct-debunk',
        authorId: 'user-eamon-price',
        authorName: 'Eamon Price',
        authorHandle: 'skepticaleamon',
        authorAvatar: 'compass',
        authorRole: 'Volunteer Mod',
        createdAt: '2026-02-10 14:00',
        content: `I've re-scanned the 1938 glass plate negative at 4800 DPI. When you adjust the contrast on the left side of the viaduct arch, you can see that the silhouette's 14-degree shoulder angle lines up exactly with the telegraph wire bracket mounted on the timber trestle. It's pareidolia. The human eye wants to connect the dark coat shadow with the telegraph bracket.`,
        reactions: { insightful: 22, skeptical: 14 },
        userReactions: []
      },
      {
        id: 'post-ar-deb-02',
        threadId: 'thread-ash-river-viaduct-debunk',
        authorId: 'user-tomas-grell',
        authorName: 'Tomas Grell',
        authorHandle: 'tomas_image_lab',
        authorAvatar: 'camera',
        authorRole: 'Image Lab Lead',
        createdAt: '2026-02-10 15:20',
        content: `@skepticaleamon That's a good hypothesis, Eamon, but explain why the 1982 Black Hollow coal haul photo shows the exact same 14.2-degree angle on a slag heap where there were no telegraph brackets? When you overlay the two negatives on a light table, the silhouette contours match with 98% geometric precision.`,
        reactions: { shocked: 34, agree: 21 },
        userReactions: []
      }
    ]
  },
  {
    id: 'thread-synthesis-beta-feedback',
    roomId: 'archival',
    title: 'SYNTHESIS Beta Feedback: Machine Learning Concordance Tool',
    authorId: 'user-nadia-feren',
    authorName: 'Nadia Feren',
    authorHandle: 'nadia_synthesis',
    authorAvatar: 'cpu',
    authorRole: 'Product Manager',
    createdAt: '2026-03-01 10:00',
    pin: true,
    tags: ['synthesis', 'pattern-lab', 'machine-learning', 'beta'],
    postCount: 2,
    excerpt: 'We\'ve rolled out the SYNTHESIS concordance engine in Pattern Lab. Share your thoughts on tag clustering and automated descriptor merging.',
    posts: [
      {
        id: 'post-syn-01',
        threadId: 'thread-synthesis-beta-feedback',
        authorId: 'user-nadia-feren',
        authorName: 'Nadia Feren',
        authorHandle: 'nadia_synthesis',
        authorAvatar: 'cpu',
        authorRole: 'Product Manager',
        createdAt: '2026-03-01 10:00',
        content: `Hi everyone! SYNTHESIS Beta is now live for verified researchers. The engine analyzes 80+ regional folklore corpora to calculate cross-parish consistency scores.

By clustering shared anatomical tags (collars, hands, ribs, spine), the model can generate predictive geometric composites of what historical witnesses were describing. Please share your feedback on the concordance matrix!`,
        reactions: { excited: 14, curious: 19 },
        userReactions: []
      },
      {
        id: 'post-syn-02',
        threadId: 'thread-synthesis-beta-feedback',
        authorId: 'user-mireya-solis',
        authorName: 'Mireya Solis',
        authorHandle: 'archive_mireya',
        authorAvatar: 'quill',
        authorRole: 'Board Emeritus',
        createdAt: '2026-03-01 11:45',
        content: `Nadia, turn off the automated descriptor reconciliation. We spent twenty-five years maintaining separate regional tables for a reason. If you let the algorithm resolve the conflicting button counts and facial features, you are not predicting a composite—you are building it.`,
        reactions: { disturbed: 42, agree: 38 },
        userReactions: []
      }
    ]
  }
];

// Additional diverse threads
const extraThreadTopics = [
  { room: 'general-discussion', title: 'Why do so many folklore towns have curfew bells at 21:00?', author: 'user-salt-curfew', handle: 'salt_curfew', role: 'Contributor' },
  { room: 'linguistic', title: 'Dialect map: "Turnpike" vs "Drover Cut" vs "Old Line"', author: 'user-lucia-mendez', handle: 'luciawalkshome', role: 'Oral History Fellow' },
  { room: 'audio-media', title: 'Hydrophone recordings from Deep Weir intake spillways', author: 'user-hydro-watch', handle: 'hydro_watch', role: 'Contributor' },
  { room: 'town-mysteries', title: 'The missing 1898 tax records in Greywake: flood loss or purge?', author: 'user-onebadmap', handle: 'onebadmap', role: 'Contributor' },
  { room: 'general-discussion', title: 'BBS Memories: Did anyone else use Backroad Exchange in 1997?', author: 'user-ditchlight', handle: 'ditchlight', role: 'Contributor' },
  { room: 'field-reports', title: 'Unusual walnut bark notches in Oakhaven: animal or knife?', author: 'user-orchard-warden', handle: 'orchard_warden', role: 'Contributor' },
  { room: 'archival', title: 'Celia Rusk\'s 1984 field notes: "Keep the elbow rural"', author: 'user-imani-vey', handle: 'mod_imani', role: 'Community Director' },
  { room: 'town-mysteries', title: 'Why does Route 9 milepost spacing change between Mile 11 and 14?', author: 'user-oldmile9', handle: 'oldmile9', role: 'Contributor' },
  { room: 'audio-media', title: 'VLF radio whistling spikes recorded during the summit frost', author: 'user-brackenradio', handle: 'brackenradio', role: 'Contributor' },
  { room: 'general-discussion', title: 'Humor: The top 5 worst excuses for missing curfew in Greywake', author: 'user-eamon-price', handle: 'skepticaleamon', role: 'Volunteer Mod' },
  { room: 'field-reports', title: 'Thermal scan of Shaft 4 shows 0.0°C differential with shale', author: 'user-ruth-kuroda', handle: 'fieldruth', role: 'Field-Research Editor' }
];

for (let i = 0; i < extraThreadTopics.length; i++) {
  const t = extraThreadTopics[i];
  const threadId = `thread-auto-${i + 10}`;
  mockThreads.push({
    id: threadId,
    roomId: t.room,
    title: t.title,
    authorId: t.author,
    authorName: t.handle,
    authorHandle: t.handle,
    authorAvatar: 'compass',
    authorRole: t.role,
    createdAt: `2026-02-${(i % 25) + 1} 16:20`,
    pin: false,
    tags: ['community', 'discussion', t.room],
    postCount: 3,
    excerpt: `Active community discussion regarding ${t.title.toLowerCase()}. Contributors share local oral history, fieldwork findings, and archival citations.`,
    posts: [
      {
        id: `post-${threadId}-01`,
        threadId: threadId,
        authorId: t.author,
        authorName: t.handle,
        authorHandle: t.handle,
        authorAvatar: 'compass',
        authorRole: t.role,
        createdAt: `2026-02-${(i % 25) + 1} 16:20`,
        content: `Starting a dedicated thread for our ongoing investigation into ${t.title}. Please share any archival clippings, personal family recollections, or field measurements below. Remember to keep source citations clear!`,
        reactions: { agree: 12 + i, insightful: 8 + i },
        userReactions: []
      },
      {
        id: `post-${threadId}-02`,
        threadId: threadId,
        authorId: 'user-eamon-price',
        authorName: 'Eamon Price',
        authorHandle: 'skepticaleamon',
        authorAvatar: 'compass',
        authorRole: 'Volunteer Mod',
        createdAt: `2026-02-${(i % 25) + 1} 17:05`,
        content: `From an industrial history standpoint, we should also check the 19th-century county engineering reports before jumping to supernatural explanations.`,
        reactions: { insightful: 15 },
        userReactions: []
      },
      {
        id: `post-${threadId}-03`,
        threadId: threadId,
        authorId: 'user-ruth-kuroda',
        authorName: 'Ruth Kuroda',
        authorHandle: 'fieldruth',
        authorAvatar: 'soundwave',
        authorRole: 'Field-Research Editor',
        createdAt: `2026-02-${(i % 25) + 1} 18:30`,
        content: `I've uploaded the hydrophone logs and field audio to the media archive for cross-reference. Check out the 52 Hz baseline pulse in the spectral view.`,
        reactions: { agree: 20, insightful: 14 },
        userReactions: []
      }
    ]
  });
}
