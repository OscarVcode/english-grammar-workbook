import { evaluateAnswer } from './answerEvaluator';
import { combineWritingScore, evaluateWrittenResponse } from './writingEvaluator';
import type {
  BlockExam,
  EvaluationResult,
  LevelMockExam,
  RubricBandScores,
  WritingAutoEvaluation,
} from '../types/workbook';

export interface LevelExamScoreBreakdown {
  readingScore: number;
  readingMax: number;
  readingPercent: number;
  useOfEnglishScore: number;
  useOfEnglishMax: number;
  useOfEnglishPercent: number;
  mediationPercent: number;
  writingTask1Percent: number;
  writingTask2Percent: number;
  writingPercent: number;
  overallPercent: number;
}

export interface UnitDiagnosticSummary {
  unitId: string;
  score: number;
  maxScore: number;
  percent: number;
  missedCount: number;
}

export function gradeBlockExam(
  exam: BlockExam,
  objectiveDrafts: Record<string, string>
): {
  evaluations: Record<string, EvaluationResult>;
  score: number;
  maxScore: number;
  overallPercent: number;
} {
  const evaluations: Record<string, EvaluationResult> = {};
  let score = 0;
  let maxScore = 0;

  for (const group of exam.groups) {
    for (const item of group.items) {
      const ev = evaluateAnswer(item, objectiveDrafts[item.id] ?? '', group.type);
      evaluations[item.id] = ev;
      score += ev.score;
      maxScore += ev.maxScore;
    }
  }

  const overallPercent = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
  return { evaluations, score, maxScore, overallPercent };
}

export function computeBlockUnitDiagnostics(
  exam: BlockExam,
  evaluations: Record<string, EvaluationResult>
): UnitDiagnosticSummary[] {
  const byUnit = new Map<string, { score: number; maxScore: number; missedCount: number }>();

  for (const uid of exam.coveredUnitIds) {
    byUnit.set(uid, { score: 0, maxScore: 0, missedCount: 0 });
  }

  for (const group of exam.groups) {
    for (const item of group.items) {
      if (!item.sourceUnitId) continue;
      const bucket = byUnit.get(item.sourceUnitId) ?? { score: 0, maxScore: 0, missedCount: 0 };
      const ev = evaluations[item.id];
      const itemMax = ev?.maxScore ?? (group.type === 'key_word_transformation' ? 2 : 1);
      const itemScore = ev?.score ?? 0;
      bucket.score += itemScore;
      bucket.maxScore += itemMax;
      if (!ev || !ev.isCorrect) {
        bucket.missedCount += 1;
      }
      byUnit.set(item.sourceUnitId, bucket);
    }
  }

  return Array.from(byUnit.entries())
    .filter(([, stats]) => stats.maxScore > 0)
    .map(([unitId, stats]) => ({
      unitId,
      score: stats.score,
      maxScore: stats.maxScore,
      percent: Math.round((stats.score / stats.maxScore) * 100),
      missedCount: stats.missedCount,
    }));
}

export function gradeLevelMockExam(
  exam: LevelMockExam,
  objectiveDrafts: Record<string, string>,
  writtenDrafts: Record<string, string>,
  existingRubrics: Record<string, RubricBandScores>
): {
  objectiveEvaluations: Record<string, EvaluationResult>;
  writtenAutoEvals: Record<string, WritingAutoEvaluation>;
  writtenRubrics: Record<string, RubricBandScores>;
  breakdown: LevelExamScoreBreakdown;
} {
  const objectiveEvaluations: Record<string, EvaluationResult> = {};

  for (const passage of exam.readingPassages) {
    for (const task of passage.tasks) {
      for (const item of task.items) {
        objectiveEvaluations[item.id] = evaluateAnswer(
          item,
          objectiveDrafts[item.id] ?? '',
          task.type
        );
      }
    }
  }

  for (const group of exam.useOfEnglishGroups) {
    for (const item of group.items) {
      objectiveEvaluations[item.id] = evaluateAnswer(
        item,
        objectiveDrafts[item.id] ?? '',
        group.type
      );
    }
  }

  const writtenAutoEvals: Record<string, WritingAutoEvaluation> = {};
  const writtenRubrics: Record<string, RubricBandScores> = { ...existingRubrics };

  const allWrittenSpecs = [exam.mediationTask, exam.writingTasks[0], exam.writingTasks[1]];
  for (const spec of allWrittenSpecs) {
    const draft = writtenDrafts[spec.id] ?? '';
    const autoEval = evaluateWrittenResponse(draft, spec, exam.level);
    writtenAutoEvals[spec.id] = autoEval;
    if (!writtenRubrics[spec.id] || !draft.trim()) {
      writtenRubrics[spec.id] = autoEval.suggestedRubric;
    }
  }

  const breakdown = computeLevelExamBreakdown(
    exam,
    objectiveEvaluations,
    writtenAutoEvals,
    writtenRubrics
  );

  return {
    objectiveEvaluations,
    writtenAutoEvals,
    writtenRubrics,
    breakdown,
  };
}

export function computeLevelExamBreakdown(
  exam: LevelMockExam,
  objectiveEvaluations: Record<string, EvaluationResult>,
  writtenAutoEvals: Record<string, WritingAutoEvaluation>,
  writtenRubrics: Record<string, RubricBandScores>
): LevelExamScoreBreakdown {
  let readingScore = 0;
  let readingMax = 0;
  for (const passage of exam.readingPassages) {
    for (const task of passage.tasks) {
      for (const item of task.items) {
        const ev = objectiveEvaluations[item.id];
        readingScore += ev?.score ?? 0;
        readingMax += ev?.maxScore ?? 1;
      }
    }
  }
  const readingPercent = readingMax > 0 ? Math.round((readingScore / readingMax) * 100) : 0;

  let useOfEnglishScore = 0;
  let useOfEnglishMax = 0;
  for (const group of exam.useOfEnglishGroups) {
    for (const item of group.items) {
      const ev = objectiveEvaluations[item.id];
      useOfEnglishScore += ev?.score ?? 0;
      useOfEnglishMax += ev?.maxScore ?? (group.type === 'key_word_transformation' ? 2 : 1);
    }
  }
  const useOfEnglishPercent =
    useOfEnglishMax > 0 ? Math.round((useOfEnglishScore / useOfEnglishMax) * 100) : 0;

  const evalWritingSpecPercent = (taskId: string): number => {
    const auto = writtenAutoEvals[taskId];
    if (!auto) return 0;
    const rubric = writtenRubrics[taskId] ?? auto.suggestedRubric;
    return combineWritingScore(auto, rubric).percent;
  };

  const mediationPercent = evalWritingSpecPercent(exam.mediationTask.id);
  const writingTask1Percent = evalWritingSpecPercent(exam.writingTasks[0].id);
  const writingTask2Percent = evalWritingSpecPercent(exam.writingTasks[1].id);
  const writingPercent = Math.round((writingTask1Percent + writingTask2Percent) / 2);

  // CEFR/EOI 4-paper written weighting: 25% Reading + 25% Use of English + 20% Mediation + 30% Writing
  const overallPercent = Math.round(
    readingPercent * 0.25 +
      useOfEnglishPercent * 0.25 +
      mediationPercent * 0.2 +
      writingPercent * 0.3
  );

  return {
    readingScore,
    readingMax,
    readingPercent,
    useOfEnglishScore,
    useOfEnglishMax,
    useOfEnglishPercent,
    mediationPercent,
    writingTask1Percent,
    writingTask2Percent,
    writingPercent,
    overallPercent,
  };
}
