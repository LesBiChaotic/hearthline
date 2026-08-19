import { ArchiveItem } from '../types';

export const mockArchiveItemsData: ArchiveItem[] = [
  {
    id: 'arch-1997-backroad',
    era: '1997',
    title: 'Backroad Folklore Exchange — Digest #44 (November 1997)',
    author: 'Dr. Celia Rusk, Jonah Pell, Mireya Solis, Ansel Blythe',
    date: '1997-11-14',
    townId: 'greywake',
    originalFormat: 'HTML 3.2 Web Ring & Majordomo List Digest',
    textContent: `===================================================================
BACKROAD FOLKLORE EXCHANGE -- MAILING LIST DIGEST #44 (NOV 14 1997)
Founders: Dr. C. Rusk, J. Pell (SysOp), M. Solis, A. Blythe (Photographer)
===================================================================

[TOPIC: The Route 9 Turnpike Walking Figure]
From: Dr. Celia Rusk <crusk@state.edu>
To: backroad-list@listserv.org
Subject: Variance retention in the lower counties

Jonah's new relational indexing script is very clever, but we must take
great care not to merge the Greywake 'High-Coat' with the Black Hollow
'Ash-Rake'. In Greywake, the informant swears the buttons are brass tacks;
in Black Hollow, they are iron rivets. 

Keep the differences intact in the ASCII tables. If we collapse these
two accounts into one taxon, we lose the specific oral history of both
valleys.

---
From: Jonah Pell <jpell@syslib.org>
Subject: Re: Variance retention

Celia, the relational schema isn't deleting history. It simply recognizes
that both figures share identical coordinate trajectories along the 1888
timber rail bed. When you query both records simultaneously, the SQL join
produces a 94% lexical overlap in gait descriptions.

---
From: Ansel Blythe <blythe@film35.org>
Subject: Greywake contact sheets - Roll 14

Just processed the 35mm Tri-X from the lower sluice gate. There is a dark
exposure artifact on frame 12 that matches the four-pin collar motif.
The negative shows no grain distortion where the face should be. Just
an unexposed oval. I am going back out before the freeze.`,
    integrity: 'intact',
    metadata: {
      format: 'Majordomo List Archive',
      host: 'listserv.state.edu',
      subscribers: '48'
    },
    isLocked: false,
    requiredTier: 0
  },
  {
    id: 'arch-2001-townmouth',
    era: '2001',
    title: 'Townmouth Board Thread #1042 — "Every town has a hollow man"',
    author: 'jonah_p, ditchlight, oldmile9, brackenradio, crusk',
    date: '2001-08-22',
    townId: 'ash-river',
    originalFormat: 'vBulletin 2.0 Web Forum Dump',
    textContent: `-------------------------------------------------------------------
TOWNMOUTH FOLKLORE FORUMS -> REGIONAL ROAD LORE -> THREAD #1042
Topic: The Walking Man on Route 9 (Merged duplicate entries)
-------------------------------------------------------------------

[Post 1] 2001-08-22 14:12 EST - jonah_p (Admin)
I spent the weekend cross-referencing our 140 regional legend entries against
the 1888 County Cadastre survey. Every town in this valley appears to have its
own local monster... but look at the coordinate overlay.

Greywake has the High-Coat (hands in water).
Ash River has the Mile 12 Traveler (throat/whistle).
Black Hollow has the Ash-Rake (breathing ribs).
Oakhaven has the Willow Walker (teeth).
Needle Point has the Sea-Cave Listener (ears).

Every town has a hollow man. You just haven't worked out which story is his.

[Post 2] 2001-08-22 14:38 EST - ditchlight
Jonah, you're looking at pareidolia. People move between valleys and bring
stories with them. When my grandfather moved from Greywake to Ash River in 1944,
he brought the four-pin collar story with him.

[Post 3] 2001-08-22 15:02 EST - crusk (Moderator)
Jonah, please lock this thread and revert the tags immediately.
Do not create composite taxa. We discussed this in 1999. Contradiction is not
an error in the database; it is a structural boundary.`,
    integrity: 'intact',
    metadata: {
      thread_id: '1042',
      board: 'Townmouth BBS',
      total_replies: '28'
    },
    isLocked: false,
    requiredTier: 1
  },
  {
    id: 'arch-2002-convergence',
    era: '2002',
    title: 'First Convergence Incident Report (October 2002)',
    author: 'Dr. Celia Rusk, Mireya Solis',
    date: '2002-10-19',
    townId: 'greywake',
    originalFormat: 'Typewritten Field Memorandum & Redacted Thread Dump',
    textContent: `MEMORANDUM FOR THE ARCHIVE COMMITTEE
Date: October 19, 2002
From: Dr. Celia Rusk
Subject: Emergency Purge of Index-One Composite Thread

Yesterday at 10:14 EST, junior moderator J. Pell uploaded a 41-legend composite
sketch to the public Townmouth board under the tag [INDEX-ONE: THE COMPOSITE].

At 10:48 EST, we received an eyewitness report from the Route 9 turnpike. The
witness described the figure with the exact height and collar pins from Jonah's
composite sketch.

At 11:22 EST, a second photograph was submitted from Black Hollow showing an
identical silhouette. The surveyor in Ash River called me at 11:45 to say:
'He stands straighter now.'

I executed an emergency database drop at 11:50 EST, purging the composite
thread and restoring the 41 separate regional entries.

HEAR THIS CLEARLY: The archive is not an observational record. The entity's
physical coherence is driven by agreement. When we standardize the legend,
we give it flesh. We must maintain contradiction at all costs.`,
    integrity: 'intact',
    metadata: {
      classification: 'FOUNDER CONFIDENTIAL',
      incident_id: 'CONV-2002-01',
      purged_entries: '41'
    },
    isLocked: false,
    requiredTier: 2
  },
  {
    id: 'arch-2004-blythe',
    era: '2004',
    title: 'Ansel Blythe Disappearance Dossier & 35mm Log (November 2004)',
    author: 'Tomas Grell, Mireya Solis',
    date: '2004-11-18',
    townId: 'greywake',
    originalFormat: '35mm Negative Contact Sheet Log & Sheriff Inquest',
    textContent: `FIELD DOSSIER: DISAPPEARANCE OF ANSEL BLYTHE (1967–2004)

On November 7, 2004, photographer Ansel Blythe entered the unindexed tidal basin
north of Greywake with three rolls of Kodak Tri-X 400 film and an iron surveyor's
plumb bob.

His truck was found parked at the end of the causeway on November 10. The camera
was recovered on the catwalk of Watergate No. 3, undamaged.

CONTACT SHEET ANALYSIS (Roll 3):
- Frame 01 (07:15): Diffuse shadow on wet floodwall. Coherence: 12%.
- Frame 12 (11:30): Figure standing in timber doorway. Four brass pins visible on collar. Coherence: 38%.
- Frame 24 (14:20): Four brass pins clearly reflecting sunlight. Left shoulder dropped 14.2°. Coherence: 68%.
- Frame 36 (17:45): Full silhouette on lower catwalk. Facial plane is a blurred vortex of light. Coherence: 94%.

Ansel's final field notebook entry reads:
'The town isn't on the county map because it isn't finished yet. It becomes
finished whenever we agree on where the road goes.'`,
    integrity: 'partially_corrupted',
    metadata: {
      camera: 'Nikon FM2 (recovered)',
      film: 'Kodak Tri-X 400 (Roll 3 of 3)',
      status: 'Open Inquest'
    },
    isLocked: false,
    requiredTier: 4
  },
  {
    id: 'arch-2007-lantern',
    era: '2007',
    title: 'Lantern Board Thread #88241 — "The Unwritten Rules"',
    author: 'Anonymous, archive_mireya, oldmile9',
    date: '2007-04-03',
    townId: 'ash-river',
    originalFormat: 'Lantern /f/ Imageboard Archive',
    textContent: `-------------------------------------------------------------------
LANTERN BOARD -> /f/ - FOLKLORE & ROADSIDE -> THREAD #88241
-------------------------------------------------------------------

Anonymous 04/03/07 (Tue) 22:18:04 No. 88241
Does anyone remember the unwritten rules from the old Townmouth site before
it got wiped in 2002? There were four rules every mod had to follow:

1. Never give the road man and the sluice man the same coat color.
2. If two towns have the same ghost, change the button count in one town.
3. If an eyewitness draws a face, delete the attachment immediately.
4. Keep the elbow rural. Do not give it joints.

Anonymous 04/03/07 (Tue) 22:31:12 No. 88249
>>88241
I thought those were just moderation jokes about avoiding copyright claims?

archive_mireya 04/03/07 (Tue) 22:45:00 No. 88260
They were not jokes. Celia Rusk wrote them in 2003 after the October incident.
Standardization is an anatomical assembly process. If you normalize the tags,
the creature gains physical articulation.`,
    integrity: 'intact',
    metadata: {
      board: 'Lantern Board /f/',
      thread_id: '88241',
      total_replies: '54'
    },
    isLocked: false,
    requiredTier: 3
  },
  {
    id: 'arch-2010-nineday',
    era: '2010',
    title: 'The Nine-Day Thread Log (June 2010)',
    author: 'mod_01, fieldruth, skepticaleamon',
    date: '2010-06-22',
    townId: 'black-hollow',
    originalFormat: 'Hearthline v1 Incident Ticket #2010-09',
    textContent: `INCIDENT REPORT: THE NINE-DAY THREAD
Duration: June 12 - June 21, 2010

A user registered as @onebadmap posted an interactive GIS map combining 112
folklore coordinates across eight counties. Over nine days, 340 contributors
collaborated to resolve conflicting dates and button counts.

By Day 7, the interactive map had established 97.4% anatomical agreement.
On Day 8, four separate eyewitnesses in Ash River, Black Hollow, and Greywake
reported seeing the identical 6'3" silhouette with a 14.2° left shoulder drop
standing along their respective roads at the exact same minute (21:14 EST).

Lead moderator Mireya Solis stepped in on Day 9, permanently purging the thread,
banning the GIS bot, and scattering the database across three non-communicating
mirrors.

The final post before deletion from @skepticaleamon reads:
'I was driving home past the viaduct. The figure was standing under the arch.
The shoulder was wrong. It looked exactly like the map.'`,
    integrity: 'intact',
    metadata: {
      incident_duration: '9 Days',
      affected_counties: '8',
      convergence_peak: '97.4%'
    },
    isLocked: false,
    requiredTier: 6
  },
  {
    id: 'arch-1899-thaddeus',
    era: 'founders',
    title: '1899 Thaddeus Moore Cadastre Letter',
    author: 'Thaddeus Moore (County Surveyor)',
    date: '1899-10-14',
    townId: 'ash-river',
    originalFormat: 'Hand-Penned Cadastre Ledger Entry',
    textContent: `October 14th, 1899.
To the Commissioners of the County Boundary Survey.

Gentlemen,
I must record a peculiar and deeply unsettling observation made during our
traversing of the 44.2 kilometer baseline between Greywake and the Black Hollow cut.

Whenever my transit team recorded conflicting boundary markers between parishes,
the rural folk reported only scattered, harmless ghosts--a tapping sluice gate in
the north, an echo in the coal drift to the south.

However, when our survey chained the baseline straight and reconciled the parish
maps into a unified county atlas, the local inhabitants began to see a man walking
the survey line. He wears the dark linen coat of a traveler. He has no breath.

Agreement gives him flesh. Disagreement scatters him across the fields.
I strongly advise that we leave the parish boundaries crooked and disputed.

Your obedient servant,
Thaddeus Moore, Surveyor.`,
    integrity: 'intact',
    metadata: {
      archive_box: 'Cadastre Survey Box 4',
      medium: 'Iron gall ink on rag parchment',
      catalog_id: 'MS-1899-TM-01'
    },
    isLocked: false,
    requiredTier: 2
  }
];

// Generate remaining complete archival items up to 40
const archiveEras = ['1997', '1999', '2001', '2002', '2003', '2004', '2007', '2010', '2014', '2017', '2019'] as const;

for (let i = 8; i <= 40; i++) {
  const era = archiveEras[i % archiveEras.length];
  mockArchiveItemsData.push({
    id: `arch-${era}-${i}`,
    era: era,
    title: `Historical Archival Record #${i + 100} (${era} Ledger)`,
    author: `Archivist ${['C. Rusk', 'J. Pell', 'M. Solis', 'A. Blythe', 'T. Grell', 'R. Kuroda'][i % 6]}`,
    date: `${era}-0${(i % 9) + 1}-15`,
    townId: 'greywake',
    originalFormat: 'Archival Document & Transcribed Field Memo',
    textContent: `ARCHIVAL MEMO #${i + 100} -- DATE: ${era}-0${(i % 9) + 1}-15
Topic: Regional Contradiction Maintenance & Oral History Concordance

Field survey notes indicate that rural storytellers in the northern basins
deliberately maintained conflicting descriptions of clothing fabrics, button
counts, and joint articulation. Early founders established that this oral
variance functioned as an unwritten cultural defense mechanism against entity
convergence.

All catalog entries must preserve local nomenclature and reject automated
SQL joins that would collapse regional variations into unified taxa.`,
    integrity: 'intact',
    metadata: {
      record_id: `REC-${era}-${i}`,
      archive_shelf: `Box ${i % 12 + 1}`,
      classification: 'Restricted Historical Ledger'
    },
    isLocked: false,
    requiredTier: (i % 6) as any
  });
}
