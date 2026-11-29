import { B1_BLOCK_EXAMS } from './blockExams_b1';
import { B2_BLOCK_EXAMS } from './blockExams_b2';
import { C1_BLOCK_EXAMS } from './blockExams_c1';
import { C2_BLOCK_EXAMS } from './blockExams_c2';
import { B1_LEVEL_EXAM } from './levelExam_b1';
import { B2_LEVEL_EXAM } from './levelExam_b2';
import { C1_LEVEL_EXAM } from './levelExam_c1';
import { C2_LEVEL_EXAM } from './levelExam_c2';
import type { BlockExam, CEFRLevel, LevelMockExam, WorkbookExam } from '../../types/workbook';

export const BLOCK_EXAMS: BlockExam[] = [
  ...B1_BLOCK_EXAMS,
  ...B2_BLOCK_EXAMS,
  ...C1_BLOCK_EXAMS,
  ...C2_BLOCK_EXAMS,
];

export const LEVEL_EXAMS: LevelMockExam[] = [
  B1_LEVEL_EXAM,
  B2_LEVEL_EXAM,
  C1_LEVEL_EXAM,
  C2_LEVEL_EXAM,
];

export const ALL_EXAMS: WorkbookExam[] = [...BLOCK_EXAMS, ...LEVEL_EXAMS];

export function getBlockExamForSection(level: CEFRLevel, category: string): BlockExam | undefined {
  return BLOCK_EXAMS.find((ex) => ex.level === level && ex.category === category);
}

export function getLevelExam(level: CEFRLevel): LevelMockExam {
  const found = LEVEL_EXAMS.find((ex) => ex.level === level);
  if (!found) {
    throw new Error(`Missing level mock exam for ${level}`);
  }
  return found;
}

export function findExamById(examId: string): WorkbookExam | undefined {
  return ALL_EXAMS.find((ex) => ex.id === examId);
}
