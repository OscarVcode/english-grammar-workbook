import type {
  CEFRLevel,
  MediationTaskSpec,
  RubricBandScores,
  WritingAutoEvaluation,
  WritingTaskSpec,
} from '../types/workbook';

const CONNECTOR_BANK: Record<CEFRLevel, string[]> = {
  B1: [
    'however',
    'although',
    'because',
    'so',
    'therefore',
    'firstly',
    'secondly',
    'finally',
    'in addition',
    'moreover',
    'for example',
    'on the other hand',
    'as a result',
    'besides',
    'even though',
  ],
  B2: [
    'however',
    'although',
    'despite',
    'in spite of',
    'nevertheless',
    'furthermore',
    'consequently',
    'whereas',
    'in contrast',
    'moreover',
    'on the other hand',
    'therefore',
    'in order to',
    'as a result',
    'apart from',
    'overall',
  ],
  C1: [
    'nevertheless',
    'nonetheless',
    'furthermore',
    'consequently',
    'moreover',
    'whereas',
    'conversely',
    'provided that',
    'on condition that',
    'notwithstanding',
    'in light of',
    'accordingly',
    'crucially',
    'with regard to',
    'taken together',
    'that said',
  ],
  C2: [
    'notwithstanding',
    'albeit',
    'nevertheless',
    'nonetheless',
    'conversely',
    'consequently',
    'by the same token',
    'insofar as',
    'to the extent that',
    'much as',
    'be that as it may',
    'in light of',
    'paramount',
    'correspondingly',
    'irrespective of',
    'granted',
  ],
};

const LEVEL_GRAMMAR_PATTERNS: Record<CEFRLevel, { label: string; regex: RegExp }[]> = {
  B1: [
    { label: 'Present/Past Perfect', regex: /\b(?:have|has|had)\s+(?:been|[a-z]+ed|done|made|seen|gone|taken|written|found|told|given)\b/i },
    { label: 'Conditional / Future', regex: /\b(?:if\s+[^,.!?]+\b(?:will|would|can|could)|going to|will\b)\b/i },
    { label: 'Modal Advice/Possibility', regex: /\b(?:should|must|have to|might|could|would rather)\b/i },
    { label: 'Relative Clause', regex: /\b(?:which|who|where|that|whose)\b/i },
    { label: 'Passive Voice', regex: /\b(?:is|are|was|were|been)\s+[a-z]+ed\b/i },
  ],
  B2: [
    { label: 'Unreal Conditional / Wish', regex: /\b(?:would have|had\s+[a-z]+ed\b|i wish|if only|provided that|unless)\b/i },
    { label: 'Modal Deduction / Past Modal', regex: /\b(?:must have|might have|could have|should have|needn't have|ought to)\b/i },
    { label: 'Passive / Causative', regex: /\b(?:is|are|was|were|be|been)\s+(?:being\s+)?(?:[a-z]+ed|built|made|held|expected|reported|considered)\b/i },
    { label: 'Concession Linker', regex: /\b(?:although|even though|despite|in spite of|whereas)\b/i },
    { label: 'Gerund / Infinitive Clause', regex: /\b(?:looking forward to|avoid|manage to|recommend|insist on|tend to)\b/i },
  ],
  C1: [
    { label: 'Negative Inversion / Cleft', regex: /\b(?:not only\s+(?:does|did|is|are|have|can|will)|rarely\s+(?:have|has|do|did)|seldom\s+(?:have|do)|it is\s+[^.!?]+\bthat|what\s+matters\b)\b/i },
    { label: 'Inverted / Formal Conditional', regex: /\b(?:should\s+(?:you|the|we|it|this|staff|management)|were\s+(?:we|the|they|it)\s+to|had\s+it\s+not\s+been\s+for|but\s+for|provided\s+that|on\s+condition\s+that)\b/i },
    { label: 'Participle Clause', regex: /(?:^|[.!?]\s+)(?:having\s+(?:[a-z]+ed|seen|been|done|made|taken|given|written|found|drawn|shown|chosen|spoken)|faced with|given\s+the|compared with|designed to|[a-z]+ing\s+the)\b/im },
    { label: 'Hedging & Epistemic Stance', regex: /\b(?:arguably|seemingly|appear to|tend to|likely to|it could be argued|to some extent)\b/i },
    { label: 'Mandative Subjunctive / Formal Passive', regex: /\b(?:recommend that|insist that|vital that|essential that|it is proposed that|is widely regarded|should\s+be\s+[a-z]+ed)\b/i },
  ],
  C2: [
    { label: 'Rhetorical Fronting / Inversion', regex: /\b(?:such\s+(?:is|was|are)|so\s+[a-z]+\s+(?:is|was|did)|little\s+(?:did|do)|never\s+(?:has|have)|only\s+(?:when|after|by)\b)\b/i },
    { label: 'Nominalisation & Dense Register', regex: /\b(?:implementation|repercussions|dissemination|sustainability|accountability|feasibility|proliferation|mitigation|ramifications)\b/i },
    { label: 'Nuanced Modal / Subordinator', regex: /\b(?:may well|might as well|albeit|insofar as|much as|regardless of whether|even were)\b/i },
    { label: 'Formal Relative / Pied-Piping', regex: /\b(?:in which|by which|whereby|for which|to which|whereupon)\b/i },
    { label: 'Participle / Appositive Synthesis', regex: /(?:^|[.!?]\s+)(?:having\s+[a-z]+ed|stripped of|compounded by|notwithstanding)\b/im },
  ],
};

function isWritingTaskSpec(spec: MediationTaskSpec | WritingTaskSpec): spec is WritingTaskSpec {
  return 'genre' in spec;
}

/**
 * Counts essay and mediation words cleanly without inflating punctuation.
 */
export function countEssayWords(text: string): number {
  const cleaned = text
    .replace(/[’‘`]/g, "'")
    .trim();
  if (!cleaned) return 0;
  return cleaned
    .split(/\s+/)
    .map((t) => t.replace(/^[^\w']+|[^\w']+$/g, ''))
    .filter(Boolean).length;
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function checkGreetingAndSignOff(text: string): boolean {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length === 0) return false;
  const firstLine = lines[0].toLowerCase();
  const tail = lines.slice(-2).join(' ').toLowerCase();

  const hasGreeting =
    /^(?:dear|hi|hello|hey|to whom it may concern)\b/.test(firstLine) ||
    /^subject\s*:/.test(firstLine);
  const hasSignOff =
    /\b(?:best wishes|best regards|kind regards|yours sincerely|yours faithfully|all the best|warm regards|see you|take care|regards|sincerely|cheers)\b/.test(
      tail
    );
  return hasGreeting && hasSignOff;
}

function checkGenreFormatting(
  text: string,
  paragraphs: string[],
  spec: MediationTaskSpec | WritingTaskSpec
): boolean {
  if (!isWritingTaskSpec(spec)) {
    return paragraphs.length >= 2;
  }
  switch (spec.genre) {
    case 'email':
    case 'formal_letter':
      return checkGreetingAndSignOff(text) && paragraphs.length >= 3;
    case 'report':
    case 'proposal':
      return paragraphs.length >= 3;
    case 'article':
    case 'review':
    case 'essay':
    default:
      return paragraphs.length >= 3;
  }
}

/**
 * Evaluates a learner's written mediation or writing response 100% locally (0 EUR, offline).
 */
export function evaluateWrittenResponse(
  text: string,
  spec: MediationTaskSpec | WritingTaskSpec,
  level: CEFRLevel
): WritingAutoEvaluation {
  const trimmed = text.trim();
  const wordCount = countEssayWords(trimmed);
  const paragraphs = trimmed
    ? trimmed
        .split(/\n\s*\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
    : [];
  const paragraphCount = paragraphs.length;

  const lower = trimmed.toLowerCase();
  const softMin = Math.floor(spec.minWords * 0.9);
  const softMax = Math.ceil(spec.maxWords * 1.12);

  let wordCountStatus: 'under' | 'optimal' | 'over' = 'optimal';
  if (wordCount < spec.minWords) wordCountStatus = 'under';
  else if (wordCount > spec.maxWords) wordCountStatus = 'over';

  const hasExpectedFormatting = checkGenreFormatting(trimmed, paragraphs, spec);

  // Checkpoint detection
  const coveredCheckpointIds: string[] = [];
  const missedCheckpointIds: string[] = [];
  for (const cp of spec.checkpoints) {
    const matched = cp.keywords.some((kw) => lower.includes(kw.toLowerCase()));
    if (matched) {
      coveredCheckpointIds.push(cp.id);
    } else {
      missedCheckpointIds.push(cp.id);
    }
  }

  // Discourse connectors
  const detectedConnectors: string[] = [];
  for (const conn of CONNECTOR_BANK[level]) {
    const escaped = conn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}\\b`, 'i');
    if (re.test(trimmed)) {
      detectedConnectors.push(conn);
    }
  }

  // Grammar structures
  const detectedLevelStructures: string[] = [];
  for (const pat of LEVEL_GRAMMAR_PATTERNS[level]) {
    if (pat.regex.test(trimmed)) {
      detectedLevelStructures.push(pat.label);
    }
  }

  // Lexical diversity (unique tokens / total tokens)
  const rawTokens = lower
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);
  const uniqueTokens = new Set(rawTokens);
  const lexicalDiversityRatio =
    rawTokens.length > 0 ? Number((uniqueTokens.size / rawTokens.length).toFixed(2)) : 0;

  if (!trimmed) {
    return {
      wordCount: 0,
      wordCountStatus: 'under',
      paragraphCount: 0,
      hasExpectedFormatting: false,
      coveredCheckpointIds: [],
      missedCheckpointIds: spec.checkpoints.map((c) => c.id),
      detectedConnectors: [],
      detectedLevelStructures: [],
      lexicalDiversityRatio: 0,
      autoScoreOutOf20: 0,
      suggestedRubric: {
        taskFulfillment: 0,
        registerAndTone: 0,
        cohesionAndOrganization: 0,
        rangeAndAccuracy: 0,
      },
      feedbackBullets: ['No response written yet. Aim for ' + spec.minWords + '–' + spec.maxWords + ' words.'],
    };
  }

  // Scoring sub-components (each 0..5 -> total 0..20)
  // 1. Task Fulfillment (checkpoints + length)
  const cpRatio = spec.checkpoints.length > 0 ? coveredCheckpointIds.length / spec.checkpoints.length : 1;
  let lengthFactor = 1;
  if (wordCount < softMin) {
    lengthFactor = clamp(wordCount / Math.max(1, spec.minWords), 0.2, 0.85);
  } else if (wordCount > softMax) {
    lengthFactor = 0.88;
  }
  const taskFulfillment = clamp(Math.round(cpRatio * 4.5 * lengthFactor + (wordCount >= spec.minWords ? 0.6 : 0)), 1, 5);

  // 2. Register & Format
  let registerScore = hasExpectedFormatting ? 4 : 2;
  if (spec.targetRegister === 'formal' && /\b(?:gonna|wanna|stuff|kids|cool|hi there|cheers)\b/i.test(trimmed)) {
    registerScore -= 1;
  } else if (spec.targetRegister === 'formal' && !/\b(?:don't|can't|won't|i'm|it's)\b/i.test(trimmed)) {
    registerScore += 1;
  } else if (spec.targetRegister !== 'formal' && paragraphCount >= 2) {
    registerScore += 1;
  }
  const registerAndTone = clamp(registerScore, 1, 5);

  // 3. Cohesion & Organization
  const expectedMinParagraphs = isWritingTaskSpec(spec) ? 3 : 2;
  let cohesionScore = paragraphCount >= expectedMinParagraphs ? 2.5 : paragraphCount >= 2 ? 1.5 : 0.8;
  cohesionScore += Math.min(2.5, detectedConnectors.length * 0.7);
  const cohesionAndOrganization = clamp(Math.round(cohesionScore), 1, 5);

  // 4. Grammatical & Lexical Range
  let rangeScore = Math.min(2.5, detectedLevelStructures.length * 0.7);
  if (lexicalDiversityRatio >= 0.58) rangeScore += 2.2;
  else if (lexicalDiversityRatio >= 0.45) rangeScore += 1.6;
  else rangeScore += 0.9;
  if (wordCount < spec.minWords * 0.5) rangeScore = Math.min(rangeScore, 2);
  const rangeAndAccuracy = clamp(Math.round(rangeScore), 1, 5);

  const suggestedRubric: RubricBandScores = {
    taskFulfillment,
    registerAndTone,
    cohesionAndOrganization,
    rangeAndAccuracy,
  };

  const autoScoreOutOf20 =
    taskFulfillment + registerAndTone + cohesionAndOrganization + rangeAndAccuracy;

  // Actionable feedback bullets
  const feedbackBullets: string[] = [];
  if (wordCount < spec.minWords) {
    feedbackBullets.push(
      `Word count is ${wordCount} words, below the target ${spec.minWords}–${spec.maxWords} word range. Expand your supporting points.`
    );
  } else if (wordCount > spec.maxWords) {
    feedbackBullets.push(
      `Word count is ${wordCount} words, slightly above the recommended ${spec.minWords}–${spec.maxWords} range. Tighten repetition.`
    );
  } else {
    feedbackBullets.push(
      `Word count (${wordCount} words) sits right inside the official ${spec.minWords}–${spec.maxWords} word target.`
    );
  }

  if (missedCheckpointIds.length > 0) {
    const missedLabels = spec.checkpoints
      .filter((c) => missedCheckpointIds.includes(c.id))
      .map((c) => c.label);
    feedbackBullets.push(
      `Content points that may need clearer coverage: ${missedLabels.join('; ')}.`
    );
  } else {
    feedbackBullets.push('All key task or mediation content points appear addressed.');
  }

  if (!hasExpectedFormatting) {
    if (isWritingTaskSpec(spec) && (spec.genre === 'email' || spec.genre === 'formal_letter')) {
      feedbackBullets.push(
        'Include a clear opening salutation, well-separated paragraphs (blank line between each), and an appropriate closing sign-off.'
      );
    } else {
      feedbackBullets.push(
        `Organise your response into ${expectedMinParagraphs}+ clearly separated paragraphs using blank lines.`
      );
    }
  }

  if (detectedConnectors.length < 2) {
    feedbackBullets.push(
      `Add stronger ${level} discourse markers (e.g., ${CONNECTOR_BANK[level].slice(0, 4).join(', ')}) to link ideas smoothly.`
    );
  } else {
    feedbackBullets.push(`Cohesive markers detected: ${detectedConnectors.slice(0, 5).join(', ')}.`);
  }

  if (detectedLevelStructures.length > 0) {
    feedbackBullets.push(`${level} grammar features spotted: ${detectedLevelStructures.join(', ')}.`);
  } else {
    feedbackBullets.push(
      `Try incorporating target ${level} structures (${spec.expectedStructures.slice(0, 2).join('; ')}).`
    );
  }

  return {
    wordCount,
    wordCountStatus,
    paragraphCount,
    hasExpectedFormatting,
    coveredCheckpointIds,
    missedCheckpointIds,
    detectedConnectors,
    detectedLevelStructures,
    lexicalDiversityRatio,
    autoScoreOutOf20,
    suggestedRubric,
    feedbackBullets,
  };
}

/**
 * Combines 50% automated diagnostic analysis (0..20) and 50% interactive 4-band rubric (0..20).
 */
export function combineWritingScore(
  autoEval: WritingAutoEvaluation,
  rubric: RubricBandScores
): { score: number; maxScore: 40; percent: number } {
  const rubricSum =
    clamp(rubric.taskFulfillment, 0, 5) +
    clamp(rubric.registerAndTone, 0, 5) +
    clamp(rubric.cohesionAndOrganization, 0, 5) +
    clamp(rubric.rangeAndAccuracy, 0, 5);
  const score = clamp(autoEval.autoScoreOutOf20 + rubricSum, 0, 40);
  return {
    score,
    maxScore: 40,
    percent: Math.round((score / 40) * 100),
  };
}
