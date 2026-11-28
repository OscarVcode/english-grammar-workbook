import { B1_UNITS } from './units/b1';
import { B2_UNITS } from './units/b2';
import { C1_UNITS } from './units/c1';
import { C2_UNITS } from './units/c2';
import type { CEFRLevel, ExerciseItem, WorkbookUnit } from '../types/workbook';

export const BUILT_IN_UNITS: WorkbookUnit[] = [
  ...B1_UNITS,
  ...B2_UNITS,
  ...C1_UNITS,
  ...C2_UNITS,
];

export const LEVEL_METADATA: Record<
  CEFRLevel,
  { label: string; subtitle: string; badgeClass: string; barClass: string }
> = {
  B1: {
    label: 'B1 Intermediate',
    subtitle: 'Present & Past Time, Future, Modals, Conditionals & Core Clauses',
    badgeClass:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    barClass: 'bg-emerald-600 dark:bg-emerald-500',
  },
  B2: {
    label: 'B2 Upper-Intermediate',
    subtitle: 'Aspect Contrasts, Hypotheticals, Past Modals, Causatives & Reporting',
    badgeClass:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
    barClass: 'bg-sky-600 dark:bg-sky-500',
  },
  C1: {
    label: 'C1 Advanced',
    subtitle: 'Inversion, Clefts, Participles, Inverted Conditionals & Subjunctive',
    badgeClass:
      'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    barClass: 'bg-amber-600 dark:bg-amber-500',
  },
  C2: {
    label: 'C2 Proficiency',
    subtitle: 'Modal Nuance, Ellipsis, Nominalisation & High-Register Subordination',
    badgeClass:
      'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    barClass: 'bg-rose-600 dark:bg-rose-500',
  },
};

export function getUnitTotalItems(unit: WorkbookUnit): number {
  return unit.exerciseGroups.reduce((sum, g) => sum + g.items.length, 0);
}

export function getUnitMaxScore(unit: WorkbookUnit): number {
  return unit.exerciseGroups.reduce(
    (sum, g) => sum + g.items.length * (g.type === 'key_word_transformation' ? 2 : 1),
    0
  );
}

export function findUnitItem(
  units: WorkbookUnit[],
  unitId: string,
  itemId: string
): { unit: WorkbookUnit; groupId: string; type: WorkbookUnit['exerciseGroups'][number]['type']; item: ExerciseItem } | null {
  const unit = units.find((u) => u.id === unitId);
  if (!unit) return null;
  for (const group of unit.exerciseGroups) {
    const item = group.items.find((i) => i.id === itemId);
    if (item) {
      return { unit, groupId: group.id, type: group.type, item };
    }
  }
  return null;
}
