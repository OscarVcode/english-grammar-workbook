import { describe, expect, it } from 'vitest';
import { mergeWorkbookStates } from '../cloudSync';
import type { WorkbookBackupData } from '../../types/workbook';

describe('mergeWorkbookStates', () => {
  it('keeps newer unit progress while preserving the highest bestScore', () => {
    const local: WorkbookBackupData = {
      schemaVersion: 2,
      exportedAt: '2026-11-26T10:00:00Z',
      progress: [
        {
          unitId: 'c1-u01',
          drafts: { 'c1-u01-1': 'did the ministers realise' },
          evaluations: {},
          bestScore: 14,
          maxScore: 20,
          updatedAt: '2026-11-26T10:00:00Z',
        },
      ],
      mistakes: [
        {
          itemKey: 'c1-u01::c1-u01-2',
          unitId: 'c1-u01',
          groupId: '13.1',
          itemId: 'c1-u01-2',
          level: 'C1',
          wrongAnswer: 'wrong',
          errorCount: 1,
          consecutiveCorrectStreak: 2,
          mastered: true,
          lastMissedAt: '2026-11-25T09:00:00Z',
        },
      ],
      packs: [],
      settings: { theme: 'light', examMode: false },
      exams: [
        {
          examId: 'block-b1-present-past',
          kind: 'block',
          level: 'B1',
          objectiveDrafts: { 'blk-b1-1': 'went' },
          objectiveEvaluations: {},
          writtenDrafts: {},
          writtenAutoEvals: {},
          writtenRubrics: {},
          submitted: true,
          overallPercent: 84,
          bestPercent: 84,
          passed: true,
          updatedAt: '2026-11-26T10:00:00Z',
        },
      ],
      lexical: {
        masteredVerbIds: ['iv-arise'],
        masteredVocabIds: ['voc-b1-01'],
        reviewVocabIds: ['voc-b1-02'],
        updatedAt: '2026-11-26T10:00:00Z',
      },
    };

    const remote: Partial<WorkbookBackupData> = {
      progress: [
        {
          unitId: 'c1-u01',
          drafts: { 'c1-u01-1': 'did the ministers realise', 'c1-u01-2': 'had the gallery opened' },
          evaluations: {},
          bestScore: 10,
          maxScore: 20,
          updatedAt: '2026-11-26T12:00:00Z',
        },
        {
          unitId: 'b2-u01',
          drafts: { 'b2-u01-1': 'had known' },
          evaluations: {},
          bestScore: 8,
          maxScore: 20,
          updatedAt: '2026-11-26T11:00:00Z',
        },
      ],
      mistakes: [],
      packs: [
        {
          packId: 'custom-1',
          title: 'Extra Pack',
          description: 'Desc',
          version: '1.0.0',
          units: [],
        },
      ],
      exams: [
        {
          examId: 'block-b1-present-past',
          kind: 'block',
          level: 'B1',
          objectiveDrafts: { 'blk-b1-1': 'have gone' },
          objectiveEvaluations: {},
          writtenDrafts: {},
          writtenAutoEvals: {},
          writtenRubrics: {},
          submitted: false,
          overallPercent: 0,
          bestPercent: 70,
          passed: false,
          updatedAt: '2026-11-26T12:00:00Z',
        },
      ],
      lexical: {
        masteredVerbIds: ['iv-bear'],
        masteredVocabIds: ['voc-b1-02'],
        reviewVocabIds: ['voc-b2-01'],
        updatedAt: '2026-11-26T12:00:00Z',
      },
    };

    const merged = mergeWorkbookStates(local, remote);
    expect(merged.progress).toHaveLength(2);
    const c1 = merged.progress.find((p) => p.unitId === 'c1-u01')!;
    expect(c1.drafts['c1-u01-2']).toBe('had the gallery opened');
    expect(c1.bestScore).toBe(14);
    expect(merged.mistakes[0].mastered).toBe(true);
    expect(merged.packs).toHaveLength(1);

    const ex = merged.exams?.find((e) => e.examId === 'block-b1-present-past')!;
    expect(ex.bestPercent).toBe(84);
    expect(ex.passed).toBe(true);
    expect(ex.objectiveDrafts['blk-b1-1']).toBe('have gone');

    expect(merged.lexical?.masteredVerbIds).toEqual(['iv-arise', 'iv-bear']);
    expect(merged.lexical?.masteredVocabIds).toEqual(['voc-b1-01', 'voc-b1-02']);
    expect(merged.lexical?.reviewVocabIds).toEqual(['voc-b2-01']);
  });
});
