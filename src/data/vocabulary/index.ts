import { B1_VOCABULARY } from './b1';
import { B2_VOCABULARY } from './b2';
import { C1_VOCABULARY } from './c1';
import { C2_VOCABULARY } from './c2';
import type { CEFRLevel, VocabularyEntry } from '../../types/workbook';

export const VOCABULARY_BY_LEVEL: Record<CEFRLevel, VocabularyEntry[]> = {
  B1: B1_VOCABULARY,
  B2: B2_VOCABULARY,
  C1: C1_VOCABULARY,
  C2: C2_VOCABULARY,
};

export const ALL_VOCABULARY: VocabularyEntry[] = [
  ...B1_VOCABULARY,
  ...B2_VOCABULARY,
  ...C1_VOCABULARY,
  ...C2_VOCABULARY,
];

export const VOCABULARY_TOPICS_BY_LEVEL: Record<CEFRLevel, string[]> = {
  B1: Array.from(new Set(B1_VOCABULARY.map((v) => v.topic))),
  B2: Array.from(new Set(B2_VOCABULARY.map((v) => v.topic))),
  C1: Array.from(new Set(C1_VOCABULARY.map((v) => v.topic))),
  C2: Array.from(new Set(C2_VOCABULARY.map((v) => v.topic))),
};
