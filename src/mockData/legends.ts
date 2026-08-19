import { Legend } from '../types';

export const mockLegends: Legend[] = [
  {
    id: 'legend-man-folded-collar',
    title: 'The Man with the Folded Collar',
    localNames: ['The High-Coat', 'Turn-Collar', 'The Traveler without Wool', 'Der Kragenmann'],
    townIds: ['greywake', 'ash-river', 'oakhaven'],
    firstRecorded: '1874 (Greywake Gazette)',
    summary: 'A solitary traveler described standing at fence corners or road forks at twilight, wearing an outdated dark coat with an abnormally high, pressed collar that conceals the jaw and throat.',
    fullText: `Accounts across three counties describe a man who appears at rural intersections between September and November. Witnesses universally state he never turns his head independently of his torso; to look at a passerby, his entire upper body rotates in a stiff, measured arc.

He does not ask for directions, nor does he accept rides from carriage drivers or motorists. When addressed, witnesses report a faint sound like dry linen sliding against slate, but no intelligible words are spoken.

In 1912, an Ash River postman reported watching the figure walk alongside his horse-drawn cart for three miles without the sound of footfalls in the gravel road. When the postman turned a lantern toward the figure, he observed that the collar was pinned with what appeared to be heavy brass drafting pins.`,
    rules: [
      'Never step into the circle of gravel between his feet and the road ditch.',
      'Do not speak more than two syllables when passing.',
      'Do not check your rearview mirror for four hundred paces after overtaking him.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Give the stranger a different name in every parish. If two witnesses agree, one of them must lie before morning."',
    variants: [
      {
        id: 'var-1874',
        region: 'Greywake Sluice Basin',
        recordedYear: '1874',
        informant: 'Heinrich Vane (Timber Scaler)',
        keyDifferences: 'Collar is described as stiffened oiled canvas rather than dark wool.',
        text: 'He stood on the logging cribbing. When the men hollered, he did not turn his head, but his coat opened like an unlatched gate.'
      },
      {
        id: 'var-1938',
        region: 'Ash River Turnpike',
        recordedYear: '1938',
        informant: 'Clara Miller (Telephone Operator)',
        keyDifferences: 'Figure observed carrying a wooden surveyor stake with notched measurement bands.',
        text: 'He leaned against the Mile 12 post. His collar was so tall it touched the brim of his derby hat. There was no space for an ear or a jaw.'
      }
    ],
    sources: [
      {
        id: 'src-1',
        citation: 'Greywake Gazette, Vol. XII, No. 44',
        year: '1874',
        archivalSource: 'County Historical Society Microfilm Reel 4',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-gw-01', 'sighting-ar-01'],
    media: ['media-gw-scan-01', 'media-ar-sketch-01'],
    tags: ['roadside', 'figure', 'clothing', 'twilight', 'boundary', 'stiff-posture', 'throat'],
    contradictionNotes: [
      '1874 accounts describe the coat as four-buttoned brown frock; 1938 accounts claim a six-button black overcoat with no seams under the arms.',
      'Some witnesses claim he is no taller than 5\'10", while roadway fence measurements place his eye line at 7\'2".'
    ],
    relatedEntries: ['creature-hollow-man', 'legend-hollow-man-road'],
    patternFlags: ['pattern-folded-cloth', 'pattern-unmeasured-height', 'pattern-stiff-rotation'],
    anatomicalPart: 'throat_vocal'
  },
  {
    id: 'legend-hollow-man-road',
    title: 'The Hollow Man of the Backroad',
    localNames: ['The Paper Pilgrim', 'The Frame Man', 'Empty Suit', 'The Wire Walker', 'The Composite'],
    townIds: ['oakhaven', 'black-hollow', 'greywake', 'millers-creek'],
    firstRecorded: '1899 (Townmouth Forum Archives reference to 1899 diary)',
    summary: 'A persistent entity encountered on unpaved logging roads and bypasses. Witnesses describe a figure that appears solid in direct silhouette but reveals an empty, cavernous hollow beneath the garments when viewed in crosslight.',
    fullText: `First documented in the private journals of surveyor Thaddeus Moore during the boundary survey of 1899. Moore described encountering an individual standing in the middle of a newly cut transit line:

"I called out to warn him of the falling timber. He remained immobile. When I approached within thirty paces to grasp his shoulder, the wind lifted the hem of his greatcoat. The interior was completely vacant—no limbs, no ribs, only an armature of thin willow laths and dry parchment bound with surveyor's string."

Subsequent sightings across four decades describe the entity taking on increasingly coherent, human-like textures whenever two neighboring towns share identical folklore regarding its appearance.`,
    rules: [
      'Do not shine direct high-beam headlamps into the coat opening.',
      'If you hear your own voice repeated from inside the road ditch, accelerate without braking.',
      'Leave an uncreased paper receipt on the passenger seat when traveling the cutoff after midnight.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Never draw him whole. If you see the frame, speak only of the wood, never the string."',
    variants: [
      {
        id: 'var-hm-1899',
        region: 'Oakhaven Boundary Cut',
        recordedYear: '1899',
        informant: 'Thaddeus Moore (Surveyor)',
        keyDifferences: 'Described as willow laths and parchment without flesh or hair.',
        text: 'He does not breathe. He stands as a surveyor\'s tripod stands, waiting for someone to look through him.'
      },
      {
        id: 'var-hm-1982',
        region: 'Black Hollow Shaft Road',
        recordedYear: '1982',
        informant: 'Ronald Griggs (Coal Hauler)',
        keyDifferences: 'Skin and fingernails appeared complete, but jawline was absent, replaced by folded cloth.',
        text: 'He looked real till he moved. When he lifted his arm to point down the culvert, his elbow joint bent both ways like a loose hinge.'
      }
    ],
    sources: [
      {
        id: 'src-hm-1',
        citation: 'Moore Survey Field Journals, Vol. III',
        year: '1899',
        archivalSource: 'State Archives Box 14-B',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-oh-01', 'sighting-bh-01', 'sighting-gw-02'],
    media: ['media-bh-photo-01', 'media-oh-photo-01'],
    tags: ['hollow-man', 'armature', 'surveyor', 'coherence', 'backroad', 'spine'],
    contradictionNotes: [
      'Older accounts emphasize complete emptiness inside the coat; recent reports since 2014 claim to see wet bone, corded tendons, and developing facial contours.'
    ],
    relatedEntries: ['creature-hollow-man', 'legend-man-folded-collar'],
    patternFlags: ['pattern-hollow-throat', 'pattern-coherence-accumulation', 'pattern-willow-frame'],
    anatomicalPart: 'spine_road'
  },
  {
    id: 'legend-man-under-floodwall',
    title: 'The Man Under the Floodwall',
    localNames: ['The Sluice Hand', 'The Masonry Grasp', 'Gravel Palm'],
    townIds: ['greywake'],
    firstRecorded: '1882 (Greywake Watergate Log)',
    summary: 'A tactile anomaly reported under the limestone floodwall where cold river spray seeps through mortar joints. Witnesses report touching five distinct fingers embedded in wet masonry.',
    fullText: `During the floodwall reinforcement of 1882, stonecutters reported five finger-shaped indentations in the submerged bedrock under Pier 4. When the tide receded, the impressions were warm to the touch despite freezing river water.`,
    rules: [
      'Never place a bare palm against the lower floodwall stones after sundown.',
      'Throw three pinches of coarse salt into the eddy before lowering the sluice.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Never tell the town across the river what you touched in the stone."',
    variants: [],
    sources: [],
    sightings: ['sighting-gw-03'],
    media: ['media-gw-audio-01'],
    tags: ['floodwall', 'hand', 'tactile', 'submerged', 'greywake'],
    contradictionNotes: [],
    relatedEntries: ['legend-sluice-bell'],
    patternFlags: ['pattern-five-fingers', 'pattern-tactile-receptor'],
    anatomicalPart: 'left_hand_tactile'
  },
  {
    id: 'legend-long-miller',
    title: 'The Long Miller of Lower Weir',
    localNames: ['The Flume Walker', 'The High Shoulder', 'Old Flume'],
    townIds: ['millers-creek'],
    firstRecorded: '1895 (Millers Creek Gazette)',
    summary: 'A figure with disproportionately elongated right arm reported standing on the wooden flume catwalks, turning deactivated sluice gears.',
    fullText: `Millwrights at Lower Weir documented seeing a man standing upon the 4-inch catwalk without handrails. His right arm was observed reaching downward six feet below his knee to grasp the iron turn-key.`,
    rules: [
      'Do not tell the miller what the ditch man looks like.',
      'Never lock the wheel pit with brass padlocks; use only forged iron.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Do not tell the miller what the ditch man looks like."',
    variants: [],
    sources: [],
    sightings: ['sighting-mc-01', 'sighting-mc-02'],
    media: ['media-mc-photo-01'],
    tags: ['miller', 'arm', 'flume', 'weir', 'mechanical'],
    contradictionNotes: [
      'Some accounts describe an arm of polished river oak; others claim corded sinew and wet canvas.'
    ],
    relatedEntries: ['creature-mill-warden'],
    patternFlags: ['pattern-elongated-arm'],
    anatomicalPart: 'right_arm_mill'
  },
  {
    id: 'legend-orchard-listener',
    title: 'The Orchard Listener & Bone Shepherd',
    localNames: ['The Bone Shepherd', 'The Walnut Feeder', 'The Ditch Saint'],
    townIds: ['oakhaven'],
    firstRecorded: '1904 (Oakhaven Cadastre Annals)',
    summary: 'An entity reported kneeling in walnut groves and roadside ditches, gathering cracked shells and bone fragments into neat geometric rows.',
    fullText: `First described by walnut harvesters who found hundreds of cracked walnut shells arranged in concentric double rows resembling human dental arches along ditch banks.`,
    rules: [
      'Leave three unbroken walnuts on the boundary stone at dusk.',
      'Never carry the orchard story to the railway town.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Never carry the orchard story across the county line."',
    variants: [],
    sources: [],
    sightings: ['sighting-oh-02'],
    media: ['media-oh-photo-01'],
    tags: ['orchard', 'teeth', 'feeding', 'walnut', 'bone-shepherd'],
    contradictionNotes: [],
    relatedEntries: ['legend-ditch-saint'],
    patternFlags: ['pattern-dental-geometry'],
    anatomicalPart: 'teeth_feeding'
  },
  {
    id: 'legend-sleeper-in-briar',
    title: 'The Sleeper in Briar & The Hill With Hands',
    localNames: ['The Hill With Hands', 'Briar Crown', 'The Ridge Sleeper'],
    townIds: ['whispering-ridge'],
    firstRecorded: '1868 (County Topographical Record)',
    summary: 'A geological folklore motif where limestone sinkhole rims are described as the cranial contours and ear cavities of a dormant entity.',
    fullText: `Locals along the escarpment maintain that the limestone sinkholes ("chime pits") breathe in unison with barometric pressure swings, producing low harmonic sweeps that mimic respiratory rhythm.`,
    rules: [
      'Never shout into Chime Pit #3 after dark.',
      'Never carry the hill story across the river.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Never carry the hill story across the river."',
    variants: [],
    sources: [],
    sightings: ['sighting-wr-01'],
    media: ['media-wr-audio-01'],
    tags: ['ridge', 'cranial', 'sinkhole', 'acoustic', 'breathing'],
    contradictionNotes: [],
    relatedEntries: ['legend-pale-surveyor'],
    patternFlags: ['pattern-cranial-boundary'],
    anatomicalPart: 'cranial_boundary'
  },
  {
    id: 'legend-ash-rake',
    title: 'The Ash-Rake of Black Hollow',
    localNames: ['Cinder Hand', 'The Stoker', 'Old Rake'],
    townIds: ['black-hollow', 'ash-river'],
    firstRecorded: '1924 (Miners Mutual Bulletin)',
    summary: 'A long-limbed creature seen crouching over discarded coke piles and coal kilns, sifting through cooled embers with fingers resembling iron rake tines.',
    fullText: `Originally documented in 1924 by night shift guards at Black Hollow Shaft 4. The figure stands over seven feet tall, sifting through combustion slag heaps with zero thermal signature.`,
    rules: [
      'Never douse a backyard burn barrel with cold water after 8 PM.',
      'If your shovel is cold in summer, leave it outside the threshold.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Keep the coal story separate from the timber story."',
    variants: [],
    sources: [],
    sightings: ['sighting-bh-02', 'sighting-ar-02'],
    media: ['media-ar-sketch-01'],
    tags: ['furnace', 'embers', 'slag', 'mining', 'ribs'],
    contradictionNotes: [],
    relatedEntries: ['creature-ash-rake'],
    patternFlags: ['pattern-elongated-tines', 'pattern-mineral-crust'],
    anatomicalPart: 'ribs_breathing'
  },
  {
    id: 'legend-kettle-bellman',
    title: 'The Kettle Bellman & Submerged Rings',
    localNames: ['The Wet Gentleman', 'The Deep Diver', 'The Lead-Caster'],
    townIds: ['kettle-lake'],
    firstRecorded: '1905 (County Courier)',
    summary: 'A folkloric figure inhabiting the concentric underwater timber rings at the bottom of Kettle Lake, surfacing in heavy fog.',
    fullText: `Locals cast lead tokens into Kettle Lake before taking boats onto the water. Boaters who neglected this reported oars striking a firm wooden or canvas surface in 140-foot-deep water.`,
    rules: [
      'Cast one lead weight into the center of the lake at dawn.',
      'Never drop metal anchors into concentric timber zones.'
    ],
    operationalInstructionNote: 'OPERATIONAL RULE: "Keep the lake story inside the basin."',
    variants: [],
    sources: [],
    sightings: ['sighting-kl-01'],
    media: ['media-kl-scan-01'],
    tags: ['lake', 'kettle', 'moraine', 'lead', 'circulatory'],
    contradictionNotes: [],
    relatedEntries: ['creature-kettle-bellman'],
    patternFlags: ['pattern-concentric-circles'],
    anatomicalPart: 'circulatory_reservoir'
  }
];
