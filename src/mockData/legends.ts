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
      },
      {
        id: 'src-2',
        citation: 'Oral Folktales of the Pine Escarpment, pp. 88-92',
        year: '1964',
        archivalSource: 'State University Folklore Archive',
        reliability: 'Folkloric'
      }
    ],
    sightings: ['sighting-gw-01', 'sighting-ar-01'],
    media: ['media-gw-scan-01', 'media-ar-sketch-01'],
    tags: ['roadside', 'figure', 'clothing', 'twilight', 'boundary', 'stiff-posture'],
    contradictionNotes: [
      '1874 accounts describe the coat as four-buttoned brown frock; 1938 accounts claim a six-button black overcoat with no seams under the arms.',
      'Some witnesses claim he is no taller than 5\'10", while roadway fence measurements place his eye line at 7\'2".'
    ],
    relatedEntries: ['creature-hollow-man', 'legend-hollow-man-road', 'legend-pale-surveyor'],
    patternFlags: ['pattern-folded-cloth', 'pattern-unmeasured-height', 'pattern-stiff-rotation']
  },
  {
    id: 'legend-hollow-man-road',
    title: 'The Hollow Man of the Backroad',
    localNames: ['The Paper Pilgrim', 'The Frame Man', 'Empty Suit', 'The Wire Walker'],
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
    tags: ['hollow-man', 'armature', 'surveyor', 'coherence', 'backroad'],
    contradictionNotes: [
      'Older accounts emphasize complete emptiness inside the coat; recent reports since 2014 claim to see wet bone, corded tendons, and developing facial contours.'
    ],
    relatedEntries: ['creature-hollow-man', 'legend-man-folded-collar', 'legend-pale-surveyor'],
    patternFlags: ['pattern-hollow-throat', 'pattern-coherence-accumulation', 'pattern-willow-frame']
  },
  {
    id: 'legend-ash-rake',
    title: 'The Ash-Rake of Black Hollow',
    localNames: ['Cinder Hand', 'The Stoker', 'Old Rake'],
    townIds: ['black-hollow', 'ash-river'],
    firstRecorded: '1924 (Miners Mutual Bulletin)',
    summary: 'A long-limbed creature seen crouching over discarded coke piles and coal kilns, sifting through cooled embers with fingers that appear elongated into iron tines.',
    fullText: `Originally thought to be a cautionary tale told to children to keep them away from smoldering slag heaps. In 1941, during the wartime coal surge, night shift guards at Black Hollow Shaft 4 documented four distinct encounters with a figure over seven feet tall that combed through waste slag heaps with bare hands.

Chemical analysis of slag beds visited by the entity showed total absence of trace sulfur and an unexplained crystalline crusting pattern.`,
    rules: [
      'Never douse a backyard burn barrel with cold water after 8 PM; allow it to cool dry.',
      'If you find your coal shovel cold to the touch in midsummer, leave it outside the threshold.'
    ],
    variants: [],
    sources: [
      {
        id: 'src-ar-1',
        citation: 'Miners Mutual Monthly, Issue 88',
        year: '1924',
        archivalSource: 'Anthracite Heritage Museum',
        reliability: 'Moderate'
      }
    ],
    sightings: ['sighting-bh-02', 'sighting-ar-02'],
    media: ['media-ar-sketch-01'],
    tags: ['furnace', 'embers', 'slag', 'mining', 'elongated-limbs'],
    contradictionNotes: [
      'Some witnesses claim the fingers are charred bone; others insist they are forged iron surveying pins.'
    ],
    relatedEntries: ['creature-ash-rake', 'legend-hollow-man-road'],
    patternFlags: ['pattern-elongated-tines', 'pattern-mineral-crust']
  },
  {
    id: 'legend-pale-surveyor',
    title: 'The Pale Surveyor of the High Bluff',
    localNames: ['Transit Man', 'The Boundary Ghost', 'The Leveler'],
    townIds: ['needle-point', 'whispering-ridge', 'greywake'],
    firstRecorded: '1888 (County Surveyor Records)',
    summary: 'A figure seen on cliff tops and limestone outcrops holding a brass surveyor\'s transit or plumb line, measuring angles toward populated houses.',
    fullText: `First reported during the disputed coastal boundary survey of 1888. Lighthouse keepers at Needle Point observed a man standing on the sea stack at low tide, sighting through an antique brass theodolite aimed directly at the bedroom windows of the keeper's cottage.

When approached by boat, no equipment or footprints were ever recovered from the rock ledge. Measurements taken from his sighted lines invariably intersect with old cellar hearths in Greywake and Oakhaven.`,
    rules: [
      'Do not look directly through any optical device aimed back at the surveyor.',
      'Hang heavy lace curtains on all second-story windows facing the escarpment.'
    ],
    variants: [],
    sources: [
      {
        id: 'src-ps-1',
        citation: 'Triangulation Survey of the North Bluff, Appendix D',
        year: '1888',
        archivalSource: 'County Clerk Vault',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-np-01', 'sighting-wr-01'],
    media: ['media-np-photo-01'],
    tags: ['surveyor', 'theodolite', 'bluff', 'geometry', 'optics'],
    contradictionNotes: [
      'The theodolite model identified in 1888 sketches was not manufactured until 1914.'
    ],
    relatedEntries: ['creature-pale-surveyor', 'legend-man-folded-collar'],
    patternFlags: ['pattern-triangulation', 'pattern-brass-instrument']
  },
  {
    id: 'legend-sluice-bell',
    title: 'The Sluice-Bell Watcher',
    localNames: ['Weir Keeper', 'The Drowned Rung', 'The Gate Tapper'],
    townIds: ['greywake', 'millers-creek', 'kettle-lake'],
    firstRecorded: '1862 (Millers Creek Ledger)',
    summary: 'An entity reported standing submerged up to the waist in fast-moving mill races and tidal sluices, tapping on underwater iron machinery with rhythmic strokes.',
    fullText: `Millwrights at Millers Creek and sluice tenders at Greywake have recorded acoustic disturbances in mill raceways for over 160 years. The sounds match an iron mallet striking submerged gear teeth in groups of five strokes.

When water was drained from the Greywake sluice in 1958 for maintenance, workers discovered five deep indentations in the cast iron spillway gate that matched the profile of human finger joints.`,
    rules: [
      'Never lean over the weir railings when the water runs clear enough to see the gravel bed.',
      'Keep the sluice oiling can filled with animal lard, never petroleum oil.'
    ],
    variants: [],
    sources: [
      {
        id: 'src-sb-1',
        citation: 'Millwrights Guild Annual Report',
        year: '1862',
        archivalSource: 'Industrial Heritage Archives',
        reliability: 'Moderate'
      }
    ],
    sightings: ['sighting-gw-03', 'sighting-mc-01'],
    media: ['media-gw-audio-01', 'media-mc-photo-01'],
    tags: ['water', 'sluice', 'mill', 'submerged', 'percussion'],
    contradictionNotes: [
      'Accounts vary on whether the figure is facing upstream toward the reservoir or downstream toward the sea.'
    ],
    relatedEntries: ['creature-sluice-watcher', 'creature-mill-warden'],
    patternFlags: ['pattern-five-beat-taps', 'pattern-submerged-posture']
  },
  {
    id: 'legend-kettle-bellman',
    title: 'The Kettle Bellman of Moraine Basin',
    localNames: ['The Deep Diver', 'The Lead-Caster', 'Bell of the Kettle'],
    townIds: ['kettle-lake'],
    firstRecorded: '1905 (County Courier)',
    summary: 'A folkloric figure believed to inhabit the concentric underwater timber rings at the bottom of Kettle Lake, surfacing only during heavy mist.',
    fullText: `Locals around Kettle Lake have passed down the tradition of casting lead weights into the deep kettle basin before taking rowboats onto the water. Boaters who neglected this custom reported their oars striking a firm, unyielding wooden or canvas surface just inches beneath the keel in 100-foot-deep water.`,
    rules: [
      'Cast one lead weight into the center of the lake at dawn.',
      'Never row past the buoy line if the lake surface shows no ripples in a gale.'
    ],
    variants: [],
    sources: [],
    sightings: ['sighting-kl-01'],
    media: ['media-kl-scan-01'],
    tags: ['lake', 'kettle', 'moraine', 'lead', 'submerged-timber'],
    contradictionNotes: [],
    relatedEntries: ['creature-kettle-bellman'],
    patternFlags: ['pattern-concentric-circles', 'pattern-lead-sacrifice']
  }
];
