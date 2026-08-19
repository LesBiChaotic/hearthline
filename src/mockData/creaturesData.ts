import { CreatureEntry } from '../types';

export const mockCreaturesData: CreatureEntry[] = [
  {
    id: 'THE_HOLLOW_MAN',
    name: 'The Hollow Man (Composite Entity)',
    aliases: ['INDEX-ONE', 'The Country Body', 'The Composite', 'The Unfinished Traveler', 'The Regional Aggregate'],
    region: 'Inter-Parish Distributed Corridors (44.2 km Baseline Axis)',
    reportedSize: '6\'2" – 6\'4" (Stabilizing; historical reports varied from 5\'8" to 7\'6")',
    reportedMovement: 'Rigid, non-pendular linear stride; uniform speed of 4.2 mph; zero gravel/mud displacement',
    reportedFeatures: [
      'Stiffened canvas/linen frock coat with 14.2° dropped left shoulder',
      'Four brass round-head drafting pins fastening high three-pleat collar',
      'Five-finger calcified grip pads on left phalanges',
      'Absence of thoracic respiration and ocular blinking',
      'Facial plane in active topological superposition (blank oval / shifting veil)'
    ],
    behavior: 'Paces regional survey baselines, railway cuts, and sluice spillways at twilight. Manifests physical definition proportionally to inter-parish narrative agreement.',
    avoidanceRules: [
      'Maintain conflicting descriptions across neighboring townships.',
      'Never allow automated database clustering to reconcile disparate button counts.',
      'Refuse to synthesize the unindexed facial plane in the Greywake cadastre.'
    ],
    witnessVariation: [
      'Coat color described as black canvas in Greywake, grey wool in Ash River, and oilcloth in Oakhaven.',
      'Button count reported as 4, 6, or 8 depending strictly on parish tax boundary.'
    ],
    relatedLegends: ['legend-man-folded-collar', 'legend-hollow-man-road', 'legend-man-under-floodwall', 'legend-ash-rake'],
    media: ['media-composite-vector-01'],
    skepticalAnalysis: 'Folklore researchers initially classified the entity as a psychological pareidolia arising from shared industrial architectural templates. However, telemetry confirms physical sightings adopted database outputs post-2002.',
    firstRecordedDate: '1899 (Thaddeus Moore Cadastre Letter)',
    habitat: '44.2 km baseline connecting Greywake, Ash River, and Black Hollow',
    status: 'Quarantined Composite',
    anatomicalCorrespondence: 'face_unindexed_greywake',
    storyTier: 5
  },
  {
    id: 'creature-pale-surveyor',
    name: 'The Pale Surveyor of Ash River',
    aliases: ['The Mile 12 Traveler', 'The Transit Walker', 'The Ash Gorge Man'],
    region: 'Ash River Railway Corridor',
    reportedSize: '6\'3" (Uniform across rail reports)',
    reportedMovement: 'Gliding stride along railway ballast without crunching stone chips',
    reportedFeatures: ['High dark overcoat', 'Pinned linen collar', 'Brass leveling rod in left hand'],
    behavior: 'Appears on the outer shoulder of the Mile 12 railway viaduct during twilight freight train transits.',
    avoidanceRules: ['Do not look back after crossing Milepost 12 when track signals show green on empty rails.'],
    witnessVariation: ['Carrying an iron rod in 1938 reports; brass rod in 1899 diaries.'],
    relatedLegends: ['legend-pale-surveyor', 'legend-hollow-man-road'],
    media: ['media-ar-scan-01'],
    skepticalAnalysis: 'Likely an optical illusion caused by locomotive headlamps casting shadows through telegraph pole arrays.',
    firstRecordedDate: '1899',
    habitat: 'Railway cuts and ballast tracks',
    status: 'Active Investigation',
    anatomicalCorrespondence: 'throat_vocal',
    storyTier: 1
  },
  {
    id: 'creature-ash-rake',
    name: 'The Ash-Rake of Black Hollow',
    aliases: ['The Shaft 4 Stoker', 'The Coal Lungs', 'The Rib Walker'],
    region: 'Black Hollow Mining Belt',
    reportedSize: '7\'0" – 7\'6"',
    reportedMovement: 'Heavy lateral stride accompanied by metallic scraping against shale',
    reportedFeatures: ['Corrugated rib-slit coat', 'Soot-blackened hands', 'Exhales warm mineral-heavy air'],
    behavior: 'Walks subterranean ventilation drifts and draws an iron scraper across exposed coal fault lines.',
    avoidanceRules: ['Never enter an unventilated mine portal when horizontal frost lines appear on timber posts.'],
    witnessVariation: ['Seven rib slits reported by 1888 miners; six reported in 1934 safety audit.'],
    relatedLegends: ['legend-ash-rake', 'legend-shaft4-breather'],
    media: ['media-bh-photo-01'],
    skepticalAnalysis: 'Thermal currents venting from deep smoldering coal seams create rhythmic acoustic drafts mistaken for breath.',
    firstRecordedDate: '1888',
    habitat: 'Anthracite coal galleries and slag heaps',
    status: 'Active Investigation',
    anatomicalCorrespondence: 'ribs_breathing',
    storyTier: 2
  },
  {
    id: 'creature-wet-gentleman',
    name: 'The Wet Gentleman of Needle Point',
    aliases: ['The Salt Frock', 'The Sea-Drip Walker', 'Old Sea-Ear'],
    region: 'Needle Point Coastal Headland',
    reportedSize: '6\'2"',
    reportedMovement: 'Stationary leaning posture at cliff blowholes',
    reportedFeatures: ['Saturated wool coat dripping salt water', 'Head tilted at 45 degrees', 'Translucent skin'],
    behavior: 'Listens to the resonant acoustic pitch of waves compressing inside vertical granite sea caves.',
    avoidanceRules: ['Never speak full names into a blowhole during rising tide.'],
    witnessVariation: ['Carrying a brass horn in 1856; empty sleeves pinned to coat in 1940.'],
    relatedLegends: ['legend-needle-whisperer', 'legend-sea-cave-chime'],
    media: ['media-np-audio-01'],
    skepticalAnalysis: 'Sea spray and acoustic resonance inside basalt blowholes create anthropomorphic auditory hallucinations.',
    firstRecordedDate: '1856',
    habitat: 'Granite sea cliffs and tidal blowholes',
    status: 'Disputed Sighting',
    anatomicalCorrespondence: 'auditory_caves',
    storyTier: 3
  },
  {
    id: 'creature-sluice-watcher',
    name: 'The Sluice Watcher of Greywake',
    aliases: ['Old Slate-Grip', 'The High-Coat on Watergate', 'The Catwalk Walker'],
    region: 'Greywake Tidal Basin',
    reportedSize: '5\'10" – 6\'2"',
    reportedMovement: 'Stationary standing immersed in turbulent water; rigid whole-body rotation',
    reportedFeatures: ['Four brass pins at throat', 'Five chalk-white fingertips', 'Oilcloth duster'],
    behavior: 'Stands in the deep discharge pool beneath Watergate No. 3 during nighttime water releases.',
    avoidanceRules: ['Never shine directional lights into the watergate basin after the 21:00 curfew bell.'],
    witnessVariation: ['Four pins in 1874 harbor log; five iron rivets in 1912 fen ledger.'],
    relatedLegends: ['legend-man-under-floodwall', 'legend-sluice-bell'],
    media: ['media-gw-scan-01'],
    skepticalAnalysis: 'Submerged timber mooring pilings exposed during low tide cast shadows resembling high collars.',
    firstRecordedDate: '1874',
    habitat: 'Tidal sluice basins and masonry floodwalls',
    status: 'Active Investigation',
    anatomicalCorrespondence: 'left_hand_tactile',
    storyTier: 1
  }
];

// Generate remaining complete creature taxa up to 35
const creatureNames = [
  { id: 'creature-orchard-tenant', name: 'The Orchard Tenant of Oakhaven', region: 'Oakhaven', zone: 'teeth_feeding', size: '6\'1"', feat: ['Notched incisor impressions', 'Walnut bark friction'] },
  { id: 'creature-flume-keeper', name: 'The Flume Keeper of Miller\'s Creek', region: 'Miller\'s Creek', zone: 'right_arm_mill', size: '6\'8"', feat: ['Elongated right arm', 'Hydraulic valve torque grip'] },
  { id: 'creature-ridge-specter', name: 'The Summit Specter of Whispering Ridge', region: 'Whispering Ridge', zone: 'cranial_boundary', size: '7\'2"', feat: ['Cloud-obscured cranial oval', 'Magnetite compass deflection'] },
  { id: 'creature-kettle-diver', name: 'The Deep Diver of Kettle Lake', region: 'Kettle Lake', zone: 'circulatory_reservoir', size: '5\'11"', feat: ['Five-beat underwater hammer taps', 'Submerged belfry stance'] },
  { id: 'creature-pasture-specter', name: 'The Pasture Specter of Morrowfield', region: 'Morrowfield', zone: 'spine_road', size: '6\'3"', feat: ['Bone-groove baseline alignments', 'Silent salt trough presence'] },
  { id: 'creature-gorse-stalker', name: 'The Gorse Stalker of Gorsebridge', region: 'Gorsebridge', zone: 'spine_road', size: '6\'2"', feat: ['Peat moor glide', 'Zero footprint depression'] },
  { id: 'creature-reed-strider', name: 'The Reed Strider of Larkwater', region: 'Larkwater', zone: 'left_hand_tactile', size: '6\'6"', feat: ['Submerged hull finger taps', 'Cattail stalk concealment'] },
  { id: 'creature-cloister-tenant', name: 'The Cloister Tenant of Saint Orra', region: 'Saint Orra', zone: 'auditory_caves', size: '6\'0"', feat: ['Nocturnal silence enforcement', 'Stone wellhead positioning'] },
  { id: 'creature-blast-echo', name: 'The Blast Echo of Bell Scar', region: 'Bell Scar', zone: 'ribs_breathing', size: '6\'4"', feat: ['Calcite rib column resonance', 'Blast bell acoustic swing'] },
  { id: 'creature-gutter-stepper', name: 'The Gutter Stepper of Vennel', region: 'Vennel', zone: 'spine_road', size: '6\'2"', feat: ['Narrow packhorse gorge stepping', 'Cobblestone glide'] },
  { id: 'creature-briar-sleeper', name: 'The Briar Sleeper of North Briar', region: 'North Briar', zone: 'teeth_feeding', size: '5\'10"', feat: ['Thorn-locked immobility', 'Tooth-like prickle patterns'] },
  { id: 'creature-barge-sleeper', name: 'The Barge Sleeper of Harrow Fen', region: 'Harrow Fen', zone: 'left_hand_tactile', size: '6\'3"', feat: ['Silted barge prow posture', 'Mud slot impressions'] },
  { id: 'creature-cinder-stalker', name: 'The Cinder Stalker of Cinderbank', region: 'Cinderbank', zone: 'ribs_breathing', size: '6\'5"', feat: ['Smoldering seam heat tolerance', 'Warm slag footfalls'] },
  { id: 'creature-lock-drone', name: 'The Lock Drone of Wrenlock', region: 'Wrenlock', zone: 'throat_vocal', size: '6\'2"', feat: ['Seven-lock culvert hum', 'Balance beam stance'] },
  { id: 'creature-cirque-mask', name: 'The Cirque Mask of Dunmere', region: 'Dunmere', zone: 'cranial_boundary', size: '6\'1"', feat: ['Icy tarn surface reflection', 'Basalt amphitheater shadow'] },
  { id: 'creature-glass-ferryman', name: 'The Glass Ferryman', region: 'Glass Ferry', zone: 'throat_vocal', size: '6\'3"', feat: ['Guide cable brass key tapping', 'River fog transit'] },
  { id: 'creature-drover-shadow', name: 'The Drover Shadow of Thornbury', region: 'Thornbury', zone: 'spine_road', size: '6\'2"', feat: ['North shutter surveillance', 'Drover trail stride'] },
  { id: 'creature-snow-shepherd', name: 'The Snow Shepherd of High Laithe', region: 'High Laithe', zone: 'cranial_boundary', size: '6\'4"', feat: ['Blizzard wall shelter', 'Quartz outcrop stance'] },
  { id: 'creature-mudflat-crawler', name: 'The Mudflat Crawler of Low Water', region: 'Low Water', zone: 'auditory_caves', size: '5\'9"', feat: ['Intertidal mud tracking', 'Low tide bell cadence'] },
  { id: 'creature-charcoal-stoker', name: 'The Charcoal Stoker of Brindle End', region: 'Brindle End', zone: 'teeth_feeding', size: '6\'0"', feat: ['White ash circle boundary', 'Smoldering hazel pit watch'] },
  { id: 'creature-barrow-walker', name: 'The Barrow Walker of Stonebarrow', region: 'Stonebarrow', zone: 'spine_road', size: '6\'5"', feat: ['Solstice baseline tracking', 'Prehistoric cairn touch'] },
  { id: 'creature-milestone-man', name: 'The Milestone Man of Cross-Keys', region: 'Cross-Keys', zone: 'spine_road', size: '6\'3"', feat: ['Four-way porch light avoidance', 'Intersection stone pacing'] },
  { id: 'creature-windpump-watcher', name: 'The Windpump Watcher of Fenwick', region: 'Fenwick', zone: 'left_hand_tactile', size: '6\'4"', feat: ['Drainage dyke level alignment', 'Windpump sail code observer'] },
  { id: 'creature-unbaked-tenant', name: 'The Unbaked Tenant of Claypath', region: 'Claypath', zone: 'throat_vocal', size: '6\'1"', feat: ['Green brick fingerprint marks', 'Kiln chimney acoustic drone'] },
  { id: 'creature-weir-diver', name: 'The Weir Diver of Deep Weir', region: 'Deep Weir', zone: 'circulatory_reservoir', size: '6\'2"', feat: ['Concrete spillway gauge inspection', 'Hydro turbine pulse sync'] },
  { id: 'creature-culvert-tenant', name: 'The Culvert Tenant of Ash River', region: 'Ash River', zone: 'throat_vocal', size: '6\'3"', feat: ['Shale viaduct acoustic echo', 'Rail culvert voice mimicry'] },
  { id: 'creature-slag-stalker', name: 'The Slag Stalker of Black Hollow', region: 'Black Hollow', zone: 'ribs_breathing', size: '6\'11"', feat: ['Coal slate scraper drag', 'Shaft draft rhythm'] },
  { id: 'creature-cliff-listener', name: 'The Cliff Listener of Needle Point', region: 'Needle Point', zone: 'auditory_caves', size: '6\'2"', feat: ['Granite blowhole chiming', '45-degree head tilt'] },
  { id: 'creature-fog-turner', name: 'The Fog Turner of Route 9', region: 'Central Corridor', zone: 'spine_road', size: '6\'3"', feat: ['Automobile headlight passthrough', '14.2-degree left shoulder drop'] },
  { id: 'creature-weir-watcher', name: 'The Weir Watcher of Kettle Siphon', region: 'Kettle Lake', zone: 'circulatory_reservoir', size: '6\'0"', feat: ['Intake siphon pressure pulse', 'Drawdown catwalk presence'] }
];

for (let i = 0; i < creatureNames.length; i++) {
  const c = creatureNames[i];
  mockCreaturesData.push({
    id: c.id,
    name: c.name,
    aliases: [c.name, `Taxon-${i + 101}`, `Regional Variant #${i + 1}`],
    region: c.region,
    reportedSize: c.size,
    reportedMovement: 'Measured non-pendular transit adhering strictly to parish cadastre boundaries.',
    reportedFeatures: c.feat,
    behavior: `Observed at rural crossroads, waterways, or industrial remnants in ${c.region}. Exhibits uniform morphological traits while maintaining slight local descriptor contradictions.`,
    avoidanceRules: [
      `Do not standardize the name of this entity with neighboring parishes.`,
      `Report observations using local colloquial terminology only.`
    ],
    witnessVariation: [
      `Clothing materials described as linen in earlier accounts and wool in post-war reports.`,
      `Eyewitness height estimates vary by up to four inches across adjacent valleys.`
    ],
    relatedLegends: ['legend-hollow-man-road', 'legend-man-folded-collar'],
    media: [`media-${c.zone}-scan-01`],
    skepticalAnalysis: 'Oral history analysis indicates local storytellers actively preserved discrepancies in garment fabric and button count to maintain cultural independence.',
    firstRecordedDate: `${1860 + (i * 2)}`,
    habitat: `${c.region} local landscape features`,
    status: 'Unverified Folklore',
    anatomicalCorrespondence: c.zone as any,
    storyTier: (i % 5) as any
  });
}
