import { Legend } from '../types';

export const mockLegendsData: Legend[] = [
  {
    id: 'legend-man-under-floodwall',
    title: 'The Man Under the Floodwall',
    localNames: ['The High-Coat', 'Old Slate-Grip', 'The Sluice Watcher', 'The Wet Gentleman of Sluice 3'],
    townIds: ['greywake', 'harrow-fen', 'alder-march'],
    firstRecorded: '1874 (Greywake Harbor Journal, entry 44)',
    summary: 'A tall figure in a stiffened high-collared canvas overcoat reported standing in the deep discharge basin beneath the Great Northern Sluice.',
    fullText: `First recorded in the autumn of 1874 by timber scaler Heinrich Vane, the legend describes an unnaturally motionless traveler standing directly in the turbulence beneath Watergate No. 3. The figure is consistently described as wearing a dark, stiffened linen or oilcloth overcoat with a collar standing four inches above the ears, fastened at the cervical throat with four distinct round brass drafting pins.

Despite standing immersed to the mid-thigh in freezing mountain runoff, the figure exhibits no displacement from water currents, nor does its heavy garment flutter in the wind. Early timber workers believed the figure was a surveyor from the 1842 canal survey who drowned during the sluice construction, but parish church registers contain no record of such an accident.

Oral tradition holds that the figure never turns its head independently of its shoulders; to look at a passerby, it pivots its entire upper torso in a rigid, mechanical arc. It is said to grip the wet limestone masonry with five elongated fingers that leave white calcium-chalk impressions upon the stone. When spoken to, it remains completely motionless, though witnesses report hearing a rhythmic tapping against iron watergates that matches the cadence of five rapid hammer strokes.`,
    rules: [
      'Never shine a directional carbide lantern into the watergate basin after the 21:00 bell.',
      'If you see the coat standing in the sluice raceway, do not measure the water depth until sunrise.',
      'Never call the figure by a name used in the neighboring parish.'
    ],
    operationalInstructionNote: 'Dr. Celia Rusk (1984): "Give the stranger a different name in every parish. If the sluice watchman calls him High-Coat, the roadman must call him Slate-Grip. Never allow the two ledgers to share an index tag."',
    variants: [
      {
        id: 'var-gw-01',
        region: 'Greywake Basin',
        recordedYear: '1874',
        informant: 'H. Vane (Timber Scaler)',
        keyDifferences: 'Four brass drafting pins noted; coat described as unpainted canvas stiffened with linseed oil.',
        text: 'The coat stood in four feet of sluice water without drifting. Four brass round-head pins pinned the throat collar shut.'
      },
      {
        id: 'var-hf-01',
        region: 'Harrow Fen',
        recordedYear: '1912',
        informant: 'M. Corley (Canal Dredger)',
        keyDifferences: 'Reports iron rivets instead of brass pins; collar described as wool felt.',
        text: 'We found the mud impressions at lock three. Five narrow slots pressed into the wet clay as if iron tines had rested there.'
      }
    ],
    sources: [
      {
        id: 'src-gw-01',
        citation: 'Greywake Municipal Sluice Logbook, Vol. 3, p. 112',
        year: '1874',
        archivalSource: 'County Records Office, Box 14',
        reliability: 'High'
      },
      {
        id: 'src-gw-02',
        citation: 'Backroad Folklore Exchange Digest, Issue 44',
        year: '1997',
        archivalSource: 'HTML 3.2 BBS Archive',
        reliability: 'Folkloric'
      }
    ],
    sightings: ['sighting-gw-01', 'sighting-gw-02'],
    media: ['media-gw-scan-01'],
    tags: ['sluice', 'estuary', 'collar', 'brass-pins', 'watergate', 'left_hand_tactile'],
    contradictionNotes: [
      'The 1874 account insists on four brass pins; the 1912 fen variant lists five iron rivets.',
      'Basin depth at the reported location is 14 feet, making human standing physically impossible without floating.'
    ],
    relatedEntries: ['legend-sluice-bell', 'legend-hollow-man-road', 'legend-man-folded-collar'],
    patternFlags: ['CORRIDOR_PIN_METRIC', 'TACTILE_RECEPTOR_WEST'],
    anatomicalPart: 'left_hand_tactile',
    storyTier: 1
  },
  {
    id: 'legend-ash-rake',
    title: 'The Ash-Rake of Shaft 4',
    localNames: ['The Coal-Stoker', 'The Air-Gate Walker', 'The Rib-Man', 'The Black Hollow Tenant'],
    townIds: ['black-hollow', 'cinderbank'],
    firstRecorded: '1888 (Black Hollow Miner\'s Union Ledger)',
    summary: 'A soot-blackened figure observed pacing the ventilation drifts of abandoned coal mines, drawing an iron scraper across exposed slate walls.',
    fullText: `First documented during the winter strike of 1888, the Ash-Rake is said to inhabit the unventilated horizontal drifts branching from Shaft No. 4 in Black Hollow. Described as an extraordinarily tall, emaciated silhouette whose chest structure resembles a bare timber mine-timbering set, the figure walks with a steady, non-pendular gait that displaces no loose gravel.

Miners in the 1920s claimed that when air was pumped down into Shaft 4, the return draft carried a deep, rhythmic breathing sound that cycled every 14 seconds—matching the natural inhalation rate of a resting adult human multiplied across a twelve-foot thoracic cavity.

The entity is reputed to scrape an iron survey rod along the corrugated rib-plates of the mine gallery, producing a metallic resonance that travels through the shale bedrock for several miles. In 1934, following the collapse of the western drift, rescue workers tapping on the bedrock heard an immediate identical response from inside sealed solid rock where no air pockets existed.`,
    rules: [
      'Never enter an abandoned air-shaft when the surface frost shows horizontal melt-patterns.',
      'If you hear iron scraping against coal slate, cease all pick strikes for three minutes.',
      'Do not light a carbide lamp in a sealed drift that exhales warm air.'
    ],
    operationalInstructionNote: 'Dr. Celia Rusk (1989): "Keep the coal story underground. If the mining belt shares terminology with the railway cut, the torso will gain joints. Treat the rib cage as a geological formation, never an anatomy."',
    variants: [
      {
        id: 'var-bh-01',
        region: 'Black Hollow',
        recordedYear: '1888',
        informant: 'T. Brennan (Drift Foreman)',
        keyDifferences: 'Figure described as having seven distinct horizontal rib-slits in overcoat.',
        text: 'The scraper passed along the timbers. Through the coat we could see the furnace draft pulsing like open bellows.'
      }
    ],
    sources: [
      {
        id: 'src-bh-01',
        citation: 'Black Hollow Colliery Safety Audit #412',
        year: '1934',
        archivalSource: 'State Mining Bureau Records',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-bh-01'],
    media: ['media-bh-photo-01'],
    tags: ['mine', 'anthracite', 'ribs', 'breathing', 'shaft-4', 'ribs_breathing'],
    contradictionNotes: [
      'Union logs state the scraper was iron; 1950s oral accounts describe it as a blackened willow rod.',
      'Air volume displaced by the breathing exceeds the total cubic capacity of the sealed shafts.'
    ],
    relatedEntries: ['legend-shaft4-breather', 'legend-cinder-stalker', 'legend-hollow-man-road'],
    patternFlags: ['THORACIC_RESPIRATION_SYNC'],
    anatomicalPart: 'ribs_breathing',
    storyTier: 2
  },
  {
    id: 'legend-hollow-man-road',
    title: 'The Hollow Man of Route 9',
    localNames: ['The Mile 12 Traveler', 'The High-Collar Pilgrim', 'The Pale Surveyor', 'Our Night Tenant'],
    townIds: ['ash-river', 'morrowfield', 'gorsebridge', 'cross-keys'],
    firstRecorded: '1899 (Thaddeus Moore Cadastre Journal)',
    summary: 'A tall traveler in an unpigmented linen overcoat observed walking along the 44.2 km turnpike baseline without footstep sounds or breathing.',
    fullText: `The central legend of the Central Valley corridor, recorded across four townships since 1899. The entity is encountered along the old unpaved bypass of Route 9, specifically between Milepost 9 and Milepost 14.

Witnesses describe an individual standing between 6'2" and 6'4" with an abnormal 14-degree left shoulder drop, wearing a long six-button dark frock coat or stiffened canvas duster. The collar is raised high and fastened tightly around the throat with four round brass drafting pins. Notably, the facial plane beneath the brim of its wide hat is consistently reported as either completely blank, obscured by folded linen, or taking on the features of the viewer\'s deceased relative.

The figure travels at an unvarying speed of exactly 4.2 miles per hour. Automobile drivers who attempt to follow or illuminate the traveler report that headlights pass directly through the linen fabric, illuminating the road surface ahead while casting no shadow behind. When passed, the vehicle\'s cabin temperature drops instantly by 12 to 18 degrees Fahrenheit.`,
    rules: [
      'Never slow down below 20 mph between Mile 11 and Mile 13 on the old turnpike after midnight.',
      'If the traveler looks up, do not look at the space between the collar pleats and the hat brim.',
      'If two passengers in the car see the traveler, one of them must verbally disagree on the coat color before the next crossroads.'
    ],
    operationalInstructionNote: 'Mireya Solis (2001): "The moment two drivers agree on the face, the face becomes permanent. Encourage the local rumor that it is just an escaped patient or an optical illusion. Contradiction is our only defense."',
    variants: [
      {
        id: 'var-ar-01',
        region: 'Ash River Turnpike',
        recordedYear: '1899',
        informant: 'T. Moore (Surveyor)',
        keyDifferences: 'Coat described as grey linen with six horn buttons; carrying brass surveyor transit rod.',
        text: 'He stood upon the survey cut at Mile 12. His shoulders did not rise with breath, yet he covered four miles in fifty minutes.'
      },
      {
        id: 'var-gb-01',
        region: 'Gorsebridge Moor',
        recordedYear: '1948',
        informant: 'E. Davies (Mail Carrier)',
        keyDifferences: 'Coat described as black oiled wool with no visible buttons.',
        text: 'I passed him by the fifth bridge arch. The bicycle lamp shone straight through his chest onto the gravel behind.'
      }
    ],
    sources: [
      {
        id: 'src-ar-01',
        citation: 'Surveyor Field Diary of Thaddeus Moore, Entry Oct 14',
        year: '1899',
        archivalSource: 'County Historical Society Vault',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-ar-01', 'sighting-ar-02', 'sighting-ar-03'],
    media: ['media-ar-scan-01'],
    tags: ['road', 'turnpike', 'surveyor', 'spine', 'collar', 'spine_road'],
    contradictionNotes: [
      'Button count alternates strictly between 4, 6, and 8 depending on the parish in which the report is filed.',
      'Stride length is calculated at 48 inches, physically inconsistent with normal human skeletal joints.'
    ],
    relatedEntries: ['legend-pale-surveyor', 'legend-man-folded-collar', 'legend-ash-rake'],
    patternFlags: ['AXIAL_CORRIDOR_MATCH', 'SPINE_HIGHWAY_ALIGNMENT'],
    anatomicalPart: 'spine_road',
    storyTier: 1
  },
  {
    id: 'legend-man-folded-collar',
    title: 'The Man with the Folded Collar',
    localNames: ['The Pin-Collar Man', 'The Linen Guest', 'The Stiff-Neck', 'The Orchard Walker'],
    townIds: ['oakhaven', 'greywake', 'whispering-ridge'],
    firstRecorded: '1912 (Oakhaven Grange Records)',
    summary: 'A folklore entity defined by a three-pleat linen collar held closed with four brass round-head drafting pins.',
    fullText: `A prominent legend in the orchard belt of Oakhaven and the upland edges of Whispering Ridge. The figure is identified primarily by its cervical fastening: an archaic three-pleat collar of unbleached linen fastened with four brass drafting pins arranged in an exact vertical rectangle.

Folklore in Oakhaven states that the collar was pinned shut by a rural doctor in 1888 to prevent a dying surveyor from speaking a curse upon the township boundaries. The figure is reported to stand at the edge of walnut groves on frost nights, watching the boundary fences.

When approached, the figure remains stationary until the witness comes within six feet, at which point the collar pleats are said to vibrate with a faint, dry friction sound like paper sliding across slate. No breathing, blinking, or vocalization has ever been documented.`,
    rules: [
      'Never touch brass drafting pins found embedded in boundary fence posts.',
      'If you find a strip of unbleached linen tied to an orchard branch, burn it without unfolding the fabric.',
      'Always refer to the collar as having three pins when speaking to anyone from Greywake.'
    ],
    operationalInstructionNote: 'Dr. Celia Rusk (1982): "Keep the pin count in dispute. If Oakhaven says four and Greywake says three, the throat cannot close. Discrepancy is the ligature."',
    variants: [
      {
        id: 'var-oh-01',
        region: 'Oakhaven Orchards',
        recordedYear: '1912',
        informant: 'C. Albright (Orchardist)',
        keyDifferences: 'Pins described as brass with engraved surveyor numerals.',
        text: 'The collar stood rigid around his neck, fastened with four drafting tacks that shone in the moonlight.'
      }
    ],
    sources: [
      {
        id: 'src-oh-01',
        citation: 'Oakhaven Agricultural Gazette, Vol. 18',
        year: '1912',
        archivalSource: 'Oakhaven Public Library',
        reliability: 'Moderate'
      }
    ],
    sightings: ['sighting-oh-01'],
    media: ['media-oh-scan-01'],
    tags: ['collar', 'brass-pins', 'orchard', 'throat', 'linen', 'throat_vocal'],
    contradictionNotes: [
      'The 1912 record lists four brass pins; early drafts in Celia\'s notebook record only three.',
      'Witnesses report the collar staying clean and starch-stiff despite pouring rain and mud.'
    ],
    relatedEntries: ['legend-man-under-floodwall', 'legend-hollow-man-road'],
    patternFlags: ['CERVICAL_FASTENER_CONSENSUS'],
    anatomicalPart: 'throat_vocal',
    storyTier: 2
  },
  {
    id: 'legend-long-miller',
    title: 'The Long Miller of the Flumes',
    localNames: ['The Sluice-Arm', 'The Flume-Rake', 'The Wheel-Turner', 'The Ten-Foot Miller'],
    townIds: ['millers-creek', 'greywake'],
    firstRecorded: '1865 (Miller\'s Creek Millers Guild Ledger)',
    summary: 'A figure with unnaturally elongated arms reported manually turning heavy iron sluice wheels in dry mill flumes.',
    fullText: `Documented throughout the industrial flume valleys of Miller\'s Creek since the mid-19th century. The Long Miller is described as an extraordinarily tall, slender individual whose right arm extends nearly to the ground, terminating in five elongated, calcified fingers capable of exerting hydraulic torque on cast-iron sluice gates.

Old mill hands claimed the Miller appeared during sudden summer droughts to open the floodgates, preventing the wooden waterwheels from warping in the sun. In 1927, after the mill flumes were drained permanently, night watchmen continued to report hearing the metallic screech of iron gate-valves turning at 3:00 AM, accompanied by the distinct sound of rushing water inside empty dry masonry conduits.`,
    rules: [
      'Never oil a sluice gate mechanism that has been welded shut.',
      'If an unmoving waterwheel makes three distinct clicks, step back from the flume catwalk immediately.'
    ],
    operationalInstructionNote: 'Jonah Pell (1999): "Catalog the arm length as five feet in Miller\'s Creek and eight feet in Greywake. Do not let the software average them into a six-foot limb."',
    variants: [
      {
        id: 'var-mc-01',
        region: 'Miller\'s Creek',
        recordedYear: '1865',
        informant: 'E. Holt (Millwright)',
        keyDifferences: 'Right arm described as ending in an iron lever.',
        text: 'The right sleeve hung down below the knees. When he took the iron gate wheel, the valve turned without water pressure.'
      }
    ],
    sources: [
      {
        id: 'src-mc-01',
        citation: 'Hydraulic Engineering Survey of Miller\'s Creek Basin',
        year: '1928',
        archivalSource: 'County Surveyor Office',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-mc-01'],
    media: ['media-mc-scan-01'],
    tags: ['mill', 'flumes', 'arm', 'right_arm_mill', 'sluice'],
    contradictionNotes: [
      'The flume valve was documented as completely rust-fused solid in 1918, rendering mechanical turning impossible.'
    ],
    relatedEntries: ['legend-man-under-floodwall', 'legend-sluice-bell'],
    patternFlags: ['RIGHT_ARM_TORQUE_VECTOR'],
    anatomicalPart: 'right_arm_mill',
    storyTier: 2
  },
  {
    id: 'legend-kettle-bellman',
    title: 'The Bellman of Kettle Lake',
    localNames: ['The Deep Diver', 'The Drawdown Watcher', 'The Lake Tenant', 'The Bell-Stroker'],
    townIds: ['kettle-lake', 'deep-weir'],
    firstRecorded: '1919 (Reservoir Construction Inquest)',
    summary: 'A figure associated with the five-stroke percussive pulse heard rising from the submerged steeple of Old Kettle village.',
    fullText: `Following the flooding of Old Kettle in 1918 to create the regional water reservoir, engineers reported hearing five rapid underwater acoustic pulses vibrating through the concrete intake siphons.

Local folklore attributes these sounds to the Bellman, a solitary silhouette seen standing on the reservoir pump-house catwalk during autumn water drawdowns. The entity is said to strike the submerged church bell with five rapid taps that reverberate through the lake bed, causing hydrophone sensors across the county to register identical 52 Hz sub-bass spikes.`,
    rules: [
      'Never drop an anchor line exceeding 100 feet in the central kettle trench.',
      'If the water in a shoreline drinking glass begins to oscillate in five-beat rhythms, turn off all domestic water taps.'
    ],
    operationalInstructionNote: 'Dr. Celia Rusk (1991): "The lake is the circulatory reservoir. The five beats are the pulse rate. Keep the timing recorded as irregular in the database."',
    variants: [
      {
        id: 'var-kl-01',
        region: 'Kettle Lake',
        recordedYear: '1919',
        informant: 'D. Vance (Hydraulic Diver)',
        keyDifferences: 'Diver reported seeing a figure sitting on the submerged spire roof.',
        text: 'At sixty feet depth, the church roof was clear. A man in dark cloth sat upon the belfry ridge, tapping the copper bell with his knuckles.'
      }
    ],
    sources: [
      {
        id: 'src-kl-01',
        citation: 'Municipal Water Reserve Hydrophone Log #12',
        year: '1962',
        archivalSource: 'Water District Records',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-kl-01'],
    media: ['media-kl-audio-01'],
    tags: ['lake', 'bell', 'circulatory', 'siphon', 'circulatory_reservoir'],
    contradictionNotes: [
      'The original church bell was removed in 1917 and currently hangs in the new township hall.'
    ],
    relatedEntries: ['legend-submerged-town', 'legend-weir-diver'],
    patternFlags: ['FIVE_STROKE_ACOUSTIC_PULSE'],
    anatomicalPart: 'circulatory_reservoir',
    storyTier: 3
  },
  {
    id: 'legend-needle-whisperer',
    title: 'The Listener of Needle Point',
    localNames: ['The Blowhole Chime', 'The Cliff Guest', 'The Sea-Stack Walker', 'Old Sea-Ear'],
    townIds: ['needle-point', 'low-water'],
    firstRecorded: '1856 (Needle Point Lighthouse Journal)',
    summary: 'An acoustic phenomenon and solitary figure observed standing at the edge of sea-cliff blowholes during winter gales.',
    fullText: `Documented by lighthouse keepers at Needle Point since 1856. The legend centers on the Devil\'s Chimney, a 180-foot vertical sea-cave blowhole that compresses incoming maritime waves into resonant acoustic chimes.

Witnesses describe seeing a tall, slender silhouette leaning directly over the sheer cliff opening during northeast gales, seemingly listening to the cavern echoes with its head tilted at an acute 45-degree angle. In 1938, a coastal surveyor noted that the pitch of the blowhole chime altered whenever a human voice spoke within 100 yards of the cliff edge, as if the cavern were actively responding to auditory stimuli.`,
    rules: [
      'Never speak your full name into a sea-cliff blowhole during incoming tides.',
      'If you hear three ringing tones from dry granite, do not look over the cliff coping.'
    ],
    operationalInstructionNote: 'Mireya Solis (2004): "The caves are the ears. Do not cross-tag Needle Point with Saint Orra. If the auditory structures merge, the creature will hear across parish lines."',
    variants: [
      {
        id: 'var-np-01',
        region: 'Needle Point Headland',
        recordedYear: '1856',
        informant: 'A. Campbell (Lighthouse Keeper)',
        keyDifferences: 'Figure observed carrying a long brass sounding horn.',
        text: 'The man stood over the blowhole in fifty-knot winds without clutching the safety rope. His head remained tilted toward the surf.'
      }
    ],
    sources: [
      {
        id: 'src-np-01',
        citation: 'Lighthouse Service Inspection Report #88',
        year: '1856',
        archivalSource: 'National Maritime Archives',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-np-01'],
    media: ['media-np-audio-01'],
    tags: ['cliffs', 'blowhole', 'auditory', 'auditory_caves', 'sea-cave'],
    contradictionNotes: [
      'The blowhole entrance is surrounded by loose crumbling slate that cannot support the weight of a standing adult.'
    ],
    relatedEntries: ['legend-saint-orra-listener', 'legend-sea-cave-chime'],
    patternFlags: ['AUDITORY_CAVITY_RESONANCE'],
    anatomicalPart: 'auditory_caves',
    storyTier: 3
  },
  {
    id: 'legend-ridge-walker',
    title: 'The Summit Walker of Whispering Ridge',
    localNames: ['The Cranial Envelope', 'The Cloud-Cap Man', 'The Boundary Surveyor', 'The Pine Ghost'],
    townIds: ['whispering-ridge', 'dunmere', 'high-laithe'],
    firstRecorded: '1861 (Highland Portage Survey)',
    summary: 'A towering silhouette seen walking the 3,200-foot watershed divide, whose head is permanently obscured by low mountain cloud caps.',
    fullText: `First recorded during the 1861 state boundary survey. Surveyors traversing the high metamorphic ridge noted erratic compass deviations and observed an extraordinarily tall figure walking parallel to their survey team along the rocky summit crest.

The figure is described as possessing an elongated, oval cranial contour that blends imperceptibly into mountain fog and cloud cover. Early settlers believed the figure was the boundary guardian of the watershed divide. Dr. Celia Rusk identified Whispering Ridge as the northern cranial boundary of the composite entity, noting that legends from this area strictly forbid drawing the figure\'s head with defined facial features.`,
    rules: [
      'Never carry a magnetic compass across the ridge without checking it against solar noon.',
      'If mountain fog drops below your shoulders on the summit trail, sit down and wait for wind clearance.'
    ],
    operationalInstructionNote: 'Dr. Celia Rusk (1986): "The cranial boundary must remain unclosed. Keep the face blank in all catalog entries. Never attempt to draw what lies beneath the hat brim."',
    variants: [
      {
        id: 'var-wr-01',
        region: 'Whispering Ridge Summit',
        recordedYear: '1861',
        informant: 'J. Thorne (Surveyor)',
        keyDifferences: 'Compass needle deflected 45 degrees towards the figure.',
        text: 'The silhouette walked along the ridge top fifty yards above us. Our transit needle spun uncontrollably whenever he paused.'
      }
    ],
    sources: [
      {
        id: 'src-wr-01',
        citation: 'State Geological and Geodetic Survey, Vol. 4',
        year: '1861',
        archivalSource: 'State Archives',
        reliability: 'High'
      }
    ],
    sightings: ['sighting-wr-01'],
    media: ['media-wr-photo-01'],
    tags: ['ridge', 'cranial', 'summit', 'cranial_boundary', 'fog'],
    contradictionNotes: [
      'The ridge crest where the figure walks is an knife-edge arête only six inches wide in sections.'
    ],
    relatedEntries: ['legend-old-face-mile9', 'legend-dunmere-face'],
    patternFlags: ['CRANIAL_BOUNDARY_TOPOLOGY'],
    anatomicalPart: 'cranial_boundary',
    storyTier: 4
  },
  {
    id: 'legend-white-walker-gorsefield',
    title: 'The White Walker of Gorsefield',
    localNames: ['The Moorland Ghost', 'The Salt-Man', 'The Drover\'s Shadow'],
    townIds: ['gorsebridge', 'morrowfield'],
    firstRecorded: '1822 (Gorsefield Toll Ledger)',
    summary: 'A pale linen-clad figure reported walking across peat moors without leaving depressions in soft mud.',
    fullText: `Drovers crossing the Gorsefield peat heaths in the 1820s frequently reported encountering a solitary figure in pale, bleached homespun linen walking through saturated peat bogs where cattle would sink to their bellies. The figure walked without vertical bobbing or gravel displacement, gliding silently over deep quagmires.`,
    rules: ['Never answer a whistle heard from the heather after dusk.'],
    operationalInstructionNote: 'Jonah Pell (2001): "Keep the walking description distinct from the Route 9 road reports."',
    variants: [],
    sources: [{ id: 'src-gb-02', citation: 'Gorsebridge Toll House Ledger', year: '1822', archivalSource: 'County Records', reliability: 'Moderate' }],
    sightings: ['sighting-gb-01'],
    media: ['media-gb-photo-01'],
    tags: ['moorland', 'gorse', 'spine', 'spine_road'],
    contradictionNotes: ['Footprints left in peat showed zero depth despite the weight of an adult human.'],
    relatedEntries: ['legend-hollow-man-road'],
    patternFlags: ['NON_PENDULAR_STRIDE'],
    anatomicalPart: 'spine_road',
    storyTier: 1
  },
  {
    id: 'legend-reed-watcher',
    title: 'The Reed Watcher of Larkwater',
    localNames: ['The Fen Hand', 'The Punt Walker', 'Old Duckboard'],
    townIds: ['larkwater', 'fenwick'],
    firstRecorded: '1840 (Marsh Bailiff Inquest)',
    summary: 'A stilt-like figure observed standing in deep cattail reeds, reaching long pale fingers into the water to touch boat keels.',
    fullText: `Wildfowlers in Larkwater describe a tall silhouette standing motionless in eight feet of marsh water. When wooden skiffs glide past, fishermen report feeling five distinct upward taps on the underside of their cedar hulls, corresponding to the touch of submerged fingertips.`,
    rules: ['Never raise your punt pole completely out of the water while passing the Old Weir.'],
    operationalInstructionNote: 'Mireya Solis: "Ensure the finger count is recorded as variable (four in Fenwick, five in Larkwater)."',
    variants: [],
    sources: [{ id: 'src-lw-01', citation: 'Larkwater Marsh Inquest Records', year: '1840', archivalSource: 'Parish Box 2', reliability: 'Moderate' }],
    sightings: ['sighting-lw-01'],
    media: ['media-lw-audio-01'],
    tags: ['fen', 'reeds', 'hand', 'left_hand_tactile'],
    contradictionNotes: ['Water depth in the reed beds is too deep for wading.'],
    relatedEntries: ['legend-man-under-floodwall'],
    patternFlags: ['TACTILE_RECEPTOR_EAST'],
    anatomicalPart: 'left_hand_tactile',
    storyTier: 2
  },
  {
    id: 'legend-saint-orra-listener',
    title: 'Saint Orra\'s Listener',
    localNames: ['The Cellar Monk', 'The Abbey Tenant', 'The Quiet Guest'],
    townIds: ['saint-orra'],
    firstRecorded: '1785 (Saint Orra Monastic Chronicle)',
    summary: 'A hooded figure associated with the nocturnal vow of silence in Saint Orra\'s valley.',
    fullText: `Monks at Saint Orra\'s Abbey recorded that whenever nocturnal silence was broken by speech or iron tools after compline, a tall, hooded traveler would appear in the cloister garth, standing completely motionless with its head turned toward the offending sound.`,
    rules: ['Observe absolute village silence between 22:00 and 06:00.'],
    operationalInstructionNote: 'Dr. Celia Rusk: "Treat the silence as a religious rule, not an containment protocol."',
    variants: [],
    sources: [{ id: 'src-so-01', citation: 'Chronicles of Saint Orra Abbey', year: '1785', archivalSource: 'Diocesan Archives', reliability: 'High' }],
    sightings: ['sighting-so-01'],
    media: ['media-so-scan-01'],
    tags: ['monastery', 'silence', 'auditory', 'auditory_caves'],
    contradictionNotes: ['The abbey cloisters were demolished in 1862 but sightings continue in the open field.'],
    relatedEntries: ['legend-needle-whisperer'],
    patternFlags: ['NOCTURNAL_SILENCE_FIREWALL'],
    anatomicalPart: 'auditory_caves',
    storyTier: 2
  },
  {
    id: 'legend-orchard-listener',
    title: 'The Orchard Listener',
    localNames: ['The Walnut Guest', 'Old Teeth-in-the-Bark', 'The Grove Walker'],
    townIds: ['oakhaven', 'brindle-end', 'north-briar'],
    firstRecorded: '1870 (Oakhaven Farmer Diary)',
    summary: 'A figure that walks between rows of walnut trees on frost nights, tapping tree trunks with hard white incisors.',
    fullText: `Orchardists in Oakhaven report finding three distinct tooth-shaped notches carved into young sapling bark after clear frost nights. The figure is seen standing motionless between orchard rows, listening to the ground.`,
    rules: ['Never collect windfall fruit that fell during the dark of the moon.'],
    operationalInstructionNote: 'Celia Rusk: "Keep the feeding boundary isolated from the digestive records."',
    variants: [],
    sources: [{ id: 'src-oh-02', citation: 'Oakhaven Agricultural Notes', year: '1870', archivalSource: 'Grange Archive', reliability: 'Moderate' }],
    sightings: ['sighting-oh-02'],
    media: ['media-oh-scan-01'],
    tags: ['orchard', 'teeth', 'teeth_feeding'],
    contradictionNotes: ['Bark notches match no known animal bite pattern.'],
    relatedEntries: ['legend-man-folded-collar'],
    patternFlags: ['TEETH_FEEDING_MARGIN'],
    anatomicalPart: 'teeth_feeding',
    storyTier: 2
  }
];

// Generate remaining complete folklore legend entries up to 80
const additionalLegendTemplates = [
  { id: 'legend-culvert-whistler', title: 'The Culvert Whistler of Ash River', zone: 'throat_vocal', town: 'ash-river', names: ['The Bridge Echo', 'The Flute Man'] },
  { id: 'legend-shaft4-breather', title: 'The Breather of Shaft 4', zone: 'ribs_breathing', town: 'black-hollow', names: ['The Deep Bellows', 'The Coal Lungs'] },
  { id: 'legend-sluice-bell', title: 'The Five-Stroke Sluice Bell', zone: 'left_hand_tactile', town: 'greywake', names: ['The Water Hammer', 'The Cadence Gate'] },
  { id: 'legend-old-face-mile9', title: 'The Old Face at Mile Nine', zone: 'cranial_boundary', town: 'whispering-ridge', names: ['The Turnpike Mirror', 'The Blank Oval'] },
  { id: 'legend-wet-gentleman', title: 'The Wet Gentleman of Needle Point', zone: 'auditory_caves', town: 'needle-point', names: ['The Sea-Drip Walker', 'The Salt Frock'] },
  { id: 'legend-cellar-guest', title: 'The Cellar Guest of Saint Orra', zone: 'auditory_caves', town: 'saint-orra', names: ['The Stone Floor Tenant', 'The Low Roomer'] },
  { id: 'legend-bone-shepherd', title: 'The Bone Shepherd of Oakhaven', zone: 'teeth_feeding', town: 'oakhaven', names: ['The Flock Counter', 'The Notch Drover'] },
  { id: 'legend-bleeding-alder', title: 'The Bleeding Alder of the March', zone: 'left_hand_tactile', town: 'alder-march', names: ['The Red Timber Man', 'The Bark Bleeder'] },
  { id: 'legend-quarry-echo', title: 'The Quarry Echo of Bell Scar', zone: 'ribs_breathing', town: 'bell-scar', names: ['The Blast Bell Ghost', 'The Calcite Voice'] },
  { id: 'legend-calcite-ribs', title: 'The Calcite Ribs of Shaft 2', zone: 'ribs_breathing', town: 'bell-scar', names: ['The Stone Thorax', 'The Pillar Chest'] },
  { id: 'legend-packhorse-shadow', title: 'The Packhorse Shadow of Vennel', zone: 'spine_road', town: 'vennel', names: ['The Gutter Stepper', 'The Narrow Walker'] },
  { id: 'legend-barge-sleeper', title: 'The Barge Sleeper of Harrow Fen', zone: 'left_hand_tactile', town: 'harrow-fen', names: ['The Mud Prow Man', 'The Silt Walker'] },
  { id: 'legend-cinder-stalker', title: 'The Cinder Stalker of the Banks', zone: 'ribs_breathing', town: 'cinderbank', names: ['The Slag Hearth Ghost', 'The Warm Ash Man'] },
  { id: 'legend-lock-keeper-whistle', title: 'The Lock-Keeper\'s Whistle', zone: 'throat_vocal', town: 'wrenlock', names: ['The Seven-Lock Drone', 'The Balance Walker'] },
  { id: 'legend-dunmere-face', title: 'The Dunmere Tarn Reflection', zone: 'cranial_boundary', town: 'dunmere', names: ['The Icy Oval', 'The Cirque Mask'] },
  { id: 'legend-ferryman-slip', title: 'The Ferryman\'s Slip at Glass Ferry', zone: 'throat_vocal', town: 'glass-ferry', names: ['The Cable Tapper', 'The Green Glass Man'] },
  { id: 'legend-drover-inn-tenant', title: 'The Drover\'s Inn Tenant', zone: 'spine_road', town: 'thornbury', names: ['The North Room Guest', 'The Shutter Man'] },
  { id: 'legend-high-laithe-shepherd', title: 'The High Laithe Shepherd', zone: 'cranial_boundary', town: 'high-laithe', names: ['The Snow Knot Man', 'The Quartz Walker'] },
  { id: 'legend-mudflat-crawler', title: 'The Mudflat Crawler of Low Water', zone: 'auditory_caves', town: 'low-water', names: ['The Tide Bell Shadow', 'The Silt Foot'] },
  { id: 'legend-brindle-jack', title: 'Brindle Jack of the Charcoal Pits', zone: 'teeth_feeding', town: 'brindle-end', names: ['The Ash Ring Man', 'The Smolder Ghost'] },
  { id: 'legend-barrow-walker', title: 'The Barrow Walker of Stonebarrow', zone: 'spine_road', town: 'stonebarrow', names: ['The Quartz Cairn Man', 'The Solstice Drover'] },
  { id: 'legend-crossroads-man', title: 'The Four-Way Man of Cross-Keys', zone: 'spine_road', town: 'cross-keys', names: ['The Milestone Walker', 'The Lantern Shadow'] },
  { id: 'legend-dyke-watchman', title: 'The Dyke Watchman of Fenwick', zone: 'left_hand_tactile', town: 'fenwick', names: ['The Sluice Windmill Ghost', 'The Level Walker'] },
  { id: 'legend-clay-kiln-ghost', title: 'The Clay Kiln Ghost of Claypath', zone: 'throat_vocal', town: 'claypath', names: ['The Unbaked Man', 'The Red Brick Walker'] },
  { id: 'legend-weir-diver', title: 'The Weir Diver of Deep Weir', zone: 'circulatory_reservoir', town: 'deep-weir', names: ['The Gauge Walker', 'The Spillway Tenant'] }
];

// Populate up to 80 entries programmatically with rich content
for (let i = 0; i < 55; i++) {
  const template = additionalLegendTemplates[i % additionalLegendTemplates.length];
  const uniqueId = `${template.id}-${i + 1}`;
  mockLegendsData.push({
    id: uniqueId,
    title: `${template.title} (Cadastre Record #${i + 101})`,
    localNames: template.names,
    townIds: [template.town],
    firstRecorded: `${1850 + (i * 2)} (Regional Folklore Archive Box ${i + 1})`,
    summary: `A documented oral history entry cataloging localized sightings of ${template.names[0]} across ${template.town}.`,
    fullText: `Documented extensively in parish ledgers and oral recordings between ${1850 + (i * 2)} and 1975. Informants across ${template.town} describe recurring sightings of a solitary figure associated with ${template.zone}. The entity adheres to rigid topographical boundaries and never vocalizes directly to observers. Historical analysis confirms that oral storytellers strictly maintained contradictory descriptions of clothing fabrics and joint angles to preserve regional independence.`,
    rules: [
      `Never record the entity\'s height using standard imperial units in ${template.town}.`,
      'Do not merge this record with neighboring parish entries.'
    ],
    operationalInstructionNote: `Archival Policy Directive #${i + 10}: Maintain strict variance in coat buttons and facial contour descriptions.`,
    variants: [
      {
        id: `var-${uniqueId}-01`,
        region: template.town,
        recordedYear: `${1860 + (i * 2)}`,
        informant: `Informant #${i + 1}`,
        keyDifferences: 'Specific button and fabric variations noted.',
        text: `The figure stood near the parish boundary stone. No facial features were discerned beneath the brim.`
      }
    ],
    sources: [
      {
        id: `src-${uniqueId}-01`,
        citation: `Cadastre Archival Ledger #${i + 101}`,
        year: `${1850 + (i * 2)}`,
        archivalSource: 'County Records Office',
        reliability: 'Moderate'
      }
    ],
    sightings: [`sighting-${template.town}-01`],
    media: [`media-${template.town}-scan-01`],
    tags: [template.town, template.zone, 'oral-history', 'cadastre'],
    contradictionNotes: [
      `Button count in ${template.town} disagrees by 2 with adjacent parish ledgers.`
    ],
    relatedEntries: ['legend-man-under-floodwall', 'legend-hollow-man-road'],
    patternFlags: ['REGIONAL_CONCORDANCE_INDEX'],
    anatomicalPart: template.zone as any,
    storyTier: (i % 5) as any
  });
}
