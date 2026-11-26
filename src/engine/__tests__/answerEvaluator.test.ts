import { describe, expect, it } from 'vitest';
import {
  countCambridgeWords,
  evaluateAnswer,
  expandPattern,
  normalizeAnswer,
} from '../answerEvaluator';
import type { ExerciseItem } from '../../types/workbook';

describe('normalizeAnswer & expandPattern', () => {
  it('normalizes curly apostrophes, spacing, and trailing periods', () => {
    expect(normalizeAnswer('  Hadn’t   been for. ')).toBe("hadn't been for");
  });

  it('expands braces, optionals, and slash alternatives', () => {
    const out = expandPattern("{hadn't|had not} been (clearly) stated / was unstated");
    expect(out).toContain("hadn't been clearly stated");
    expect(out).toContain("hadn't been stated");
    expect(out).toContain('had not been clearly stated');
    expect(out).toContain('had not been stated');
    expect(out).toContain('was unstated');
  });
});

describe('countCambridgeWords', () => {
  it("counts can't and cannot as 1 word, and other contractions as 2 words", () => {
    expect(countCambridgeWords("can't help")).toBe(2);
    expect(countCambridgeWords('cannot help')).toBe(2);
    expect(countCambridgeWords("hadn't been for")).toBe(4);
    expect(countCambridgeWords("I've never seen")).toBe(4);
    expect(countCambridgeWords('well-known fact')).toBe(2);
  });
});

describe('evaluateAnswer', () => {
  const kwtItem: ExerciseItem = {
    id: 'kwt-1',
    prompt: 'If you had not intervened, the deal would have collapsed.',
    contextLeadIn: '',
    contextEnding: ', the deal would have collapsed.',
    keyWord: 'BEEN',
    minWords: 3,
    maxWords: 7,
    acceptedAnswers: ['Had it not been for your intervention', 'Had it not been for you'],
    partialMatchClauses: [['Had it not been for'], ['for your intervention']],
    explanation: 'Inverted third conditional without "if".',
  };

  it('awards 2/2 when key word is intact, word count valid, and answer matches', () => {
    const res = evaluateAnswer(kwtItem, 'Had it not been for your intervention', 'key_word_transformation');
    expect(res.isCorrect).toBe(true);
    expect(res.score).toBe(2);
    expect(res.maxScore).toBe(2);
    expect(res.status).toBe('correct');
  });

  it('rejects if key word is missing or altered', () => {
    const res = evaluateAnswer(kwtItem, 'If it were not for you', 'key_word_transformation');
    expect(res.isCorrect).toBe(false);
    expect(res.score).toBe(0);
    expect(res.feedbackMessage).toContain('BEEN');
  });

  it('rejects when Cambridge word count exceeds maxWords', () => {
    const res = evaluateAnswer(
      kwtItem,
      "Hadn't it actually been for your very helpful intervention",
      'key_word_transformation'
    );
    expect(res.isCorrect).toBe(false);
    expect(res.score).toBe(0);
    expect(res.feedbackMessage).toContain('word limit');
  });

  it('awards 1/2 partial credit when one target clause matches', () => {
    const res = evaluateAnswer(kwtItem, 'Had it not been for that', 'key_word_transformation');
    expect(res.isCorrect).toBe(false);
    expect(res.score).toBe(1);
    expect(res.status).toBe('partial');
  });

  it('evaluates error correction OK and corrected spans properly', () => {
    const okItem: ExerciseItem = {
      id: 'ec-ok',
      prompt: 'Scarcely had she arrived when the lights went out.',
      isSentenceCorrect: true,
      acceptedAnswers: ['OK'],
      explanation: 'Scarcely...when is correct.',
    };
    expect(evaluateAnswer(okItem, 'ok', 'error_correction').isCorrect).toBe(true);
    expect(evaluateAnswer(okItem, 'Hardly', 'error_correction').isCorrect).toBe(false);

    const errItem: ExerciseItem = {
      id: 'ec-err',
      prompt: 'No sooner had we left than it started raining.',
      isSentenceCorrect: false,
      acceptedAnswers: ['No sooner had we left than', 'left than'],
      explanation: 'Test match.',
    };
    expect(evaluateAnswer(errItem, 'left than', 'error_correction').isCorrect).toBe(true);
  });
});
