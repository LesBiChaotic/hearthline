export type PuzzleDifficulty = 'Introductory' | 'Standard' | 'Advanced' | 'Critical';

export interface BasePuzzleMeta {
  id: string;
  stageNumber: number;
  stageTitle: string;
  puzzleNumber: number;
  title: string;
  storyQuestion: string;
  storyExplanation: string;
  difficulty: PuzzleDifficulty;
  rewardFlag: string;
  hints: [string, string, string, string]; // 1: Category, 2: Page/Location, 3: Method, 4: Near-Answer
  accessibleAlternative: string;
}

export interface ResearchQuestion {
  id: string;
  question: string;
  answerSummary: string;
  unlockedAtStage: number;
  isAnswered: boolean;
  linkedEvidenceIds: string[];
}
