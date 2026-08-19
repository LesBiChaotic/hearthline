import { Puzzle } from '../types';

export const mockPuzzles: Puzzle[] = [
  {
    id: 'puzzle-1899-cipher',
    title: 'Stage 2: Reconstruct the 2002 Convergence Incident Cipher',
    type: 'cipher',
    route: '/pattern-lab',
    prerequisites: [],
    solution: 'DO NOT GIVE IT JOINTS',
    normalizer: 'letters_and_spaces',
    hints: [
      'Look at the 2001 Townmouth forum debate between Dr. Celia Rusk and Jonah Pell.',
      'Celia warned about the danger of aligning cross-parish limb measurements.',
      'Her four-word directive regarding anatomical synthesis was later codified as the Anti-Synthesis Rule.',
      'Solution: "DO NOT GIVE IT JOINTS"'
    ],
    accessibleAlternative: 'Text Alternative: Type the phrase "DO NOT GIVE IT JOINTS" to decode the 2002 convergence incident report.',
    rewardFlags: ['FLAG_CIPHER_SOLVED', 'TIER_2_UNLOCKED'],
    storyTier: 2,
    description: 'A fragmented phrase encoded in the 2001 Townmouth forum database dump. Decode Celia Rusk\'s original warning to unlock Tier 2 archival records.',
    prompt: 'DECODE CELIA RUSK\'S 2001 WARNING DIRECTIVE:'
  },
  {
    id: 'puzzle-map-alignment',
    title: 'Stage 4: Align the 44.2 km Triangulation Axis & Blythe Archive',
    type: 'map_align',
    route: '/atlas',
    prerequisites: ['FLAG_CIPHER_SOLVED'],
    solution: 'GREYWAKE ASHRIVER BLACKHOLLOW',
    normalizer: 'letters_only',
    hints: [
      'Examine the three principal towns connected by the 44.2 km red corridor axis on the Atlas map.',
      'The northern terminus is the flooded port; the central node is the railway hub; the southern terminus is the mining basin.',
      'Enter the three town names in geographic order from north to south (Greywake, Ash River, Black Hollow).',
      'Solution: "GREYWAKE ASHRIVER BLACKHOLLOW"'
    ],
    accessibleAlternative: 'Text Alternative: Enter the three corridor towns "GREYWAKE ASHRIVER BLACKHOLLOW" to align the survey corridor.',
    rewardFlags: ['FLAG_CORRIDOR_ALIGNED', 'TIER_4_UNLOCKED'],
    storyTier: 4,
    description: 'Align the 1888 surveyor baseline corridor connecting the tactile left hand, throat resonance node, and rib ventilation network.',
    prompt: 'ENTER THE THREE TOWNS ALONG THE 44.2 KM CORRIDOR AXIS (NORTH TO SOUTH):'
  },
  {
    id: 'puzzle-moderation-recon',
    title: 'Stage 6: Reconstruct the 2010 Nine-Day Thread Log',
    type: 'thread_recon',
    route: '/archive/moderation',
    prerequisites: ['FLAG_CORRIDOR_ALIGNED'],
    solution: 'THE SHOULDER IS WRONG',
    normalizer: 'letters_and_spaces',
    hints: [
      'Read the 2010 Nine-Day Thread incident report on the Lantern Board imageboard archive.',
      'When the national anatomical body map was wiped, three moderator accounts posted the exact same four-word phrase.',
      'Look at the moderator status messages from October 24, 2010.',
      'Solution: "THE SHOULDER IS WRONG"'
    ],
    accessibleAlternative: 'Text Alternative: Enter "THE SHOULDER IS WRONG" to decrypt the 2010 Lantern moderation incident log.',
    rewardFlags: ['FLAG_NINEDAY_RECONSTRUCTED', 'TIER_6_UNLOCKED'],
    storyTier: 6,
    description: 'Reconstruct the deleted October 2010 Lantern Board moderation record to reveal why anatomical mapping triggers system-wide alarms.',
    prompt: 'ENTER THE 4-WORD MODERATOR DIRECTIVE FROM OCTOBER 24, 2010:'
  },
  {
    id: 'puzzle-face-synthesis-override',
    title: 'Stage 7: The Missing Face & Contradiction Override Protocol',
    type: 'tag_matrix',
    route: '/pattern-lab/face',
    prerequisites: ['FLAG_NINEDAY_RECONSTRUCTED'],
    solution: 'MAINTAIN CONTRADICTION',
    normalizer: 'letters_and_spaces',
    hints: [
      'The Hollow Man has never had a stable face. Every historical witness sees a blank oval or a contradictory local mask.',
      'SYNTHESIS is attempting to resolve the facial void as missing data.',
      'To prevent the entity from attaining complete physical coherence, execute the foundational archival directive.',
      'Solution: "MAINTAIN CONTRADICTION"'
    ],
    accessibleAlternative: 'Text Alternative: Type "MAINTAIN CONTRADICTION" to activate the Celia-2003 contradiction protocol.',
    rewardFlags: ['FLAG_CONTRADICTION_MAINTAINED', 'TIER_7_UNLOCKED'],
    storyTier: 7,
    description: 'Execute the emergency contradiction protocol to dispute the facial consensus vector before full manifestation occurs.',
    prompt: 'ENTER THE EMERGENCY OPERATIONAL DIRECTIVE TO PROTECT SUPERPOSITION:'
  }
];
