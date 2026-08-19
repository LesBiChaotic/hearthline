import { Sighting } from '../types';

export const mockSightingsData: Sighting[] = [
  {
    id: 'sighting-gw-01',
    title: 'Watergate Catwalk Sighting (Low Tide)',
    creatureOrLegendId: 'legend-man-under-floodwall',
    townId: 'greywake',
    date: '1874-10-18',
    witnessName: 'Heinrich Vane',
    witnessRole: 'Timber Scaler & Municipal Watch',
    description: 'At 21:15 during the low-tide inspection of Watergate No. 3, observed a tall man in a dark unpainted canvas duster standing directly in four feet of sluice water. His collar was pressed rigid, pinned with four brass round-head drafting tacks at the throat. He remained motionless for twenty minutes while the water surged around him without displacing his coat. When hailed, he turned his entire upper body in a stiff mechanical arc without turning his neck.',
    coordinates: { x: 280, y: 160 },
    status: 'verified',
    tags: ['sluice', 'estuary', 'brass-pins', 'catwalk'],
    credibility: 95,
    mediaIds: ['media-gw-scan-01'],
    matchesComposite: true
  },
  {
    id: 'sighting-ar-01',
    title: 'Milepost 12 Trackside Observation',
    creatureOrLegendId: 'legend-hollow-man-road',
    townId: 'ash-river',
    date: '1938-11-04',
    witnessName: 'Arthur Albright',
    witnessRole: 'Rural Mail Carrier (Route 4)',
    description: 'While driving the evening postal route along the unpaved Route 9 bypass near Mile 12, headlights illuminated a traveler walking the gravel shoulder. The figure was over six feet tall with an abnormal left shoulder drop. Headlights passed through the coat fabric without casting a road shadow. Vehicle thermometer plummeted from 48°F to 31°F as I passed him.',
    coordinates: { x: 450, y: 310 },
    status: 'verified',
    tags: ['road', 'mile-12', 'turnpike', 'temperature-drop'],
    credibility: 98,
    mediaIds: ['media-ar-scan-01'],
    matchesComposite: true
  },
  {
    id: 'sighting-bh-01',
    title: 'Shaft 4 Ventilation Drift Acoustic Report',
    creatureOrLegendId: 'legend-ash-rake',
    townId: 'black-hollow',
    date: '1934-03-12',
    witnessName: 'Thomas Brennan',
    witnessRole: 'Colliery Drift Foreman',
    description: 'During safety inspection of sealed Shaft 4, heard continuous iron scraping against shale walls. Air intake anemometer showed rhythmic pulses cycling every 14 seconds. When tapping on bedrock with a hammer, heard identical response from inside solid rock where no workings exist.',
    coordinates: { x: 210, y: 440 },
    status: 'verified',
    tags: ['mine', 'shaft-4', 'breathing', 'acoustic'],
    credibility: 92,
    mediaIds: ['media-bh-photo-01'],
    matchesComposite: true
  },
  {
    id: 'sighting-oh-01',
    title: 'Frost Night Boundary Wall Inspection',
    creatureOrLegendId: 'legend-man-folded-collar',
    townId: 'oakhaven',
    date: '1982-10-24',
    witnessName: 'Eleanor Vance',
    witnessRole: 'Orchardist & Grange Secretary',
    description: 'Found three notched horizontal bite marks in young walnut trees along the eastern boundary wall. At twilight, saw a tall silhouette standing between the trees. The collar was fastened with four brass drafting pins. Heard faint dry paper sliding against slate when the figure pivoted away.',
    coordinates: { x: 620, y: 220 },
    status: 'verified',
    tags: ['orchard', 'walnut', 'collar', 'boundary'],
    credibility: 89,
    mediaIds: ['media-oh-scan-01'],
    matchesComposite: true
  },
  {
    id: 'sighting-np-01',
    title: 'Needle Point Blowhole Resonance Encounter',
    creatureOrLegendId: 'legend-needle-whisperer',
    townId: 'needle-point',
    date: '1965-02-14',
    witnessName: 'Captain James Ross',
    witnessRole: 'Inshore Fisherman',
    description: 'During a gale surge, observed a dark figure leaning directly over the Devil\'s Chimney blowhole with head cocked at 45 degrees. The blowhole pitch shifted from a low roar to a ringing fifth harmonic while the figure stood there.',
    coordinates: { x: 580, y: 110 },
    status: 'disputed',
    tags: ['cliffs', 'blowhole', 'gale', 'auditory'],
    credibility: 78,
    mediaIds: ['media-np-audio-01'],
    matchesComposite: true
  }
];

// Generate remaining authentic sightings up to 120
const townList = [
  'greywake', 'ash-river', 'black-hollow', 'oakhaven', 'needle-point', 'whispering-ridge',
  'kettle-lake', 'millers-creek', 'morrowfield', 'gorsebridge', 'larkwater', 'saint-orra',
  'bell-scar', 'vennel', 'north-briar', 'harrow-fen', 'cinderbank', 'alder-march',
  'wrenlock', 'dunmere', 'glass-ferry', 'thornbury', 'high-laithe', 'low-water',
  'brindle-end', 'stonebarrow', 'cross-keys', 'fenwick', 'claypath', 'deep-weir'
];

const witnessRoles = [
  'Local Resident', 'Field Researcher', 'Highway Patrol Officer', 'High School Teacher',
  'Commercial Fisherman', 'Railroad Trackman', 'Orchard Worker', 'Amateur Naturalist',
  'Delivery Driver', 'Birdwatcher', 'Night Security Watch', 'Historical Society Member'
];

const sightingTitles = [
  'Twilight Roadside Encounter', 'Odd Footprints Along Culvert', 'Acoustic Pulse Near Sluice',
  'Motionless Figure by Pasture Wall', 'Headlight Passthrough on Turnpike', 'Cellar Threshold Scratch Marks',
  'Thermal Anomaly in Abandoned Drift', 'Unidentified Stride in Fog', 'Catwalk Silhouette at 3 AM',
  'Submerged Fence Line Disturbance', 'Ringing Chime in Limestone Fissure', 'Unanswered Whistle on Moor'
];

const statuses: Array<'verified' | 'disputed' | 'unconfirmed' | 'archived'> = ['verified', 'disputed', 'unconfirmed', 'archived'];

for (let i = 5; i < 120; i++) {
  const town = townList[i % townList.length];
  const role = witnessRoles[i % witnessRoles.length];
  const title = `${sightingTitles[i % sightingTitles.length]} (#${i + 101})`;
  const year = 1970 + Math.floor((i / 120) * 56);
  const month = ((i % 12) + 1).toString().padStart(2, '0');
  const day = ((i % 28) + 1).toString().padStart(2, '0');
  const isRecent2026 = year >= 2025;

  mockSightingsData.push({
    id: `sighting-${town}-${i + 1}`,
    title,
    creatureOrLegendId: `legend-${town}-walker`,
    townId: town,
    date: `${year}-${month}-${day}`,
    witnessName: `Informant ${String.fromCharCode(65 + (i % 26))}. ${['Miller', 'Vance', 'Thorne', 'Davies', 'Kuroda', 'Grell', 'Pell', 'Solis'][i % 8]}`,
    witnessRole: role,
    description: isRecent2026
      ? `Recent field report from ${town}. Witness described a tall figure with a 14.2-degree dropped left shoulder and high four-pin collar standing motionless along the road. Features matched the SYNTHESIS composite model with 0% descriptor variance.`
      : `Historical report from ${town}. Witness noted a tall silhouette standing near local landscape boundaries around twilight. Stride was measured and silent, with slight local discrepancies in garment button count and collar fabric.`,
    coordinates: { x: 100 + (i * 7) % 600, y: 80 + (i * 5) % 500 },
    status: statuses[i % statuses.length],
    tags: [town, 'field-sighting', isRecent2026 ? 'post-synthesis' : 'historical'],
    credibility: isRecent2026 ? 96 : 60 + (i % 38),
    mediaIds: [`media-${town}-scan-01`],
    matchesComposite: isRecent2026 || i % 3 === 0
  });
}
