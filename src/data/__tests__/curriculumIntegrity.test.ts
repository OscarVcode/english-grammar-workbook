import { describe, expect, it } from 'vitest';
import { BUILT_IN_UNITS } from '../curriculum';
import { evaluateAnswer, expandPattern } from '../../engine/answerEvaluator';
import type { CEFRLevel } from '../../types/workbook';

describe('Built-in B1–C2 curriculum integrity', () => {
  it('contains 24 units (6 per CEFR level B1, B2, C1, C2) and at least 288 items', () => {
    expect(BUILT_IN_UNITS).toHaveLength(24);

    const counts: Record<CEFRLevel, number> = { B1: 0, B2: 0, C1: 0, C2: 0 };
    let totalItems = 0;

    for (const unit of BUILT_IN_UNITS) {
      counts[unit.level]++;
      for (const group of unit.exerciseGroups) {
        totalItems += group.items.length;
      }
    }

    expect(counts).toEqual({ B1: 6, B2: 6, C1: 6, C2: 6 });
    expect(totalItems).toBeGreaterThanOrEqual(288);
  });

  it('has unique unit IDs, unique item IDs, valid section refs, and every canonical answer scores 100%', () => {
    const seenUnitIds = new Set<string>();
    const seenItemIds = new Set<string>();

    for (const unit of BUILT_IN_UNITS) {
      expect(seenUnitIds.has(unit.id), `Duplicate unit id ${unit.id}`).toBe(false);
      seenUnitIds.add(unit.id);

      const sectionIds = new Set(unit.studySections.map((s) => s.id));
      expect(unit.studySections.length).toBeGreaterThanOrEqual(3);
      expect(unit.exerciseGroups.length).toBe(4);

      for (const group of unit.exerciseGroups) {
        expect(group.items.length).toBeGreaterThanOrEqual(3);

        for (const item of group.items) {
          expect(seenItemIds.has(item.id), `Duplicate item id ${item.id}`).toBe(false);
          seenItemIds.add(item.id);
          expect(item.explanation.trim().length).toBeGreaterThan(5);

          if (item.studySectionRef) {
            expect(
              sectionIds.has(item.studySectionRef),
              `Invalid studySectionRef ${item.studySectionRef} on ${item.id}`
            ).toBe(true);
          }

          if (group.type === 'gap_fill' || group.type === 'word_formation' || group.type === 'multiple_choice') {
            expect(item.prompt, `Missing {{blank}} on ${item.id}`).toContain('{{blank}}');
          }

          const canonical = item.isSentenceCorrect
            ? 'OK'
            : expandPattern(item.acceptedAnswers[0])[0];

          const res = evaluateAnswer(item, canonical, group.type);
          expect(
            res.isCorrect,
            `Canonical answer "${canonical}" failed on ${unit.id}/${item.id}: ${res.feedbackMessage}`
          ).toBe(true);
          expect(res.score).toBe(res.maxScore);
        }
      }
    }
  });
});
