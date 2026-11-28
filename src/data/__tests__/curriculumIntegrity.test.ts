import { describe, expect, it } from 'vitest';
import { BUILT_IN_UNITS } from '../curriculum';
import { evaluateAnswer, expandPattern } from '../../engine/answerEvaluator';
import type { CEFRLevel } from '../../types/workbook';

describe('Built-in B1–C2 atomic EOI/CEFR curriculum integrity', () => {
  it('contains 64 atomic units (22 B1, 16 B2, 14 C1, 12 C2) and 768 items', () => {
    expect(BUILT_IN_UNITS).toHaveLength(64);

    const counts: Record<CEFRLevel, number> = { B1: 0, B2: 0, C1: 0, C2: 0 };
    let totalItems = 0;

    BUILT_IN_UNITS.forEach((unit, idx) => {
      expect(unit.unitNumber).toBe(idx + 1);
      counts[unit.level]++;
      for (const group of unit.exerciseGroups) {
        totalItems += group.items.length;
      }
    });

    expect(counts).toEqual({ B1: 22, B2: 16, C1: 14, C2: 12 });
    expect(totalItems).toBe(768);
  });

  it('has unique IDs, 3 groups per unit, valid section refs, clean titles, and 100% valid canonical answers', () => {
    const seenUnitIds = new Set<string>();
    const seenItemIds = new Set<string>();
    const trademarkPattern = /\b(cambridge|grammar in use|fce|cae|cpe)\b/i;

    for (const unit of BUILT_IN_UNITS) {
      expect(seenUnitIds.has(unit.id), `Duplicate unit id ${unit.id}`).toBe(false);
      seenUnitIds.add(unit.id);

      expect(unit.title).not.toMatch(trademarkPattern);
      expect(unit.subtitle).not.toMatch(trademarkPattern);

      const sectionIds = new Set(unit.studySections.map((s) => s.id));
      expect(unit.studySections.length).toBeGreaterThanOrEqual(2);
      expect(unit.exerciseGroups).toHaveLength(3);

      for (const group of unit.exerciseGroups) {
        expect(group.title).not.toMatch(trademarkPattern);
        expect(group.items).toHaveLength(4);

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
