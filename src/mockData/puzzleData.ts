import { Puzzle } from '../types';

export const mockPuzzles: Puzzle[] = [
  {
    id: 'puzzle-cipher-01',
    title: 'Archival Decryption: The 1899 Surveyor\'s Bearing Cipher',
    type: 'cipher',
    route: '/pattern-lab',
    prerequisites: [],
    solution: 'AGREEMENT INCREASES MANIFESTATION',
    normalizer: 'UPPERCASE_ALPHA_ONLY',
    hints: [
      'Look at the highlighted initial letters in Thaddeus Moore\'s 1899 diary entry (Box 14-B).',
      'The cipher uses a simple Caesar shift of +3 on the second paragraph.',
      'The first word starts with A and ends with T (9 letters: A-G-R-E-E-M-E-N-T).',
      'The complete phrase is a 3-word law of the Hearthline phenomenon: "AGREEMENT INCREASES MANIFESTATION".'
    ],
    accessibleAlternative: 'Direct textual entry. You may input the 3-word phrase describing the relationship between communal consensus and physical manifestation.',
    rewardFlags: ['FLAG_CIPHER_SOLVED', 'TIER_1_UNLOCKED'],
    storyTier: 1,
    description: 'A fragmented margin note recovered from the 1899 cadastre records contains an encrypted observation written in surveyor substitution shorthand.',
    prompt: 'Decode the surveyor\'s margin rule found in Field Journal Box 14-B:'
  },
  {
    id: 'puzzle-map-align',
    title: 'Spatial Triangulation: Corridor Alignment of Sightings',
    type: 'map_align',
    route: '/pattern-lab/body',
    prerequisites: ['FLAG_CIPHER_SOLVED'],
    solution: 'GREYWAKE-ASHRIVER-OAKHAVEN',
    normalizer: 'TOWN_ID_SEQUENCE',
    hints: [
      'Check Marcus Zhou\'s GIS thread regarding the 44.2 kilometer line of sight.',
      'Connect the coastal promontory down through the central lowlands to the eastern upland.',
      'The three primary nodes along the central axis are Greywake, Ash River, and Oakhaven.',
      'Enter the three towns in north-to-south sequence: GREYWAKE-ASHRIVER-OAKHAVEN.'
    ],
    accessibleAlternative: 'Select the 3 towns that form the primary 44.2km transit corridor from north to south.',
    rewardFlags: ['FLAG_CORRIDOR_ALIGNED', 'TIER_3_UNLOCKED'],
    storyTier: 2,
    description: 'Align the three geographical benchmarks on the folklore atlas that form the direct geometric line of sight reported by the 1888 triangulation survey.',
    prompt: 'Select the 3 interconnected corridor towns in geographical order:'
  },
  {
    id: 'puzzle-thread-recon',
    title: 'Archival Reconstruction: Redacted Moderation Ticket #2026-01-B',
    type: 'thread_recon',
    route: '/archive/moderation',
    prerequisites: ['FLAG_CORRIDOR_ALIGNED'],
    solution: 'FACIAL_SYNTHESIS_PARAM_EXCEEDED',
    normalizer: 'EXACT_UPPERCASE_CODE',
    hints: [
      'Examine the internal moderation log for Incident Report #2026-01-B.',
      'Find the automated quarantine trigger string that locked Blythe\'s submission.',
      'The trigger code begins with "FACIAL_" and ends with "_EXCEEDED".',
      'The exact quarantined trigger is "FACIAL_SYNTHESIS_PARAM_EXCEEDED".'
    ],
    accessibleAlternative: 'Input the exact quarantine trigger string from the incident log.',
    rewardFlags: ['FLAG_MOD_UNLOCKED', 'TIER_4_UNLOCKED'],
    storyTier: 3,
    description: 'Reconstruct the quarantined system error code that forced the automated lock on Blythe\'s final vector composite upload.',
    prompt: 'Enter the quarantined system trigger code to decrypt Incident #2026-01-B:'
  },
  {
    id: 'puzzle-tag-matrix',
    title: 'Pattern Lab: Contradiction Injection Protocol',
    type: 'tag_matrix',
    route: '/pattern-lab/face',
    prerequisites: ['FLAG_MOD_UNLOCKED'],
    solution: 'DISPUTE_FACIAL_CONSENSUS',
    normalizer: 'EXACT_UPPERCASE_CODE',
    hints: [
      'Read Blythe\'s final warning in Greywake Notebook Page 89.',
      'Blythe writes: "To stop him from finishing his face, we must introduce disagreement."',
      'In the Pattern Lab synthesis tool, inject contradictory descriptors to destabilize the facial vector.',
      'The override command phrase is: "DISPUTE_FACIAL_CONSENSUS".'
    ],
    accessibleAlternative: 'Execute the emergency folklore contradiction protocol to prevent complete facial synthesis.',
    rewardFlags: ['FLAG_CONVERGENCE_PREVENTED', 'TIER_8_UNLOCKED'],
    storyTier: 7,
    description: 'Execute the contradiction protocol to halt the final autonomous facial synthesis and preserve the folklore state.',
    prompt: 'Enter the contradiction override protocol string:'
  }
];
