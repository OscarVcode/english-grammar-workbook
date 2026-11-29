import { describe, expect, it } from 'vitest';
import { BUILT_IN_UNITS } from '../curriculum';
import { ALL_EXAMS, BLOCK_EXAMS, LEVEL_EXAMS } from '../exams';
import { evaluateAnswer, expandPattern } from '../../engine/answerEvaluator';
import { countEssayWords, evaluateWrittenResponse } from '../../engine/writingEvaluator';
import type { CEFRLevel, ExerciseGroup, ExerciseItem } from '../../types/workbook';

const TRADEMARK_PATTERN = /\b(cambridge|grammar in use|fce|cae|cpe)\b/i;

function verifyObjectiveItem(
  item: ExerciseItem,
  type: ExerciseGroup['type'],
  contextLabel: string,
  seenItemIds: Set<string>
) {
  expect(seenItemIds.has(item.id), `Duplicate item id ${item.id} (${contextLabel})`).toBe(false);
  seenItemIds.add(item.id);
  expect(item.explanation.trim().length, `Missing explanation on ${item.id}`).toBeGreaterThan(5);
  expect(item.prompt).not.toMatch(TRADEMARK_PATTERN);
  expect(item.explanation).not.toMatch(TRADEMARK_PATTERN);

  if (type === 'gap_fill' || type === 'word_formation' || type === 'multiple_choice') {
    expect(item.prompt, `Missing {{blank}} on ${contextLabel}/${item.id}`).toContain('{{blank}}');
  }

  const canonical = item.isSentenceCorrect ? 'OK' : expandPattern(item.acceptedAnswers[0])[0];
  const res = evaluateAnswer(item, canonical, type);
  expect(
    res.isCorrect,
    `Canonical answer "${canonical}" failed on ${contextLabel}/${item.id}: ${res.feedbackMessage}`
  ).toBe(true);
  expect(res.score).toBe(res.maxScore);
}

describe('Block Consolidation Exams & Full Level Mock Exams Integrity', () => {
  it('covers all 13 curriculum thematic blocks and all 4 CEFR levels (B1–C2)', () => {
    expect(BLOCK_EXAMS).toHaveLength(13);
    expect(LEVEL_EXAMS).toHaveLength(4);
    expect(ALL_EXAMS).toHaveLength(17);

    // Every thematic category from BUILT_IN_UNITS must have a matching BlockExam
    const expectedBlocks = new Map<string, string[]>();
    for (const u of BUILT_IN_UNITS) {
      const key = `${u.level}::${u.category}`;
      const list = expectedBlocks.get(key) ?? [];
      list.push(u.id);
      expectedBlocks.set(key, list);
    }

    expect(expectedBlocks.size).toBe(13);

    for (const [key, expectedUnitIds] of expectedBlocks.entries()) {
      const [level, category] = key.split('::');
      const match = BLOCK_EXAMS.find((b) => b.level === level && b.category === category);
      expect(match, `Missing BlockExam for ${key}`).toBeDefined();
      expect(match!.coveredUnitIds).toEqual(expectedUnitIds);
    }

    const levelSet = new Set<CEFRLevel>(LEVEL_EXAMS.map((l) => l.level));
    expect(levelSet).toEqual(new Set(['B1', 'B2', 'C1', 'C2']));
  });

  it('has globally unique IDs, zero trademarks, and 100% passing canonical objective answers', () => {
    const seenItemIds = new Set<string>();
    for (const unit of BUILT_IN_UNITS) {
      for (const g of unit.exerciseGroups) {
        for (const item of g.items) {
          seenItemIds.add(item.id);
        }
      }
    }

    const seenExamIds = new Set<string>();

    for (const block of BLOCK_EXAMS) {
      expect(seenExamIds.has(block.id)).toBe(false);
      seenExamIds.add(block.id);
      expect(block.title).not.toMatch(TRADEMARK_PATTERN);
      expect(block.subtitle).not.toMatch(TRADEMARK_PATTERN);

      const unitSet = new Set(block.coveredUnitIds);
      for (const group of block.groups) {
        for (const item of group.items) {
          if (item.sourceUnitId) {
            expect(unitSet.has(item.sourceUnitId), `Invalid sourceUnitId on ${item.id}`).toBe(true);
          }
          verifyObjectiveItem(item, group.type, block.id, seenItemIds);
        }
      }
    }

    for (const mock of LEVEL_EXAMS) {
      expect(seenExamIds.has(mock.id)).toBe(false);
      seenExamIds.add(mock.id);
      expect(mock.title).not.toMatch(TRADEMARK_PATTERN);
      expect(mock.subtitle).not.toMatch(TRADEMARK_PATTERN);
      expect(mock.readingPassages).toHaveLength(2);
      expect(mock.useOfEnglishGroups).toHaveLength(4);
      expect(mock.writingTasks).toHaveLength(2);

      for (const passage of mock.readingPassages) {
        for (const task of passage.tasks) {
          for (const item of task.items) {
            verifyObjectiveItem(item, task.type, `${mock.id}/${passage.id}`, seenItemIds);
          }
        }
      }

      for (const group of mock.useOfEnglishGroups) {
        for (const item of group.items) {
          verifyObjectiveItem(item, group.type, `${mock.id}/${group.id}`, seenItemIds);
        }
      }
    }
  });

  it('validates every Mediation and Writing modelAnswer against target word counts and local evaluator', () => {
    for (const mock of LEVEL_EXAMS) {
      const specs = [mock.mediationTask, mock.writingTasks[0], mock.writingTasks[1]];
      for (const spec of specs) {
        const wc = countEssayWords(spec.modelAnswer);
        expect(
          wc,
          `Model answer word count ${wc} outside [${spec.minWords}, ${spec.maxWords}] on ${spec.id}`
        ).toBeGreaterThanOrEqual(spec.minWords - 5);
        expect(
          wc,
          `Model answer word count ${wc} outside [${spec.minWords}, ${spec.maxWords}] on ${spec.id}`
        ).toBeLessThanOrEqual(spec.maxWords + 5);

        const evalRes = evaluateWrittenResponse(spec.modelAnswer, spec, mock.level);
        expect(
          evalRes.autoScoreOutOf20,
          `Low score (${evalRes.autoScoreOutOf20}) for model answer on ${spec.id}: ${evalRes.feedbackBullets.join(' | ')}`
        ).toBeGreaterThanOrEqual(14);
        expect(evalRes.coveredCheckpointIds.length).toBeGreaterThanOrEqual(
          Math.max(1, spec.checkpoints.length - 1)
        );
      }
    }
  });
});
