export type CEFRLevel = 'B1' | 'B2' | 'C1' | 'C2';

export type ExerciseType =
  | 'gap_fill'
  | 'key_word_transformation'
  | 'word_formation'
  | 'error_correction'
  | 'multiple_choice';

export interface StudyExample {
  english: string;
  note?: string;
  wrong?: string;
}

export interface StudySection {
  id: string; // e.g. 'A', 'B', 'C', 'D'
  title: string;
  explanation: string[];
  examples: StudyExample[];
  comparisonTable?: {
    headers: [string, string];
    rows: [string, string][];
  };
  pitfallNote?: string;
}

export interface ExerciseItem {
  id: string;
  /**
   * - gap_fill / word_formation / multiple_choice: uses '{{blank}}' where inline input/blank renders.
   * - key_word_transformation: the original sentence to be transformed.
   * - error_correction: the sentence to inspect for grammatical accuracy.
   */
  prompt: string;
  /** Optional bracketed prompt for guided gap-fills, e.g. '(not / see)' */
  hintWord?: string;
  /** Key Word Transformation: fixed text before the blank */
  contextLeadIn?: string;
  /** Key Word Transformation: fixed text after the blank */
  contextEnding?: string;
  /** Key Word Transformation: uppercase unchangeable key word */
  keyWord?: string;
  /** Word Formation: uppercase root stem shown in margin */
  rootWord?: string;
  /** Key Word Transformation: minimum Cambridge word count */
  minWords?: number;
  /** Key Word Transformation: maximum Cambridge word count */
  maxWords?: number;
  /** Multiple choice options */
  options?: string[];
  /** Error correction: true when the sentence is already correct ('OK') */
  isSentenceCorrect?: boolean;
  /** Supports brace expansion '{a|b}', optional '(text)', and top-level ' / ' alternatives */
  acceptedAnswers: string[];
  /** Optional 2-mark partial scoring [prefixPatterns, suffixPatterns] for Key Word Transformations */
  partialMatchClauses?: [string[], string[]];
  caseSensitive?: boolean;
  explanation: string;
  studySectionRef?: string;
}

export interface ExerciseGroup {
  id: string; // e.g. '13.1', '13.2'
  type: ExerciseType;
  title: string;
  instructions: string;
  items: ExerciseItem[];
}

export interface WorkbookUnit {
  id: string; // e.g. 'b1-u01'
  unitNumber: number;
  level: CEFRLevel;
  category: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  studySections: StudySection[];
  exerciseGroups: ExerciseGroup[];
  packId?: string;
}

export interface WorkbookPack {
  packId: string;
  title: string;
  description: string;
  version: string;
  author?: string;
  units: WorkbookUnit[];
}

export interface EvaluationResult {
  isCorrect: boolean;
  score: number;
  maxScore: number;
  status: 'correct' | 'partial' | 'incorrect' | 'empty';
  feedbackMessage?: string;
  canonicalDisplay: string;
  wordCount?: number;
}

export interface UnitProgressState {
  unitId: string;
  drafts: Record<string, string>;
  evaluations: Record<string, EvaluationResult>;
  bestScore: number;
  maxScore: number;
  completedAt?: string;
  updatedAt: string;
}

export interface MistakeEntry {
  itemKey: string; // `${unitId}::${itemId}`
  unitId: string;
  groupId: string;
  itemId: string;
  level: CEFRLevel;
  wrongAnswer: string;
  errorCount: number;
  consecutiveCorrectStreak: number;
  mastered: boolean;
  lastMissedAt: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  examMode: boolean;
  lastActiveUnitId?: string;
}

export interface WorkbookBackupData {
  schemaVersion: number;
  exportedAt: string;
  progress: UnitProgressState[];
  mistakes: MistakeEntry[];
  packs: WorkbookPack[];
  settings: AppSettings;
}
