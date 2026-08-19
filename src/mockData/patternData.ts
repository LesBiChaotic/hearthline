import { PatternCluster, AnatomyNode } from '../types';

export const mockPatternClusters: PatternCluster[] = [
  {
    id: 'cluster-collar-geometry',
    name: 'Collar Height & Pleat Topology',
    category: 'anatomical',
    confidenceScore: 94,
    involvedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road'],
    involvedTowns: ['greywake', 'ash-river', 'oakhaven'],
    sharedPhrases: [
      'high pressed collar',
      'conceals the jaw and throat',
      'fastened with brass drafting pins',
      'does not bend with wind'
    ],
    contradictionCount: 1,
    unlockedAtTier: 1,
    description: 'A cross-town linguistic concordance revealing that 94% of independent witnesses describe identical triple-pleated canvas collars secured by brass drafting pins.'
  },
  {
    id: 'cluster-rigid-gait',
    name: 'Whole-Torso Rotational Kinematics',
    category: 'spatial',
    confidenceScore: 89,
    involvedLegends: ['legend-man-folded-collar', 'legend-pale-surveyor', 'legend-ash-rake'],
    involvedTowns: ['greywake', 'needle-point', 'black-hollow'],
    sharedPhrases: [
      'never turns head independently',
      'whole upper body rotates in stiff arc',
      'zero footfall sound on gravel'
    ],
    contradictionCount: 0,
    unlockedAtTier: 2,
    description: 'Kinematic analysis of witness descriptions indicating a mechanical lack of independent cervical articulation across 4 separate regional folklore types.'
  },
  {
    id: 'cluster-five-beat-cadence',
    name: 'Five-Beat Acoustic Resonance',
    category: 'ritual',
    confidenceScore: 96,
    involvedLegends: ['legend-sluice-bell', 'legend-kettle-bellman'],
    involvedTowns: ['greywake', 'kettle-lake', 'millers-creek'],
    sharedPhrases: [
      'five strokes spaced exactly 1.05 seconds',
      'iron mallet striking submerged gears',
      'five-bubble bursts'
    ],
    contradictionCount: 0,
    unlockedAtTier: 3,
    description: 'Acoustic matching confirming identical 1.05-second pulse intervals across freshwater kettle basins and tidal sluice gates.'
  },
  {
    id: 'cluster-consensus-face',
    name: 'Facial Surface Crystallization Vector',
    category: 'anatomical',
    confidenceScore: 78,
    involvedLegends: ['legend-hollow-man-road', 'legend-man-folded-collar', 'legend-threshold-beggar'],
    involvedTowns: ['oakhaven', 'greywake', 'ash-river', 'black-hollow'],
    sharedPhrases: [
      'developing facial creases',
      'unpigmented dermal surface',
      'jawline emerging from linen folds'
    ],
    contradictionCount: 3,
    unlockedAtTier: 5,
    description: 'The final and most dangerous pattern cluster: as regional folklorists harmonize conflicting accounts, the facial void is actively synthesizing into a unified physical countenance.'
  }
];

export const mockAnatomyNodes: AnatomyNode[] = [
  {
    id: 'node-head',
    label: 'Cranial Silhouette & Facial Plane',
    anatomicalPart: 'head',
    consensusPercentage: 42,
    activeDescriptors: ['Triangular jawline', 'Smooth unpigmented brow', 'Folded linen cheekbones'],
    conflictingDescriptors: ['Empty void beneath hat brim', 'Translucent parchment envelope', 'Faceless oval'],
    connectedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road'],
    coherenceStage: 2
  },
  {
    id: 'node-collar-throat',
    label: 'Cervical Collar & Fastenings',
    anatomicalPart: 'interior',
    consensusPercentage: 98,
    activeDescriptors: ['Three-pleat canvas collar', 'Four brass round-head drafting pins', 'Tensioned linen cords'],
    conflictingDescriptors: ['None (Total Regional Consensus Reached)'],
    connectedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road', 'legend-pale-surveyor'],
    coherenceStage: 5
  },
  {
    id: 'node-torso',
    label: 'Thoracic Armature & Garments',
    anatomicalPart: 'torso',
    consensusPercentage: 91,
    activeDescriptors: ['Six-button dark overcoat', 'Willow lath rib framework', 'Absence of thoracic respiration'],
    conflictingDescriptors: ['Four-button frock (Historical 1874)'],
    connectedLegends: ['legend-hollow-man-road', 'legend-ash-rake'],
    coherenceStage: 4
  },
  {
    id: 'node-hands',
    label: 'Terminal Phalanges & Grips',
    anatomicalPart: 'hands',
    consensusPercentage: 74,
    activeDescriptors: ['Elongated iron surveyor tines', 'Pale bone-like fingers with chalk residue', 'Loose sleeve cuffs'],
    conflictingDescriptors: ['Empty sleeves pinned to pockets'],
    connectedLegends: ['legend-ash-rake', 'legend-man-folded-collar', 'legend-sluice-bell'],
    coherenceStage: 3
  },
  {
    id: 'node-limbs',
    label: 'Lower Extremities & Stride',
    anatomicalPart: 'limbs',
    consensusPercentage: 86,
    activeDescriptors: ['Rigid non-pendular stride', 'Zero displacement of loose gravel', 'Weightless transit'],
    conflictingDescriptors: ['Heavy water-soaked boots'],
    connectedLegends: ['legend-hollow-man-road', 'legend-pale-surveyor'],
    coherenceStage: 4
  }
];
