import { Town } from '../types';

export const mockTowns: Town[] = [
  {
    id: 'greywake',
    name: 'Greywake',
    region: 'North Basin & Estuary',
    coordinates: { x: 280, y: 160 },
    populationText: '1,420 (Declining; 2020 Census)',
    summary: 'A mist-prone tidal river port established in 1842 around timber sluices and gravel dredging. Notable for continuous curfew rituals and missing parish logs.',
    history: 'Settled by Scots-Irish lumber workers and German quarrymen in 1842. The lower basin suffered catastrophic soil subsidence in 1911 and again in 1974. The town watergate operates on an archaic manual pulley system maintained by the municipal watch.',
    localLegends: ['legend-greywake-surveyor', 'legend-sluice-bell', 'legend-man-folded-collar'],
    creatures: ['creature-pale-surveyor', 'creature-hollow-man'],
    rituals: [
      'The Salt-Line Sills (scattering coarse salt across cellar thresholds every autumn equinox)',
      'The Five-Minute Hush (all town bells chime once at 21:00, followed by complete outdoor silence)',
      'The Name-Turning (reversing brass house plaques if an uninvited traveler knocks after dusk)'
    ],
    sightings: ['sighting-gw-01', 'sighting-gw-02', 'sighting-gw-03'],
    media: ['media-gw-scan-01', 'media-gw-audio-01'],
    contributors: ['user-blythe-r', 'user-elena-vance'],
    relatedTowns: ['oakhaven', 'needle-point', 'ash-river'],
    contradictions: [
      'Parish records from 1898 list 42 households that never appeared in county tax rolls.',
      'Three separate eyewitness accounts report the old railroad bridge crossing the river in opposite directions.'
    ],
    storyTier: 0
  },
  {
    id: 'oakhaven',
    name: 'Oakhaven',
    region: 'Eastern Valley Uplands',
    coordinates: { x: 540, y: 210 },
    populationText: '4,890 (Stable; 2020 Census)',
    summary: 'An agricultural market hub surrounded by old-growth walnut and oak groves. Famous for its annual Lantern Fair and heavily documented boundary-stone disputes.',
    history: 'Chartered in 1794 around a natural limestone spring. During the industrial expansion of the 1880s, attempts to build a southern rail bypass were repeatedly abandoned due to unexplained surveyor errors and equipment loss.',
    localLegends: ['legend-lantern-procession', 'legend-hollow-man-road', 'legend-threshold-beggar'],
    creatures: ['creature-threshold-beggar', 'creature-hollow-man'],
    rituals: [
      'The Lantern Stringing (hanging tallow lamps along the treeline during October moonless nights)',
      'The Third Knock Exemption (never answering the front door on the second knock; only on the first or fourth)'
    ],
    sightings: ['sighting-oh-01', 'sighting-oh-02'],
    media: ['media-oh-photo-01'],
    contributors: ['user-marcus-zhou', 'user-sarah-holloway'],
    relatedTowns: ['greywake', 'kettle-lake', 'black-hollow'],
    contradictions: [
      'The town square monument has eight sides, but surveyor maps from 1920 depict a heptagonal foundation.'
    ],
    storyTier: 0
  },
  {
    id: 'kettle-lake',
    name: 'Kettle Lake',
    region: 'Glacial Kettle Moraine',
    coordinates: { x: 670, y: 390 },
    populationText: '860 (Seasonal fluctuations; 2020 Census)',
    summary: 'A deep, spring-fed circular glacial kettle lake with no visible inlet or outlet. Cottages ring the eastern ridge, leaving the western bog shore completely undeveloped.',
    history: 'Named by surveyors in 1836 for its cauldron-like bathymetry. In 1953, divers mapping the central basin reported underwater timber posts arranged in concentric polygonal rings at a depth of 140 feet.',
    localLegends: ['legend-kettle-bellman', 'legend-submerged-choir'],
    creatures: ['creature-kettle-bellman', 'creature-sluice-watcher'],
    rituals: [
      'The Float-Lead (casting small lead tokens into the deep drop-off before launching any rowboat)',
      'Mirror Shrouding during foggy mornings'
    ],
    sightings: ['sighting-kl-01', 'sighting-kl-02'],
    media: ['media-kl-scan-01'],
    contributors: ['user-tariq-chen'],
    relatedTowns: ['oakhaven', 'millers-creek'],
    contradictions: [
      'Water temperature at 100 feet remains an unvarying 39°F year-round regardless of surface freezing or summer heatwaves.'
    ],
    storyTier: 0
  },
  {
    id: 'black-hollow',
    name: 'Black Hollow',
    region: 'Southwest Ridge & Coal Veins',
    coordinates: { x: 210, y: 440 },
    populationText: '2,110 (Declining; 2020 Census)',
    summary: 'A steep ravine town once reliant on anthracite mining. Shaft No. 4 was permanently sealed in 1962 following acoustic anomalies that disoriented shift workers.',
    history: 'Incorporated in 1869. Shaft No. 4 was abandoned when miners in adjacent drifts reported hearing rhythmic tapping that matched their own pick strikes in exact reverse cadence.',
    localLegends: ['legend-ash-rake', 'legend-ventilation-walker'],
    creatures: ['creature-ash-rake', 'creature-hollow-man'],
    rituals: [
      'The Coal-Chalking (drawing three diagonal lines over abandoned cellar openings)',
      'The Pitch-Pipe Test (whistling into empty stovepipes before lighting winter fires)'
    ],
    sightings: ['sighting-bh-01', 'sighting-bh-02'],
    media: ['media-bh-photo-01', 'media-bh-audio-01'],
    contributors: ['user-dr-sean-albright'],
    relatedTowns: ['ash-river', 'oakhaven'],
    contradictions: [
      'Mine drift blueprints from 1934 show Shaft 4 connecting to an empty natural cavity with vaulted masonry walls.'
    ],
    storyTier: 0
  },
  {
    id: 'needle-point',
    name: 'Needle Point',
    region: 'Northwest Coastal Headland',
    coordinates: { x: 150, y: 110 },
    populationText: '620 (2020 Census)',
    summary: 'A granite promontory jutting into open coastal waters. Home to a deactivated 1878 lighthouse and recurring accounts of mismatched shore shadows.',
    history: 'A maritime signaling post since the 1700s. The lighthouse keeper logbook from 1918 ends abruptly with three weeks of identical entries: "No ships in channel. Signal lit for the one who walks the surf line."',
    localLegends: ['legend-needle-fog-watcher', 'legend-tallow-man'],
    creatures: ['creature-pale-surveyor', 'creature-sluice-watcher'],
    rituals: [
      'The Oil-Drop (pouring lamp oil across tidal tidepools at low water to calm the surf)'
    ],
    sightings: ['sighting-np-01'],
    media: ['media-np-photo-01'],
    contributors: ['user-elena-vance'],
    relatedTowns: ['greywake', 'ash-river'],
    contradictions: [
      'Lighthouse lens orientation was found pointing inward toward the inland pine forest in the 1950 inspection.'
    ],
    storyTier: 0
  },
  {
    id: 'ash-river',
    name: 'Ash River',
    region: 'Central Lowlands & Pine Barrens',
    coordinates: { x: 390, y: 310 },
    populationText: '3,200 (2020 Census)',
    summary: 'Spanning both banks of a slow, silt-choked riverbed. A former charcoal burning center where residents report identical recurring roadside figures.',
    history: 'Established in 1815 around iron bogs and charcoal kilns. Kiln workers described a tall, narrow figure that stood at the edge of the smoke clearing without casting heat or shadow.',
    localLegends: ['legend-ash-rake', 'legend-charcoal-watcher', 'legend-man-folded-collar'],
    creatures: ['creature-ash-rake', 'creature-hollow-man'],
    rituals: [
      'Cinder Sweeping (sweeping ash away from the doorway toward the road at twilight)'
    ],
    sightings: ['sighting-ar-01', 'sighting-ar-02'],
    media: ['media-ar-sketch-01'],
    contributors: ['user-sarah-holloway', 'user-blythe-r'],
    relatedTowns: ['greywake', 'black-hollow', 'whispering-ridge'],
    contradictions: [
      'The county mileage stone at Mile 14 measures 1.8 miles longer in the winter than in mid-summer.'
    ],
    storyTier: 0
  },
  {
    id: 'whispering-ridge',
    name: 'Whispering Ridge',
    region: 'Northern Pine Escarpment',
    coordinates: { x: 420, y: 90 },
    populationText: '980 (2020 Census)',
    summary: 'A high limestone ridge named for wind resonance through vertical sinkholes known locally as "chime pits."',
    history: 'First explored in the 1820s. The limestone fissure network beneath the ridge acts as a giant acoustic resonator, carrying whispers spoken at the summit down into town cellars.',
    localLegends: ['legend-chime-pit-speaker', 'legend-ridge-walker'],
    creatures: ['creature-pale-surveyor'],
    rituals: [
      'The Silence-Cleft (stuffing pine boughs into sinkhole vents before storms)'
    ],
    sightings: ['sighting-wr-01'],
    media: ['media-wr-audio-01'],
    contributors: ['user-dr-sean-albright'],
    relatedTowns: ['ash-river', 'greywake'],
    contradictions: [
      'The echo delay in Pit #3 returns sound four seconds before the speaker finishes shouting.'
    ],
    storyTier: 0
  },
  {
    id: 'millers-creek',
    name: 'Miller\'s Creek',
    region: 'Southeast Mill District',
    coordinates: { x: 740, y: 290 },
    populationText: '2,750 (2020 Census)',
    summary: 'A picturesque mill village with fourteen historic mill dams, nine of which run dry despite constant upstream river flow.',
    history: 'Built during the textile boom of 1850. The largest mill wheel at Lower Weir was locked in place with iron pins in 1904 after mill hands refused to enter the raceway at night.',
    localLegends: ['legend-mill-warden', 'legend-sluice-bell'],
    creatures: ['creature-mill-warden', 'creature-sluice-watcher'],
    rituals: [
      'The Gate-Grease (anointing the sluice gears with mutton tallow every Friday evening)'
    ],
    sightings: ['sighting-mc-01', 'sighting-mc-02'],
    media: ['media-mc-photo-01'],
    contributors: ['user-tariq-chen', 'user-marcus-zhou'],
    relatedTowns: ['kettle-lake', 'oakhaven'],
    contradictions: [
      'Upstream water gauges consistently record 400 cubic feet/second more water entering the mill reach than exits below the weir.'
    ],
    storyTier: 0
  }
];
