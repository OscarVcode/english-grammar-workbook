import { describe, expect, it } from 'vitest';
import { IRREGULAR_VERBS } from '../irregularVerbs';
import { ALL_VOCABULARY, VOCABULARY_BY_LEVEL } from '../vocabulary';
import { evaluateAnswer } from '../../engine/answerEvaluator';
import type { CEFRLevel, IrregularVerbPattern } from '../../types/workbook';

const TRADEMARK_PATTERN = /\b(cambridge|grammar in use|fce|cae|cpe)\b/i;

describe('Irregular Verbs & Level Vocabulary Integrity', () => {
  it('contains >= 140 unique irregular verbs spanning B1–C2 and patterns AAA/ABB/ABA/ABC', () => {
    expect(IRREGULAR_VERBS.length).toBeGreaterThanOrEqual(140);

    const seenIds = new Set<string>();
    const seenBases = new Set<string>();
    const levels = new Set<CEFRLevel>();
    const patterns = new Set<IrregularVerbPattern>();

    for (const v of IRREGULAR_VERBS) {
      expect(seenIds.has(v.id), `Duplicate verb id ${v.id}`).toBe(false);
      seenIds.add(v.id);
      expect(seenBases.has(v.base.toLowerCase()), `Duplicate base verb ${v.base}`).toBe(false);
      seenBases.add(v.base.toLowerCase());
      expect(v.meaningNote).not.toMatch(TRADEMARK_PATTERN);
      expect(v.example).not.toMatch(TRADEMARK_PATTERN);
      levels.add(v.level);
      patterns.add(v.pattern);
    }

    expect(levels).toEqual(new Set(['B1', 'B2', 'C1', 'C2']));
    expect(patterns).toEqual(new Set(['AAA', 'ABB', 'ABA', 'ABC']));
  });

  it('contains 240 vocabulary entries (60 per level B1–C2) with valid blanks and passing quiz answers', () => {
    expect(VOCABULARY_BY_LEVEL.B1).toHaveLength(60);
    expect(VOCABULARY_BY_LEVEL.B2).toHaveLength(60);
    expect(VOCABULARY_BY_LEVEL.C1).toHaveLength(60);
    expect(VOCABULARY_BY_LEVEL.C2).toHaveLength(60);
    expect(ALL_VOCABULARY).toHaveLength(240);

    const seenIds = new Set<string>();
    for (const entry of ALL_VOCABULARY) {
      expect(seenIds.has(entry.id), `Duplicate vocab id ${entry.id}`).toBe(false);
      seenIds.add(entry.id);
      expect(entry.definition).not.toMatch(TRADEMARK_PATTERN);
      expect(entry.example).not.toMatch(TRADEMARK_PATTERN);
      expect(entry.quizPrompt, `Missing {{blank}} on ${entry.id}`).toContain('{{blank}}');
      expect(entry.acceptedQuizAnswers.length).toBeGreaterThan(0);

      const res = evaluateAnswer(
        {
          id: entry.id,
          prompt: entry.quizPrompt,
          acceptedAnswers: entry.acceptedQuizAnswers,
          explanation: entry.definition,
        },
        entry.acceptedQuizAnswers[0],
        'gap_fill'
      );
      expect(res.isCorrect, `Quiz answer failed on ${entry.id}: ${res.feedbackMessage}`).toBe(true);
    }
  });
});
