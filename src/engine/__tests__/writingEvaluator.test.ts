import { describe, expect, it } from 'vitest';
import {
  combineWritingScore,
  countEssayWords,
  evaluateWrittenResponse,
} from '../writingEvaluator';
import type { MediationTaskSpec, WritingTaskSpec } from '../../types/workbook';

const SAMPLE_WRITING_TASK: WritingTaskSpec = {
  id: 'test-writing-b1',
  taskNumber: 1,
  taskType: 'coproduction',
  genre: 'email',
  title: 'Weekend Hiking Invitation',
  scenario: 'Reply to your friend Sam about next Saturday.',
  bulletPrompts: ['Accept the invitation', 'Suggest bringing sandwiches', 'Ask what time the bus leaves'],
  targetRegister: 'informal',
  minWords: 80,
  maxWords: 120,
  checkpoints: [
    { id: 'cp1', label: 'Accept invitation', keywords: ['love to', 'join', 'count me in', 'happy to'] },
    { id: 'cp2', label: 'Food plan', keywords: ['sandwich', 'lunch', 'snacks', 'food'] },
    { id: 'cp3', label: 'Bus time', keywords: ['bus', 'time', 'leave', 'depart'] },
  ],
  expectedStructures: ['Present Continuous for arrangements', 'Indirect questions'],
  modelAnswer: '',
  modelNotes: [],
};

const SAMPLE_MEDIATION_TASK: MediationTaskSpec = {
  id: 'test-mediation-c1',
  title: 'Summarising Co-Working Policy',
  scenario: 'Summarise two options for your department head.',
  sourceTitle: 'Workspace Options',
  sourceType: 'comparative_notes',
  sourceItems: [{ heading: 'Option A', bullets: ['Acoustic booths', 'Hybrid credits'] }],
  instructions: ['Compare acoustic control and hybrid cost savings.'],
  targetRegister: 'formal',
  minWords: 90,
  maxWords: 130,
  checkpoints: [
    { id: 'mcp1', label: 'Acoustic booths', keywords: ['acoustic', 'noise', 'booth'] },
    { id: 'mcp2', label: 'Hybrid savings', keywords: ['hybrid', 'saving', 'cost'] },
  ],
  expectedStructures: ['Concessive clauses', 'Formal connectors'],
  modelAnswer: '',
  modelNotes: [],
};

describe('writingEvaluator', () => {
  it('counts words accurately without inflating punctuation or blank lines', () => {
    expect(countEssayWords('')).toBe(0);
    expect(countEssayWords('Hi Sam,\n\nI would love to come! See you soon.')).toBe(10);
  });

  it('evaluates well-structured emails positively across checkpoints, connectors, and formatting', () => {
    const response = `Hi Sam,

Thanks for your message! I would be really happy to join you for the hike this Saturday because I haven't been out in the mountains for months.

However, we should probably plan lunch in advance. I can prepare some cheese sandwiches and fresh fruit for both of us, as long as you bring plenty of water. On the other hand, I am not sure about the transport yet. Could you tell me what time the morning bus leaves from the station?

Best wishes,
Alex`;

    const result = evaluateWrittenResponse(response, SAMPLE_WRITING_TASK, 'B1');
    expect(result.wordCount).toBeGreaterThanOrEqual(80);
    expect(result.wordCount).toBeLessThanOrEqual(120);
    expect(result.wordCountStatus).toBe('optimal');
    expect(result.hasExpectedFormatting).toBe(true);
    expect(result.coveredCheckpointIds).toEqual(['cp1', 'cp2', 'cp3']);
    expect(result.missedCheckpointIds).toHaveLength(0);
    expect(result.detectedConnectors).toContain('however');
    expect(result.autoScoreOutOf20).toBeGreaterThanOrEqual(16);

    const combined = combineWritingScore(result, result.suggestedRubric);
    expect(combined.maxScore).toBe(40);
    expect(combined.percent).toBeGreaterThanOrEqual(80);
  });

  it('flags empty or under-length responses and detects C1 mediation structures', () => {
    const empty = evaluateWrittenResponse('', SAMPLE_MEDIATION_TASK, 'C1');
    expect(empty.autoScoreOutOf20).toBe(0);
    expect(empty.missedCheckpointIds).toEqual(['mcp1', 'mcp2']);

    const formal = `Having reviewed the workspace proposals, there are two clear priorities for the department.

Firstly, Option A provides dedicated acoustic booths, which would eliminate ambient noise during confidential client calls. Furthermore, its flexible hybrid credits offer substantial cost savings compared with a fixed lease. Provided that staff book desks forty-eight hours in advance, occupancy should remain balanced throughout the week. Nevertheless, management should consult team leads before signing a twelve-month agreement so that departmental schedules remain undisturbed.`;

    const evaluated = evaluateWrittenResponse(formal, SAMPLE_MEDIATION_TASK, 'C1');
    expect(evaluated.coveredCheckpointIds).toEqual(['mcp1', 'mcp2']);
    expect(evaluated.detectedConnectors).toContain('furthermore');
    expect(evaluated.detectedConnectors).toContain('nevertheless');
    expect(evaluated.detectedLevelStructures.length).toBeGreaterThanOrEqual(2);
    expect(evaluated.autoScoreOutOf20).toBeGreaterThanOrEqual(15);
  });
});
