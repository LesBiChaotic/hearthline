import { Legend, StoryTier, StoryAccessMode } from '../types';
import { mockLegends } from '../mockData/legends';

export interface SynthesisResult {
  consistencyScore: number;
  coherenceScore: number;
  sharedTags: string[];
  contradictions: string[];
  contradictionCount: number;
  anatomicAlignmentPercentage: number;
  unlockedStoryAnomalies: string[];
  synthesisTier: StoryTier;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical Convergence';
  summary: string;
}

export const calculateLegendSynthesis = (selectedLegendIds: string[]): SynthesisResult => {
  if (selectedLegendIds.length < 2) {
    return {
      consistencyScore: 0,
      coherenceScore: 0,
      sharedTags: [],
      contradictions: [],
      contradictionCount: 0,
      anatomicAlignmentPercentage: 0,
      unlockedStoryAnomalies: [],
      synthesisTier: 0,
      riskLevel: 'Low',
      summary: 'Select at least 2 oral folklore legends to compute cross-parish concordance.'
    };
  }

  const selectedLegends = mockLegends.filter(l => selectedLegendIds.includes(l.id));

  // Calculate tag intersection
  const tagCounts: Record<string, number> = {};
  selectedLegends.forEach(leg => {
    leg.tags.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });

  const sharedTags = Object.keys(tagCounts).filter(tag => tagCounts[tag] >= 2);

  // Collect contradictions
  const contradictions: string[] = [];
  selectedLegends.forEach(leg => {
    contradictions.push(...leg.contradictionNotes);
  });

  // Calculate deterministic consistency score
  const baseConsistency = Math.min(98, 40 + (sharedTags.length * 12) - (contradictions.length * 4));
  const consistencyScore = Math.max(15, baseConsistency);

  // Anatomical coherence
  const hasCollar = sharedTags.includes('clothing') || sharedTags.includes('collar') || selectedLegendIds.includes('legend-man-folded-collar');
  const hasSurveyor = sharedTags.includes('surveyor') || selectedLegendIds.includes('legend-pale-surveyor');
  const hasHollow = selectedLegendIds.includes('legend-hollow-man-road');

  let anatomicAlignmentPercentage = 30;
  if (hasCollar) anatomicAlignmentPercentage += 25;
  if (hasSurveyor) anatomicAlignmentPercentage += 20;
  if (hasHollow) anatomicAlignmentPercentage += 24;

  const unlockedStoryAnomalies: string[] = [];
  if (consistencyScore >= 75) {
    unlockedStoryAnomalies.push('CONVERGENCE_VECTOR_DETECTED: Inter-town narrative agreement has reached physical manifestation threshold.');
  }
  if (anatomicAlignmentPercentage >= 85) {
    unlockedStoryAnomalies.push('CRANIAL_COHERENCE_ALERT: Uncontested facial descriptors are merging.');
  }

  let synthesisTier: StoryTier = 0;
  let riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical Convergence' = 'Low';

  if (consistencyScore >= 85) {
    synthesisTier = 6;
    riskLevel = 'Critical Convergence';
  } else if (consistencyScore >= 75) {
    synthesisTier = 3;
    riskLevel = 'High';
  } else if (consistencyScore >= 50) {
    synthesisTier = 2;
    riskLevel = 'Moderate';
  }

  const summary = `Synthesizing ${selectedLegends.length} folklore corpora across ${sharedTags.length} shared descriptors. Contradiction retention index: ${contradictions.length} discrepancies. Agreement level establishes a ${consistencyScore}% physical concordance rating.`;

  return {
    consistencyScore,
    coherenceScore: consistencyScore,
    sharedTags,
    contradictions,
    contradictionCount: contradictions.length,
    anatomicAlignmentPercentage,
    unlockedStoryAnomalies,
    synthesisTier,
    riskLevel,
    summary
  };
};

export const getEffectiveStoryTier = (flags: string[], accessMode: StoryAccessMode): StoryTier => {
  if (accessMode === 'full-access') {
    return 8; // Unlock all routes/content for viewing without marking puzzles solved
  }

  if (accessMode === 'lore-preview') {
    return 4; // Mid-story preview
  }

  // Calculate from solved flags
  if (flags.includes('FLAG_CONVERGENCE_PREVENTED') || flags.includes('FLAG_ENDING_ENDING_A_FRAGMENT') || flags.includes('FLAG_ENDING_ENDING_B_FACE')) return 8;
  if (flags.includes('FLAG_CONTRADICTION_MAINTAINED') || flags.includes('FLAG_FACE_SYNTHESIZED')) return 7;
  if (flags.includes('FLAG_NINEDAY_RECONSTRUCTED') || flags.includes('FLAG_PHYSICAL_CONSISTENCY')) return 6;
  if (flags.includes('FLAG_SYNTHESIS_ACTIVE')) return 5;
  if (flags.includes('FLAG_CORRIDOR_ALIGNED')) return 4;
  if (flags.includes('FLAG_BODY_PROBLEM_SOLVED')) return 2;
  if (flags.includes('FLAG_CIPHER_SOLVED')) return 2;

  return 0;
};
