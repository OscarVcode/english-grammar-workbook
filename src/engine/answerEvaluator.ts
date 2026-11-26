import type { EvaluationResult, ExerciseItem, ExerciseType } from '../types/workbook';

const TWO_WORD_CONTRACTIONS = new Set([
  "aren't",
  "couldn't",
  "didn't",
  "doesn't",
  "don't",
  "hadn't",
  "hasn't",
  "haven't",
  "he'd",
  "he'll",
  "he's",
  "i'd",
  "i'll",
  "i'm",
  "i've",
  "isn't",
  "it'd",
  "it'll",
  "it's",
  "let's",
  "mightn't",
  "mustn't",
  "needn't",
  "shan't",
  "she'd",
  "she'll",
  "she's",
  "shouldn't",
  "that'd",
  "that'll",
  "that's",
  "there'd",
  "there'll",
  "there's",
  "they'd",
  "they'll",
  "they're",
  "they've",
  "wasn't",
  "we'd",
  "we'll",
  "we're",
  "we've",
  "weren't",
  "what'd",
  "what'll",
  "what's",
  "who'd",
  "who'll",
  "who's",
  "won't",
  "wouldn't",
  "you'd",
  "you'll",
  "you're",
  "you've",
  "daren't",
  "oughtn't",
]);

const ERROR_CORRECTION_OK_TOKENS = new Set(['ok', 'correct', 'right', 'no error', 'no mistake', '✓']);

/**
 * Normalizes apostrophes, quotes, spacing, and terminal punctuation for forgiving comparison.
 */
export function normalizeAnswer(input: string, caseSensitive = false): string {
  let cleaned = input
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip trailing sentence punctuation unless the answer is just a symbol
  if (cleaned.length > 1) {
    cleaned = cleaned.replace(/[.!?]+$/g, '').trim();
  }

  // Normalize spacing around internal commas/apostrophes
  cleaned = cleaned.replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').trim();

  return caseSensitive ? cleaned : cleaned.toLowerCase();
}

/**
 * Counts words using Cambridge Use of English Part 4 rules:
 * - "can't" and "cannot" count as 1 word
 * - Other verb/negation contractions ("don't", "hadn't", "I've", "it's") count as 2 words
 * - Hyphenated compounds ("well-known") count as 1 word
 */
export function countCambridgeWords(rawInput: string): number {
  const normalized = rawInput
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  if (!normalized) return 0;

  const tokens = normalized.split(' ').filter(Boolean);
  let total = 0;

  for (const token of tokens) {
    const bare = token.replace(/^[,.;:!?()"']+|[,.;:!?()"']+$/g, '').toLowerCase();
    if (!bare) continue;
    if (bare === "can't" || bare === 'cannot') {
      total += 1;
    } else if (TWO_WORD_CONTRACTIONS.has(bare)) {
      total += 2;
    } else {
      total += 1;
    }
  }

  return total;
}

/**
 * Expands top-level " / ", brace groups "{a|b}", and parenthetical optionals "(that)".
 */
export function expandPattern(pattern: string): string[] {
  const topAlternatives = splitTopLevelSlash(pattern);
  const results = new Set<string>();

  for (const alt of topAlternatives) {
    for (const expanded of expandBracesAndOptionals(alt)) {
      const trimmed = expanded.replace(/\s+/g, ' ').trim();
      if (trimmed) results.add(trimmed);
    }
  }

  return Array.from(results);
}

function splitTopLevelSlash(text: string): string[] {
  const parts: string[] = [];
  let current = '';
  let braceDepth = 0;
  let parenDepth = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);

    if (
      braceDepth === 0 &&
      parenDepth === 0 &&
      text.slice(i, i + 3) === ' / '
    ) {
      parts.push(current.trim());
      current = '';
      i += 2;
      continue;
    }
    current += ch;
  }

  if (current.trim()) parts.push(current.trim());
  return parts;
}

function expandBracesAndOptionals(input: string): string[] {
  const braceMatch = input.match(/\{([^{}]+)\}/);
  if (braceMatch && braceMatch.index !== undefined) {
    const before = input.slice(0, braceMatch.index);
    const after = input.slice(braceMatch.index + braceMatch[0].length);
    const options = braceMatch[1].split('|');
    const out: string[] = [];
    for (const opt of options) {
      out.push(...expandBracesAndOptionals(`${before}${opt}${after}`));
    }
    return out;
  }

  const parenMatch = input.match(/\(([^()]+)\)/);
  if (parenMatch && parenMatch.index !== undefined) {
    const before = input.slice(0, parenMatch.index);
    const after = input.slice(parenMatch.index + parenMatch[0].length);
    const inside = parenMatch[1];
    return [
      ...expandBracesAndOptionals(`${before}${inside}${after}`),
      ...expandBracesAndOptionals(`${before}${after}`),
    ];
  }

  return [input];
}

function containsExactKeyword(rawAnswer: string, keyWord: string): boolean {
  const escaped = keyWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b${escaped}\\b`, 'i');
  return regex.test(rawAnswer.replace(/[’‘`]/g, "'"));
}

function expandAcceptedSet(patterns: string[], caseSensitive: boolean): Set<string> {
  const set = new Set<string>();
  for (const pat of patterns) {
    for (const expanded of expandPattern(pat)) {
      const norm = normalizeAnswer(expanded, caseSensitive);
      if (norm) set.add(norm);
    }
  }
  return set;
}

export function getCanonicalDisplay(item: ExerciseItem): string {
  if (item.isSentenceCorrect) return 'OK (sentence is already correct)';
  const first = item.acceptedAnswers[0] ?? '';
  const expanded = expandPattern(first);
  if (expanded.length <= 1) return expanded[0] ?? first;
  if (expanded.length === 2) return `${expanded[0]} / ${expanded[1]}`;
  return `${expanded[0]} / ${expanded[1]} (+${expanded.length - 2} more)`;
}

export function evaluateAnswer(
  item: ExerciseItem,
  rawUserAnswer: string,
  exerciseType: ExerciseType
): EvaluationResult {
  const maxScore = exerciseType === 'key_word_transformation' ? 2 : 1;
  const canonicalDisplay = getCanonicalDisplay(item);
  const trimmed = rawUserAnswer.trim();

  if (!trimmed) {
    return {
      isCorrect: false,
      score: 0,
      maxScore,
      status: 'empty',
      canonicalDisplay,
      feedbackMessage: 'Enter an answer before checking.',
    };
  }

  const caseSensitive = Boolean(item.caseSensitive);
  const normalizedUser = normalizeAnswer(trimmed, caseSensitive);

  if (exerciseType === 'error_correction' && item.isSentenceCorrect) {
    const isOk = ERROR_CORRECTION_OK_TOKENS.has(normalizedUser.toLowerCase());
    return {
      isCorrect: isOk,
      score: isOk ? 1 : 0,
      maxScore: 1,
      status: isOk ? 'correct' : 'incorrect',
      canonicalDisplay,
      feedbackMessage: isOk
        ? 'Correct — this sentence has no grammatical error.'
        : 'This sentence is already grammatically correct (OK).',
    };
  }

  const acceptedSet = expandAcceptedSet(item.acceptedAnswers, caseSensitive);

  if (exerciseType === 'key_word_transformation') {
    const wordCount = countCambridgeWords(trimmed);

    if (item.keyWord && !containsExactKeyword(trimmed, item.keyWord)) {
      return {
        isCorrect: false,
        score: 0,
        maxScore: 2,
        status: 'incorrect',
        canonicalDisplay,
        wordCount,
        feedbackMessage: `You must include the exact key word "${item.keyWord}" without changing its form.`,
      };
    }

    if (
      typeof item.minWords === 'number' &&
      typeof item.maxWords === 'number' &&
      (wordCount < item.minWords || wordCount > item.maxWords)
    ) {
      return {
        isCorrect: false,
        score: 0,
        maxScore: 2,
        status: 'incorrect',
        canonicalDisplay,
        wordCount,
        feedbackMessage: `Your answer has ${wordCount} word${wordCount === 1 ? '' : 's'} (Cambridge count), outside the ${item.minWords}–${item.maxWords} word limit.`,
      };
    }

    if (acceptedSet.has(normalizedUser)) {
      return {
        isCorrect: true,
        score: 2,
        maxScore: 2,
        status: 'correct',
        canonicalDisplay,
        wordCount,
        feedbackMessage: 'Full marks (2/2)!',
      };
    }

    if (item.partialMatchClauses) {
      const [prefixPatterns, suffixPatterns] = item.partialMatchClauses;
      const prefixes = Array.from(expandAcceptedSet(prefixPatterns, caseSensitive));
      const suffixes = Array.from(expandAcceptedSet(suffixPatterns, caseSensitive));

      const hasPrefix = prefixes.some((p) => normalizedUser.startsWith(p));
      const hasSuffix = suffixes.some((s) => normalizedUser.endsWith(s));

      if (hasPrefix || hasSuffix) {
        return {
          isCorrect: false,
          score: 1,
          maxScore: 2,
          status: 'partial',
          canonicalDisplay,
          wordCount,
          feedbackMessage: 'Partial credit (1/2) — one half of the target structure is accurate.',
        };
      }
    }

    return {
      isCorrect: false,
      score: 0,
      maxScore: 2,
      status: 'incorrect',
      canonicalDisplay,
      wordCount,
      feedbackMessage: 'Not quite — compare your structure carefully with the model answer.',
    };
  }

  const isCorrect = acceptedSet.has(normalizedUser);
  return {
    isCorrect,
    score: isCorrect ? 1 : 0,
    maxScore: 1,
    status: isCorrect ? 'correct' : 'incorrect',
    canonicalDisplay,
    feedbackMessage: isCorrect ? 'Correct!' : 'Incorrect — review the explanation below.',
  };
}
