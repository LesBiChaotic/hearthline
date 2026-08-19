export type StoryTier = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type StoryEnding = 'NONE' | 'ENDING_A_FRAGMENT' | 'ENDING_B_FACE' | 'ENDING_C_UNRESOLVED' | 'ENDING_D_FALSE_CONTRADICTION';

export type StoryAccessMode = 'spoiler-free' | 'lore-preview' | 'full-access';

export type ThemeMode = 'light' | 'dark' | 'device';

export type FontMode = 'hearthline' | 'device';

export type AnatomicalZone =
  | 'left_hand_tactile'
  | 'ribs_breathing'
  | 'throat_vocal'
  | 'teeth_feeding'
  | 'auditory_caves'
  | 'spine_road'
  | 'circulatory_reservoir'
  | 'right_arm_mill'
  | 'cranial_boundary'
  | 'eyes_urban'
  | 'face_unindexed_greywake';

export interface VisitorAvatar {
  iconStyle: 'geometric' | 'folk-seal' | 'sketch' | 'field-mark' | 'monogram' | 'naturalist';
  faceOrSymbol: string; // 'lantern' | 'moth' | 'river stone' | 'field recorder' | 'old key' | 'fox' | 'map pin' | 'notebook' | 'radio tower' | etc.
  colors: {
    primary: string;
    secondary: string;
    background: string;
  };
  frame: 'circle' | 'square' | 'octagon' | 'shield' | 'double-ring' | 'lens' | 'stamp';
  background: 'solid' | 'radial' | 'mesh' | 'field-lines' | 'cadastre-grid';
  badge: string;
  expression: 'observant' | 'scholarly' | 'neutral' | 'curious' | 'wary' | 'thoughtful';
}

export interface VisitorPreferences {
  rememberMe: boolean;
  uiSound: boolean;
  ambientSound: boolean;
  volume: number;
  soundTheme: 'neutral' | 'field-recorder' | 'archive-tape' | 'subtle-low';
  theme: ThemeMode;
  font: FontMode;
  highContrast: boolean;
  reducedMotion: boolean;
  storyAccess: StoryAccessMode;
}

export interface AccountHistoryItem {
  id: string;
  date: string;
  type: 'joined' | 'saved_legend' | 'comment' | 'followed_town' | 'pattern_compare' | 'archive_unlock';
  title: string;
  description: string;
}

export interface MilestoneItem {
  id: string;
  title: string;
  description: string;
  unlockedAt: string | null;
  rewardType: 'avatar_frame' | 'map_accent' | 'field_note_cover' | 'legacy_icon';
  rewardValue: string;
}

export interface FollowedItem {
  type: 'town' | 'legend' | 'contributor' | 'thread';
  id: string;
  title: string;
  followedAt: string;
}

export interface ContinueReadingState {
  lastLegendId?: string;
  lastLegendTitle?: string;
  lastArchiveId?: string;
  lastArchiveTitle?: string;
  lastDraftFieldNote?: {
    title: string;
    body: string;
    townId?: string;
    legendId?: string;
  };
  lastPuzzleId?: string;
  lastPuzzleTitle?: string;
  lastThreadDraft?: {
    threadId: string;
    content: string;
  };
  lastPatternComparison?: {
    timestamp: string;
    selectedZones: string[];
  };
}

export interface VisitorArchiveEcho {
  echoId: string;
  visitorAccountId: string;
  apparentDate: string;
  sourceEra: string;
  handleSnapshot: string;
  avatarApproximation: string;
  associatedLegendIds: string[];
  associatedRelationshipOrPatternId?: string;
  confidence: number;
  storyTier: number;
}

export interface VisitorAccount {
  id: string;
  displayName: string;
  handle: string;
  ageConfirmed: boolean;
  pronouns?: string;
  region?: string;
  interests: string[];
  folkloreCategories: string[];
  researchStyle: string;
  avatar: VisitorAvatar;
  createdAt: string;
  lastActive: string;
  preferences: VisitorPreferences;
  storyFlags: string[];
  followedItems?: FollowedItem[];
  accountHistory?: AccountHistoryItem[];
  milestones?: MilestoneItem[];
  continueReading?: ContinueReadingState;
}

export interface Town {
  id: string;
  name: string;
  region: string;
  coordinates: { x: number; y: number };
  populationText: string;
  summary: string;
  history: string;
  anatomicalCorrespondence: AnatomicalZone;
  anatomicalRoleDescription: string;
  localLegends: string[];
  creatures: string[];
  rituals: string[];
  sightings: string[];
  media: string[];
  contributors: string[];
  relatedTowns: string[];
  contradictions: string[];
  storyTier: number;
}

export interface SourceCitation {
  id: string;
  citation: string;
  year: string;
  archivalSource: string;
  reliability: 'High' | 'Moderate' | 'Folkloric' | 'Fragmentary';
}

export interface LegendVariant {
  id: string;
  region: string;
  recordedYear: string;
  informant: string;
  keyDifferences: string;
  text: string;
}

export interface Legend {
  id: string;
  title: string;
  localNames: string[];
  townIds: string[];
  firstRecorded: string;
  summary: string;
  fullText: string;
  rules: string[];
  operationalInstructionNote?: string;
  variants: LegendVariant[];
  sources: SourceCitation[];
  sightings: string[];
  media: string[];
  tags: string[];
  contradictionNotes: string[];
  relatedEntries: string[];
  patternFlags: string[];
  anatomicalPart?: AnatomicalZone;
  storyTier?: number;
}

export interface CreatureEntry {
  id: string;
  name: string;
  aliases: string[];
  region: string;
  reportedSize: string;
  reportedMovement: string;
  reportedFeatures: string[];
  behavior: string;
  avoidanceRules: string[];
  witnessVariation: string[];
  relatedLegends: string[];
  media: string[];
  sightings?: string[];
  confidence?: number;
  disputed?: boolean;
  compositeDesignation?: 'INDEX-ONE' | 'THE_COMPOSITE' | 'THE_COUNTRY_BODY' | 'THE_HOLLOW_MAN';
  skepticalAnalysis?: string;
  firstRecordedDate?: string;
  habitat?: string;
  status?: string;
  anatomicalCorrespondence?: AnatomicalZone;
  storyTier?: number;
}

export interface Sighting {
  id: string;
  title: string;
  creatureOrLegendId: string;
  townId: string;
  date: string;
  witnessName: string;
  witnessRole: string;
  description: string;
  coordinates: { x: number; y: number };
  status: 'verified' | 'disputed' | 'unconfirmed' | 'archived';
  tags: string[];
  credibility: number;
  mediaIds: string[];
  matchesComposite?: boolean;
}

export interface MediaArtifact {
  id: string;
  title: string;
  type: 'photo' | 'scan' | 'sketch' | 'map' | 'audio_transcript' | 'field_video_transcript' | 'contact_sheet' | 'document';
  townId?: string;
  legendId?: string;
  date: string;
  description: string;
  transcript?: string;
  imageUrl?: string;
  metadata: Record<string, string>;
  tags: string[];
}

export interface FieldNote {
  id: string;
  title: string;
  body: string;
  linkedTownId?: string;
  linkedLegendId?: string;
  tags: string[];
  date: string;
  isPrivate: boolean;
  evidenceLinks: string[];
  authorHandle: string;
}

export interface CommunityPost {
  id: string;
  threadId: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  authorRole: string;
  createdAt: string;
  content: string;
  reactions: Record<string, number>;
  userReactions?: string[];
  isDeleted?: boolean;
  moderatorNote?: string;
  replies?: CommunityPost[];
}

export interface CommunityThread {
  id: string;
  roomId: string;
  title: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  authorRole: string;
  createdAt: string;
  pin: boolean;
  tags: string[];
  postCount: number;
  excerpt: string;
  posts: CommunityPost[];
}

export interface Contributor {
  id: string;
  name: string;
  handle: string;
  role: string;
  location: string;
  bio: string;
  avatarUrl: string;
  postsCount: number;
  joinedDate: string;
  badges: string[];
  isFounder?: boolean;
  isStaff?: boolean;
  isInactiveOrDisappeared?: boolean;
}

export interface ArchiveItem {
  id: string;
  era: '1997' | '1999' | '2001' | '2002' | '2003' | '2004' | '2007' | '2010' | '2014' | '2017' | '2019' | 'greywake' | 'founders' | 'moderation';
  title: string;
  author: string;
  date: string;
  townId?: string;
  originalFormat: string;
  textContent: string;
  scanUrl?: string;
  integrity: 'intact' | 'partially_corrupted' | 'recovered_fragment';
  metadata: Record<string, string>;
  isLocked?: boolean;
  requiredTier?: number;
}

export interface PatternCluster {
  id: string;
  name: string;
  category: 'linguistic' | 'spatial' | 'anatomical' | 'temporal' | 'ritual';
  confidenceScore: number;
  involvedLegends: string[];
  involvedTowns: string[];
  sharedPhrases: string[];
  contradictionCount: number;
  unlockedAtTier: number;
  description: string;
}

export interface AnatomyNode {
  id: string;
  label: string;
  anatomicalPart: AnatomicalZone;
  consensusPercentage: number;
  activeDescriptors: string[];
  conflictingDescriptors: string[];
  connectedLegends: string[];
  coherenceStage: number;
}

export interface Puzzle {
  id: string;
  title: string;
  type: 'cipher' | 'map_align' | 'thread_recon' | 'tag_matrix' | 'body_align';
  route: string;
  prerequisites: string[];
  solution: string;
  normalizer: string;
  hints: [string, string, string, string];
  accessibleAlternative: string;
  rewardFlags: string[];
  storyTier: number;
  description: string;
  prompt: string;
  initialData?: any;
}

export interface EvidenceItem {
  id: string;
  title: string;
  category: 'People' | 'Towns' | 'Legends' | 'Anatomy' | 'Images' | 'Language' | 'Moderation' | 'Founders' | 'Synthesis' | 'Unresolved';
  sourceRoute: string;
  notes: string;
  dateAdded: string;
  connectedNodes: string[];
}

export interface SavedCollection {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  itemIds: {
    type: 'town' | 'legend' | 'creature' | 'sighting' | 'media' | 'thread' | 'archive';
    id: string;
    title: string;
  }[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  link: string;
  read: boolean;
  category: 'reply' | 'sighting' | 'mod' | 'unlock' | 'story';
}
