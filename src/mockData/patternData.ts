import { PatternCluster, AnatomyNode } from '../types';

export const mockPatternClusters: PatternCluster[] = [
  {
    id: 'cluster-hollow-collar',
    name: 'Cervical Collar Fastening Cluster (4-Pin Metric)',
    category: 'anatomical',
    confidenceScore: 98,
    involvedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road'],
    involvedTowns: ['greywake', 'ash-river', 'oakhaven'],
    sharedPhrases: ['four brass drafting pins', 'stiffened canvas collar', 'does not turn head independently'],
    contradictionCount: 1,
    unlockedAtTier: 2,
    description: 'Statistically impossible overlap in collar fastener descriptions across three non-adjacent parishes.'
  },
  {
    id: 'cluster-acoustic-cadence',
    name: 'Five-Stroke Watergate Acoustic Pulse',
    category: 'temporal',
    confidenceScore: 92,
    involvedLegends: ['legend-sluice-bell', 'legend-kettle-bellman', 'legend-long-miller'],
    involvedTowns: ['greywake', 'kettle-lake', 'millers-creek'],
    sharedPhrases: ['five strokes in rapid succession', 'tapping against iron gates', 'curfew silence'],
    contradictionCount: 0,
    unlockedAtTier: 3,
    description: 'Hydrophone recordings confirm five-stroke sub-bass acoustic impulses matching across lake and sluice basins.'
  },
  {
    id: 'cluster-triangulation-line',
    name: '1888 Survey Baseline Correlation',
    category: 'spatial',
    confidenceScore: 99,
    involvedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road', 'legend-ash-rake'],
    involvedTowns: ['greywake', 'ash-river', 'black-hollow'],
    sharedPhrases: ['44.2 km corridor line', 'transit benchmark', 'county cut line'],
    contradictionCount: 0,
    unlockedAtTier: 4,
    description: 'Sightings over 140 years lie within 120 meters of the 1888 county surveyor baseline corridor.'
  },
  {
    id: 'cluster-facial-void',
    name: 'Facial Superposition & Contour Discrepancy',
    category: 'linguistic',
    confidenceScore: 42,
    involvedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road'],
    involvedTowns: ['greywake', 'oakhaven', 'whispering-ridge'],
    sharedPhrases: ['blank oval', 'folded linen cheekbones', 'smooth unpigmented brow'],
    contradictionCount: 8,
    unlockedAtTier: 7,
    description: 'The facial plane remains the only anatomical zone in active topological superposition.'
  }
];

export const mockAnatomyNodes: AnatomyNode[] = [
  {
    id: 'node-head',
    label: 'Cranial Silhouette & Facial Plane',
    anatomicalPart: 'cranial_boundary',
    consensusPercentage: 42,
    activeDescriptors: ['Triangular jawline', 'Smooth unpigmented brow', 'Folded linen cheekbones'],
    conflictingDescriptors: ['Empty void beneath hat brim', 'Translucent parchment envelope', 'Faceless oval'],
    connectedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road'],
    coherenceStage: 2
  },
  {
    id: 'node-collar-throat',
    label: 'Cervical Collar & Throat Fastenings',
    anatomicalPart: 'throat_vocal',
    consensusPercentage: 98,
    activeDescriptors: ['Three-pleat canvas collar', 'Four brass round-head drafting pins', 'Tensioned linen cords'],
    conflictingDescriptors: ['None (Total Regional Consensus Reached)'],
    connectedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road', 'legend-pale-surveyor'],
    coherenceStage: 5
  },
  {
    id: 'node-torso',
    label: 'Thoracic Armature & Garments',
    anatomicalPart: 'ribs_breathing',
    consensusPercentage: 91,
    activeDescriptors: ['Six-button dark overcoat', 'Willow lath rib framework', 'Absence of thoracic respiration'],
    conflictingDescriptors: ['Four-button frock (Historical 1874)'],
    connectedLegends: ['legend-hollow-man-road', 'legend-ash-rake'],
    coherenceStage: 4
  },
  {
    id: 'node-hands',
    label: 'Terminal Phalanges & Tactile Grips',
    anatomicalPart: 'left_hand_tactile',
    consensusPercentage: 74,
    activeDescriptors: ['Elongated iron surveyor tines', 'Pale bone-like fingers with chalk residue', 'Loose sleeve cuffs'],
    conflictingDescriptors: ['Empty sleeves pinned to pockets'],
    connectedLegends: ['legend-ash-rake', 'legend-man-folded-collar', 'legend-man-under-floodwall'],
    coherenceStage: 3
  },
  {
    id: 'node-limbs',
    label: 'Spine & Lower Extremity Stride',
    anatomicalPart: 'spine_road',
    consensusPercentage: 86,
    activeDescriptors: ['Rigid non-pendular stride', 'Zero displacement of loose gravel', 'Weightless transit'],
    conflictingDescriptors: ['Heavy water-soaked boots'],
    connectedLegends: ['legend-hollow-man-road', 'legend-pale-surveyor'],
    coherenceStage: 4
  }
];
