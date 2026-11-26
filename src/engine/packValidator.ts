import type { CEFRLevel, ExerciseType, WorkbookPack, WorkbookUnit } from '../types/workbook';

const VALID_LEVELS = new Set<CEFRLevel>(['B1', 'B2', 'C1', 'C2']);
const VALID_TYPES = new Set<ExerciseType>([
  'gap_fill',
  'key_word_transformation',
  'word_formation',
  'error_correction',
  'multiple_choice',
]);

export function validateWorkbookPack(
  raw: unknown
): { valid: true; pack: WorkbookPack } | { valid: false; errors: string[] } {
  const errors: string[] = [];

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { valid: false, errors: ['Root JSON value must be an object.'] };
  }

  const obj = raw as Record<string, unknown>;
  if (typeof obj.packId !== 'string' || !obj.packId.trim()) {
    errors.push('Missing or invalid string field "packId".');
  }
  if (typeof obj.title !== 'string' || !obj.title.trim()) {
    errors.push('Missing or invalid string field "title".');
  }
  if (typeof obj.description !== 'string') {
    errors.push('Missing string field "description".');
  }
  if (typeof obj.version !== 'string' || !obj.version.trim()) {
    errors.push('Missing or invalid string field "version".');
  }
  if (!Array.isArray(obj.units) || obj.units.length === 0) {
    errors.push('"units" must be a non-empty array.');
    return { valid: false, errors };
  }

  const seenUnitIds = new Set<string>();

  obj.units.forEach((rawUnit, uIdx) => {
    const prefix = `units[${uIdx}]`;
    if (!rawUnit || typeof rawUnit !== 'object') {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    const u = rawUnit as Record<string, unknown>;
    if (typeof u.id !== 'string' || !u.id.trim()) {
      errors.push(`${prefix}.id must be a non-empty string.`);
    } else if (seenUnitIds.has(u.id)) {
      errors.push(`Duplicate unit id "${u.id}".`);
    } else {
      seenUnitIds.add(u.id);
    }

    if (typeof u.unitNumber !== 'number' || !Number.isFinite(u.unitNumber)) {
      errors.push(`${prefix}.unitNumber must be a number.`);
    }
    if (!VALID_LEVELS.has(u.level as CEFRLevel)) {
      errors.push(`${prefix}.level must be one of B1, B2, C1, C2.`);
    }
    if (typeof u.title !== 'string' || !u.title.trim()) {
      errors.push(`${prefix}.title must be a non-empty string.`);
    }
    if (!Array.isArray(u.studySections) || u.studySections.length === 0) {
      errors.push(`${prefix}.studySections must be a non-empty array.`);
    }
    if (!Array.isArray(u.exerciseGroups) || u.exerciseGroups.length === 0) {
      errors.push(`${prefix}.exerciseGroups must be a non-empty array.`);
      return;
    }

    const seenItemIds = new Set<string>();
    u.exerciseGroups.forEach((rawGroup, gIdx) => {
      const gPrefix = `${prefix}.exerciseGroups[${gIdx}]`;
      if (!rawGroup || typeof rawGroup !== 'object') {
        errors.push(`${gPrefix} must be an object.`);
        return;
      }
      const g = rawGroup as Record<string, unknown>;
      if (!VALID_TYPES.has(g.type as ExerciseType)) {
        errors.push(`${gPrefix}.type "${String(g.type)}" is invalid.`);
      }
      if (!Array.isArray(g.items) || g.items.length === 0) {
        errors.push(`${gPrefix}.items must be a non-empty array.`);
        return;
      }
      g.items.forEach((rawItem, iIdx) => {
        const iPrefix = `${gPrefix}.items[${iIdx}]`;
        if (!rawItem || typeof rawItem !== 'object') {
          errors.push(`${iPrefix} must be an object.`);
          return;
        }
        const item = rawItem as Record<string, unknown>;
        if (typeof item.id !== 'string' || !item.id.trim()) {
          errors.push(`${iPrefix}.id must be a non-empty string.`);
        } else if (seenItemIds.has(item.id)) {
          errors.push(`${prefix}: duplicate item id "${item.id}".`);
        } else {
          seenItemIds.add(item.id);
        }
        if (typeof item.prompt !== 'string' || !item.prompt.trim()) {
          errors.push(`${iPrefix}.prompt must be a non-empty string.`);
        }
        if (!Array.isArray(item.acceptedAnswers) || item.acceptedAnswers.length === 0) {
          errors.push(`${iPrefix}.acceptedAnswers must contain at least one answer.`);
        }
        if (typeof item.explanation !== 'string' || !item.explanation.trim()) {
          errors.push(`${iPrefix}.explanation must be a non-empty string.`);
        }
        if (g.type === 'key_word_transformation') {
          if (typeof item.keyWord !== 'string' || !item.keyWord.trim()) {
            errors.push(`${iPrefix}.keyWord is required for key_word_transformation.`);
          }
          if (typeof item.minWords !== 'number' || typeof item.maxWords !== 'number') {
            errors.push(`${iPrefix}.minWords and maxWords are required for key_word_transformation.`);
          }
        }
        if (g.type === 'multiple_choice' && (!Array.isArray(item.options) || item.options.length < 2)) {
          errors.push(`${iPrefix}.options must have at least 2 choices.`);
        }
      });
    });
  });

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const pack = obj as unknown as WorkbookPack;
  const normalizedUnits: WorkbookUnit[] = pack.units.map((u) => ({
    ...u,
    packId: pack.packId,
  }));

  return {
    valid: true,
    pack: {
      ...pack,
      units: normalizedUnits,
    },
  };
}

export function createSamplePackTemplate(): WorkbookPack {
  return {
    packId: 'custom-phrasal-academic-pack',
    title: 'Academic Style & Phrasal Upgrades (Sample Pack)',
    description:
      'Editable starter template demonstrating all 5 workbook exercise types for custom B2–C2 practice.',
    version: '1.0.0',
    author: 'Local Learner',
    units: [
      {
        id: 'custom-u01',
        unitNumber: 101,
        level: 'C1',
        category: 'Academic Register & Idioms',
        title: 'Formal Alternatives to Everyday Phrasal Verbs',
        subtitle: 'Upgrading conversational verbs for C1/C2 essays and transformations',
        estimatedMinutes: 15,
        studySections: [
          {
            id: 'A',
            title: 'Single-Verb Latinate Equivalents',
            explanation: [
              'In formal reports and essays, English often replaces multi-word phrasal verbs with precise single verbs (e.g. put off → postpone, bring about → trigger/cause, look into → investigate).',
            ],
            examples: [
              {
                english: 'The committee decided to postpone the vote until Friday.',
                note: 'Formal equivalent of "put off".',
              },
              {
                english: 'Researchers are currently investigating the anomaly.',
                wrong: 'Researchers are currently looking into the anomaly in formal prose.',
              },
            ],
            comparisonTable: {
              headers: ['Informal Phrasal Verb', 'Formal Equivalent'],
              rows: [
                ['put up with', 'tolerate'],
                ['do away with', 'abolish / eliminate'],
                ['call off', 'cancel'],
              ],
            },
            pitfallNote:
              'Never mix a phrasal verb particle onto its Latinate equivalent (e.g. say "investigate the issue", not "investigate into the issue").',
          },
        ],
        exerciseGroups: [
          {
            id: '101.1',
            type: 'gap_fill',
            title: 'Complete with the formal single-word verb',
            instructions: 'Fill each gap using one formal verb in the correct tense.',
            items: [
              {
                id: 'c101-1',
                prompt: 'Due to severe weather, the organisers had to {{blank}} the outdoor ceremony.',
                hintWord: '(call off)',
                acceptedAnswers: ['cancel', 'postpone'],
                explanation: '"Cancel" (or "postpone" if rescheduled) replaces "call off" in formal announcements.',
                studySectionRef: 'A',
              },
            ],
          },
          {
            id: '101.2',
            type: 'key_word_transformation',
            title: 'Key Word Transformation',
            instructions: 'Complete the second sentence using 3 to 6 words, including the word given.',
            items: [
              {
                id: 'c101-2',
                prompt: 'Residents refused to put up with the construction noise any longer.',
                contextLeadIn: 'Residents refused to ',
                contextEnding: ' the construction noise any longer.',
                keyWord: 'TOLERATE',
                minWords: 3,
                maxWords: 5,
                acceptedAnswers: ['tolerate any more of', 'continue to tolerate'],
                explanation: '"Tolerate" expresses the meaning of "put up with".',
                studySectionRef: 'A',
              },
            ],
          },
        ],
      },
    ],
  };
}
