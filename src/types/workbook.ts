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
  /** Block Exams: links an exam item back to a specific syllabus unit for diagnostics */
  sourceUnitId?: string;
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
  collapsedSections?: string[];
}

export type IrregularVerbPattern = 'AAA' | 'ABB' | 'ABA' | 'ABC';

export interface IrregularVerbEntry {
  id: string;
  base: string;
  pastSimple: string;
  pastParticiple: string;
  acceptedPastSimple?: string[];
  acceptedPastParticiple?: string[];
  level: CEFRLevel;
  pattern: IrregularVerbPattern;
  meaningNote: string;
  example: string;
  pitfall?: string;
}

export type VocabularyCategory =
  | 'topic_lexis'
  | 'phrasal_verb'
  | 'collocation_idiom'
  | 'word_family';

export interface VocabularyEntry {
  id: string;
  headword: string;
  partOfSpeech: string;
  level: CEFRLevel;
  topic: string;
  category: VocabularyCategory;
  definition: string;
  collocations?: string[];
  wordFamily?: string[];
  example: string;
  registerNote?: string;
  quizPrompt: string;
  acceptedQuizAnswers: string[];
}

export interface LexicalMasteryState {
  masteredVerbIds: string[];
  masteredVocabIds: string[];
  reviewVocabIds: string[];
  updatedAt: string;
}

export interface BlockExam {
  id: string;
  kind: 'block';
  level: CEFRLevel;
  category: string;
  title: string;
  subtitle: string;
  recommendedMinutes: number;
  passThresholdPercent: number;
  coveredUnitIds: string[];
  groups: ExerciseGroup[];
}

export interface ReadingTaskGroup {
  id: string;
  title: string;
  instructions: string;
  type: 'multiple_choice' | 'gap_fill';
  optionBank?: string[];
  items: ExerciseItem[];
}

export interface ReadingPassage {
  id: string;
  title: string;
  genre: string;
  paragraphs: string[];
  tasks: ReadingTaskGroup[];
}

export interface WritingCheckpoint {
  id: string;
  label: string;
  keywords: string[];
}

export interface MediationTaskSpec {
  id: string;
  title: string;
  scenario: string;
  sourceTitle: string;
  sourceType: 'infographic' | 'notice_board' | 'comparative_notes' | 'dual_excerpts';
  sourceItems: { heading: string; bullets: string[] }[];
  instructions: string[];
  targetRegister: 'informal' | 'semi-formal' | 'formal';
  minWords: number;
  maxWords: number;
  checkpoints: WritingCheckpoint[];
  expectedStructures: string[];
  modelAnswer: string;
  modelNotes: string[];
}

export interface WritingTaskSpec {
  id: string;
  taskNumber: 1 | 2;
  taskType: 'coproduction' | 'production';
  genre: 'email' | 'formal_letter' | 'article' | 'review' | 'report' | 'proposal' | 'essay';
  title: string;
  scenario: string;
  stimulusText?: string;
  bulletPrompts: string[];
  targetRegister: 'informal' | 'neutral' | 'semi-formal' | 'formal';
  minWords: number;
  maxWords: number;
  checkpoints: WritingCheckpoint[];
  expectedStructures: string[];
  modelAnswer: string;
  modelNotes: string[];
}

export interface RubricBandScores {
  taskFulfillment: number;
  registerAndTone: number;
  cohesionAndOrganization: number;
  rangeAndAccuracy: number;
}

export interface WritingAutoEvaluation {
  wordCount: number;
  wordCountStatus: 'under' | 'optimal' | 'over';
  paragraphCount: number;
  hasExpectedFormatting: boolean;
  coveredCheckpointIds: string[];
  missedCheckpointIds: string[];
  detectedConnectors: string[];
  detectedLevelStructures: string[];
  lexicalDiversityRatio: number;
  autoScoreOutOf20: number;
  suggestedRubric: RubricBandScores;
  feedbackBullets: string[];
}

export interface LevelMockExam {
  id: string;
  kind: 'level';
  level: CEFRLevel;
  title: string;
  subtitle: string;
  recommendedMinutes: number;
  passThresholdPercent: number;
  readingPassages: ReadingPassage[];
  useOfEnglishGroups: ExerciseGroup[];
  mediationTask: MediationTaskSpec;
  writingTasks: [WritingTaskSpec, WritingTaskSpec];
}

export type WorkbookExam = BlockExam | LevelMockExam;

export interface ExamAttemptState {
  examId: string;
  kind: 'block' | 'level';
  level: CEFRLevel;
  objectiveDrafts: Record<string, string>;
  objectiveEvaluations: Record<string, EvaluationResult>;
  writtenDrafts: Record<string, string>;
  writtenAutoEvals: Record<string, WritingAutoEvaluation>;
  writtenRubrics: Record<string, RubricBandScores>;
  submitted: boolean;
  overallPercent: number;
  bestPercent: number;
  passed: boolean;
  completedAt?: string;
  updatedAt: string;
}

export interface WorkbookBackupData {
  schemaVersion: number;
  exportedAt: string;
  progress: UnitProgressState[];
  mistakes: MistakeEntry[];
  packs: WorkbookPack[];
  settings: AppSettings;
  exams?: ExamAttemptState[];
  lexical?: LexicalMasteryState;
}
