import { CreatureEntry } from '../types';

export const mockCreatures: CreatureEntry[] = [
  {
    id: 'creature-hollow-man',
    name: 'The Hollow Man (Disputed Collective Taxonomy)',
    aliases: ['The High-Collar Entity', 'The Willow-Lath Walker', 'The Backroad Traveler', 'Entity #7-C'],
    region: 'Multi-Region Cross-Corridor (Basin, Uplands, Coal Veins, Escarpment)',
    reportedSize: '6\'4" to 7\'2" (Disputed; varies by witness perspective distance)',
    reportedMovement: 'Rigid, non-pendular gait. Whole-torso rotation without neck articulation. Footfalls produce zero gravel displacement.',
    reportedFeatures: [
      'Over-tall upright stature with unnaturally narrow shoulders',
      'High folded coat collar concealing the lower third of the head',
      'Apparent empty internal volume or wicker/wire armature in crosslight',
      'Absence of visible respiration or vapor in sub-freezing air',
      'Recent reports note emerging facial creases and unpigmented tissue'
    ],
    behavior: 'Appears at spatial thresholds (culverts, boundary markers, property lines, abandoned bypasses). Observes vehicular traffic and solitary walkers. Does not pursue or flee; remains stationary until unobserved.',
    avoidanceRules: [
      'Do not stop vehicles within 50 feet of the figure.',
      'Maintain steady forward velocity; avoid erratic deceleration.',
      'Do not engage in vocal interrogation or shout questions.',
      'Keep road maps closed and folded while traversing unpaved sections after 10 PM.'
    ],
    witnessVariation: [
      'Early accounts (1870-1920) describe a paper-and-wood framework with no flesh.',
      'Mid-century accounts (1950-1990) report heavy wool garments and an empty collar cavity.',
      'Contemporary accounts (2014-present) describe visible skin, tendon strands, and an unformed facial surface gradually taking on defined human features.'
    ],
    relatedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road', 'legend-ash-rake'],
    media: ['media-oh-photo-01', 'media-bh-photo-01', 'media-gw-scan-01'],
    sightings: ['sighting-gw-01', 'sighting-oh-01', 'sighting-bh-01', 'sighting-ar-01'],
    confidence: 68,
    disputed: true,
    storyTier: 0
  },
  {
    id: 'creature-pale-surveyor',
    name: 'The Pale Surveyor',
    aliases: ['The Transit Ghost', 'The Escarpment Observer', 'The Leveler'],
    region: 'Northwest Coastal Headland & Pine Escarpment',
    reportedSize: 'Approximately 5\'11", slender build',
    reportedMovement: 'Slow, deliberate setup of brass tripod and leveling staff. Disappears when obstructed by trees or terrain.',
    reportedFeatures: [
      'Wears grey woolen canvas work clothes from late Victorian period',
      'Carries heavy brass optical surveying transit',
      'Face obscured by broad-brimmed oilskin surveyor hat'
    ],
    behavior: 'Stationed on high topographical contours. Directs optical crosshairs toward residential structures, specifically tracking structural foundations and door thresholds.',
    avoidanceRules: [
      'Do not return gaze through binoculars or camera lenses.',
      'Do not disturb boundary markers or concrete survey benchmarks on property corners.'
    ],
    witnessVariation: [
      'Coastal witnesses report a kerosene lantern attached to tripod leg.',
      'Ridge witnesses report silence and sudden drop in ambient temperature.'
    ],
    relatedLegends: ['legend-pale-surveyor', 'legend-man-folded-collar'],
    media: ['media-np-photo-01'],
    sightings: ['sighting-np-01', 'sighting-wr-01'],
    confidence: 84,
    disputed: false,
    storyTier: 0
  },
  {
    id: 'creature-ash-rake',
    name: 'The Ash-Rake',
    aliases: ['The Stoker', 'Cinder-Claw', 'The Slag Walker'],
    region: 'Southwest Ridge Coal Veins & Central Lowlands',
    reportedSize: '7\'0" to 7\'6", stooped posture',
    reportedMovement: 'Low, crab-like loping stride along slag embankment edges.',
    reportedFeatures: [
      'Elongated arms reaching past knees',
      'Fingers resembling blackened iron rods or rake tines',
      'Charred skin with faint crystalline silicate deposits'
    ],
    behavior: 'Attracted to industrial cooling beds, blast furnace residue, and backyard ash pits. Sifts through combustion waste with apparent purpose.',
    avoidanceRules: [
      'Do not use open metal shovels in coal bins after midnight.',
      'Keep ash buckets covered with heavy iron lids until morning.'
    ],
    witnessVariation: [
      'Miners report metallic scraping sounds against steel coal cars.',
      'Farmers describe scorched circular patches in dry hayfields.'
    ],
    relatedLegends: ['legend-ash-rake'],
    media: ['media-ar-sketch-01'],
    sightings: ['sighting-bh-02', 'sighting-ar-02'],
    confidence: 79,
    disputed: false,
    storyTier: 0
  },
  {
    id: 'creature-sluice-watcher',
    name: 'The Sluice-Watcher',
    aliases: ['Weir-Tapper', 'The Watergate Lurker', 'Iron-Joint'],
    region: 'North Basin Tidal Estuary & Mill District',
    reportedSize: 'Submerged; estimated 6\'0" from shoulder width',
    reportedMovement: 'Remains stationary against strong hydraulic water flow. Arms move with rhythmic mechanical cadence.',
    reportedFeatures: [
      'Water-bleached skin texture resembling submerged timber',
      'Heavy dark coat saturated with silt and river weed',
      'Hands that produce distinct metallic ringing when striking iron spillways'
    ],
    behavior: 'Taps five-stroke rhythms against intake grates and iron spillway gears. Appears most frequently during seasonal water level adjustments.',
    avoidanceRules: [
      'Do not peer into dark water when opening sluice hand-wheels.',
      'Never drop iron tools into weir basins.'
    ],
    witnessVariation: [
      'Some witnesses claim the eyes reflect amber lantern light like animal tapetum lucidum.'
    ],
    relatedLegends: ['legend-sluice-bell'],
    media: ['media-gw-audio-01', 'media-mc-photo-01'],
    sightings: ['sighting-gw-03', 'sighting-mc-01'],
    confidence: 72,
    disputed: true,
    storyTier: 0
  },
  {
    id: 'creature-threshold-beggar',
    name: 'The Threshold Beggar',
    aliases: ['The Four-Knocker', 'The Porch Pilgrim'],
    region: 'Eastern Valley Uplands',
    reportedSize: '5\'8", heavily muffled in coats',
    reportedMovement: 'Shuffling approach toward residential porches. Departs immediately if fourth knock is ignored.',
    reportedFeatures: [
      'Multiple layered heavy coats pinned together with safety wire',
      'Carries a bundle of unwritten blank parchment cards',
      'Face completely covered by a coarse knitted shawl'
    ],
    behavior: 'Knocks exactly four times at residential doors in late autumn. Offers blank cards through mail slots if doors are not opened.',
    avoidanceRules: [
      'Do not answer the door on the second knock.',
      'Do not keep cards left on the threshold; sweep them into the yard with an unpainted broom.'
    ],
    witnessVariation: [
      'Several residents found cards that developed pencil-drawn maps after being kept in drawers for several months.'
    ],
    relatedLegends: ['legend-threshold-beggar', 'legend-man-folded-collar'],
    media: ['media-oh-photo-01'],
    sightings: ['sighting-oh-02'],
    confidence: 65,
    disputed: true,
    storyTier: 0
  },
  {
    id: 'creature-mill-warden',
    name: 'The Mill Warden',
    aliases: ['The Race Inspector', 'Old Flume'],
    region: 'Southeast Mill District',
    reportedSize: '6\'6", slender',
    reportedMovement: 'Walks along narrow wooden flume edges and timber spillway gates without losing balance.',
    reportedFeatures: [
      'Wears oilcloth cape and leather apron',
      'Carries an iron turn-key tool'
    ],
    behavior: 'Patrols dry and active mill races. Checks iron pins on deactivated mill wheels.',
    avoidanceRules: [
      'Do not enter raceway tunnels after 7 PM.',
      'Leave grease pots on mill intake ledges.'
    ],
    witnessVariation: [
      'Mill operators documented seeing the figure inside dry wheel pits that were padlocked from the exterior.'
    ],
    relatedLegends: ['legend-mill-warden', 'legend-sluice-bell'],
    media: ['media-mc-photo-01'],
    sightings: ['sighting-mc-02'],
    confidence: 81,
    disputed: false,
    storyTier: 0
  },
  {
    id: 'creature-kettle-bellman',
    name: 'The Kettle Bellman',
    aliases: ['The Deep Ringer', 'Submerged diver'],
    region: 'Glacial Kettle Moraine',
    reportedSize: 'Indeterminate; observed from water surface',
    reportedMovement: 'Slow vertical ascent from deep water drop-offs.',
    reportedFeatures: [
      'Submerged silhouette resembling canvas diving dress or weighted shroud',
      'Releases air bubbles in regular five-bubble bursts'
    ],
    behavior: 'Circles the underwater timber rings of Kettle Lake at dawn. Surfaces near stationary rowboats.',
    avoidanceRules: [
      'Cast lead token into lake center before setting out.',
      'Do not drop metal anchors into concentric timber zones.'
    ],
    witnessVariation: [
      'Divers reported finding deep chisel marks on sunken oak logs arranged in concentric rings.'
    ],
    relatedLegends: ['legend-kettle-bellman'],
    media: ['media-kl-scan-01'],
    sightings: ['sighting-kl-01', 'sighting-kl-02'],
    confidence: 60,
    disputed: true,
    storyTier: 0
  }
];
