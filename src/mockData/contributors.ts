import { Contributor } from '../types';

export const mockContributors: Contributor[] = [
  // --- THE FOUNDERS (1997-2016) ---
  {
    id: 'user-celia-rusk',
    name: 'Dr. Celia Rusk (1952–2016)',
    handle: 'celia_rusk',
    role: 'Co-Founder & Lead Folklorist (Deceased 2016)',
    location: 'State University / Field Archives',
    bio: 'Pioneering folklorist and co-founder of the Backroad Folklore Exchange. Publicly championed regional dialect variation; privately formulated the Anti-Synthesis protocols ("keep the elbow rural", "do not give it joints", "we are not cataloguing variations; we are maintaining them").',
    avatarUrl: 'folk-seal',
    postsCount: 420,
    joinedDate: '1997-04-12',
    badges: ['Founder', 'Lead Folklorist', 'Memorial'],
    isFounder: true
  },
  {
    id: 'user-jonah-pell',
    name: 'Jonah Pell',
    handle: 'jonah_p',
    role: 'Co-Founder & Systems Librarian (Status: Inactive since 2006)',
    location: 'Last known: North Basin Cadastre Office',
    bio: 'Built the first 1999 digital index. Initially believed computational structuring would preserve oral culture; later became terrified of his own taxonomy. Vanished from the community in 2006. Account occasionally registers background session handshakes.',
    avatarUrl: 'key',
    postsCount: 312,
    joinedDate: '1997-04-12',
    badges: ['Founder', 'Systems Architect', 'Missing/Inactive'],
    isFounder: true,
    isInactiveOrDisappeared: true
  },
  {
    id: 'user-mireya-solis',
    name: 'Mireya Solis',
    handle: 'archive_mireya',
    role: 'Co-Founder & Emeritus Board Member',
    location: 'Regional Oral History Vault',
    bio: 'Oral-history archivist since 1997. Maintains the controlled contradiction strategy, knowing that deleting the archive would destroy the narrative containment that keeps the entity fragmented.',
    avatarUrl: 'lantern',
    postsCount: 654,
    joinedDate: '1997-04-12',
    badges: ['Founder', 'Board Emeritus', 'Oral Historian'],
    isFounder: true,
    isStaff: true
  },
  {
    id: 'user-ansel-blythe',
    name: 'Ansel Blythe (1967–Disappeared 2004)',
    handle: 'blythe_greywake',
    role: 'Co-Founder & Field Photographer (Disappeared 2004)',
    location: 'Greywake Corridor (Unmapped)',
    bio: 'Field photographer who compiled the 1997–2004 visual surveys. Disappeared in November 2004 while documenting the unindexed town of Greywake. His final 35mm contact sheets show an entity gaining physical resolution frame by frame.',
    avatarUrl: 'eye',
    postsCount: 204,
    joinedDate: '1997-04-12',
    badges: ['Founder', 'Field Photographer', 'Lost in Greywake'],
    isFounder: true,
    isInactiveOrDisappeared: true
  },

  // --- CURRENT STAFF (2026) ---
  {
    id: 'user-imani-vey',
    name: 'Imani Vey',
    handle: 'mod_imani',
    role: 'Community Director & Lead Moderator (Age 36)',
    location: 'Hearthline Operations Hub',
    bio: 'Pragmatic folklorist. Believes oral stories are culturally vital but non-supernatural. Increasingly alarmed by the strict, undocumented moderation history inherited from the 2007 Lantern Board.',
    avatarUrl: 'folk-seal',
    postsCount: 389,
    joinedDate: '2021-03-10',
    badges: ['Community Director', 'Staff Moderator'],
    isStaff: true
  },
  {
    id: 'user-tomas-grell',
    name: 'Tomas Grell',
    handle: 'tomas_image_lab',
    role: 'Image Archive Lead (Age 42)',
    location: 'Digital Asset Lab',
    bio: 'Oversees image deduplication and perceptual hashing. His duplicate-detection tool unwittingly accelerated visual facial convergence across disparate county collections.',
    avatarUrl: 'camera',
    postsCount: 145,
    joinedDate: '2022-06-15',
    badges: ['Image Archive Lead', 'Computer Vision'],
    isStaff: true
  },
  {
    id: 'user-ruth-kuroda',
    name: 'Ruth Kuroda',
    handle: 'fieldruth',
    role: 'Field-Research Editor (Age 39)',
    location: 'Central Lowlands & Pine Corridors',
    bio: 'Initially skeptical field editor. Her recent fieldwork logs note that newly reported roadside figures match the Pattern Lab composite model rather than traditional local lore.',
    avatarUrl: 'compass',
    postsCount: 218,
    joinedDate: '2020-01-20',
    badges: ['Field Editor', 'Field Verified'],
    isStaff: true
  },
  {
    id: 'user-eamon-price',
    name: 'Eamon Price',
    handle: 'skepticaleamon',
    role: 'Volunteer Moderator & Skeptic (Age 33)',
    location: 'Upland County',
    bio: 'Persistent rationalist. Argues that earlier moderators manufactured a self-reinforcing folklore myth through selective deletion of contradictory posts.',
    avatarUrl: 'feather',
    postsCount: 276,
    joinedDate: '2019-11-04',
    badges: ['Moderator', 'Skepticism Lead'],
    isStaff: true
  },
  {
    id: 'user-lucia-mendez',
    name: 'Lucia Mendez',
    handle: 'luciawalkshome',
    role: 'High-Volume Roadside Contributor (Age 29)',
    location: 'Route 9 Turnpike',
    bio: 'Collector of roadside folklore and mile-marker encounters. Her hometown became one of the first locations where two separate entities collapsed into a single uniform witness account.',
    avatarUrl: 'radio',
    postsCount: 340,
    joinedDate: '2023-04-18',
    badges: ['Top Contributor', 'Road Lore']
  },
  {
    id: 'user-nadia-feren',
    name: 'Nadia Feren',
    handle: 'nadia_synthesis',
    role: 'Product Manager — SYNTHESIS Beta (Age 37)',
    location: 'Platform Systems Team',
    bio: 'Leads the 2026 SYNTHESIS pattern-discovery tool. Believed computational synthesis would make regional research accessible; now terrified by model outputs preceding physical eyewitness sightings.',
    avatarUrl: 'spiral',
    postsCount: 162,
    joinedDate: '2024-02-01',
    badges: ['Product Manager', 'SYNTHESIS Lead'],
    isStaff: true
  },

  // --- RECURRING COMMUNITY ACCOUNTS ---
  {
    id: 'user-ditchlight',
    name: 'Ditchlight',
    handle: 'ditchlight',
    role: 'Drainage & Culvert Specialist',
    location: 'Black Hollow Run',
    bio: 'Documenting drainage channel legends, storm-gate echoes, and culvert markings.',
    avatarUrl: 'lantern',
    postsCount: 88,
    joinedDate: '2022-09-14',
    badges: ['Culvert Watcher']
  },
  {
    id: 'user-oldmile9',
    name: 'Old Mile 9',
    handle: 'oldmile9',
    role: 'Highway Folklore Collector',
    location: 'Route 9 Turnpike',
    bio: 'Tracking mile-marker legends, bypass encounters, and unpainted boundary stones.',
    avatarUrl: 'branch',
    postsCount: 115,
    joinedDate: '2021-08-22',
    badges: ['Roadside Lead']
  },
  {
    id: 'user-brackenradio',
    name: 'Bracken Radio',
    handle: 'brackenradio',
    role: 'Field Audio & VLF Monitor',
    location: 'Pine Escarpment',
    bio: 'Uploads high-resolution field hydrophone captures and VLF radio hiss from limestone fissures.',
    avatarUrl: 'radio',
    postsCount: 92,
    joinedDate: '2023-01-11',
    badges: ['Audio Contributor']
  },
  {
    id: 'user-onebadmap',
    name: 'One Bad Map',
    handle: 'onebadmap',
    role: 'Cadastre Cartography Enthusiast',
    location: 'County Survey Vault',
    bio: 'Overlaying 1888 triangulation benchmarks against modern satellite rasters.',
    avatarUrl: 'compass',
    postsCount: 130,
    joinedDate: '2020-05-19',
    badges: ['Cartographer']
  },
  {
    id: 'user-millghostwife',
    name: 'Mill Ghost Wife',
    handle: 'millghostwife',
    role: 'Family Oral Folklore Archivist',
    location: 'Miller\'s Creek',
    bio: 'Transcribing five generations of family mill-weir superstitions and tallow grease rituals.',
    avatarUrl: 'folk-seal',
    postsCount: 74,
    joinedDate: '2022-11-30',
    badges: ['Oral Archivist']
  },
  {
    id: 'user-thingsundertowns',
    name: 'Things Under Towns',
    handle: 'thingsundertowns',
    role: 'Subterranean Folklore Enthusiast',
    location: 'Shaft 4 Corridor',
    bio: 'Investigating abandoned coal ventilation shafts, submerged timber rings, and cellar sills.',
    avatarUrl: 'eye',
    postsCount: 156,
    joinedDate: '2021-12-05',
    badges: ['Shaft Researcher']
  }
];
