import type { AvailabilityReason } from './booking';

export interface ExplainInput {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
}

export interface ExplainOutput {
  explanation: string;
}

export type ExplainAdapter = (
  input: ExplainInput
) => Promise<ExplainOutput>;

const REASON_CODES: AvailabilityReason[] = [
  'available',
  'invalid_time',
  'past_time',
  'too_long',
  'room_blocked',
  'overlap',
];

function validTime(value: string): boolean {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value);
  return match !== null;
}

function validateInput(input: ExplainInput): void {
  const roomLabel = input.roomLabel.trim();

  if (roomLabel.length < 1 || roomLabel.length > 60) {
    throw new Error('Invalid roomLabel');
  }

  if (!validTime(input.start) || !validTime(input.end)) {
    throw new Error('Invalid time input');
  }

  if (typeof input.isAvailable !== 'boolean') {
    throw new Error('Invalid isAvailable');
  }

  if (!REASON_CODES.includes(input.reasonCode)) {
    throw new Error('Invalid reasonCode');
  }

  if (
    (input.isAvailable && input.reasonCode !== 'available') ||
    (!input.isAvailable && input.reasonCode === 'available')
  ) {
    throw new Error('Availability and reasonCode disagree');
  }
}

export function fallback(input: ExplainInput): ExplainOutput {
  switch (input.reasonCode) {
    case 'available':
      return {
        explanation: `${input.roomLabel} is available for ${input.start}–${input.end}.`,
      };

    case 'invalid_time':
      return {
        explanation:
          'The requested time is invalid. Check the start and end times.',
      };

    case 'past_time':
      return {
        explanation:
          'The requested start time is not in the future. Choose a later time.',
      };

    case 'too_long':
      return {
        explanation:
          'The request is longer than the 120-minute limit. Choose a shorter period.',
      };

    case 'room_blocked':
      return {
        explanation: `${input.roomLabel} is unavailable because the room is blocked.`,
      };

    case 'overlap':
      return {
        explanation: `${input.roomLabel} is unavailable because the requested time overlaps an existing booking.`,
      };
  }
}

function sentenceCount(text: string): number {
  const parts = text
    .trim()
    .split(/[.!?]+/)
    .map((part) => part.trim())
    .filter(Boolean);

  return parts.length;
}

function outputAgrees(
  explanation: string,
  isAvailable: boolean
): boolean {
  const text = explanation.toLowerCase();

  const positiveClaim =
    /\b(?:room|it|slot|request)\s+(?:is|remains|looks)\s+available\b/i.test(
      text
    );

  const negativeClaim =
    /\bunavailable\b|\bnot available\b|\bblocked\b|\boverlap(?:s|ped|ping)?\b|\bcannot be booked\b|\bcan't be booked\b/i.test(
      text
    );

  if (isAvailable) {
    return !negativeClaim;
  }

  return !positiveClaim;
}

function usesOnlyAllowedFacts(
  explanation: string,
  input: ExplainInput
): boolean {
  const allowed = new Set([
    'the', 'a', 'an', 'is', 'are', 'for', 'from', 'to', 'because',
    'requested', 'request', 'room', 'slot', 'booking', 'existing',
    'time', 'times', 'available', 'unavailable', 'blocked',
    'overlap', 'overlaps', 'overlapping', 'with', 'no', 'conflict',
    'conflicts', 'deterministic', 'checker', 'found', 'this',
    'satisfies', 'all', 'rules', 'can', 'cannot', 'be', 'booked',
    'in', 'past', 'future', 'choose', 'later', 'invalid', 'check',
    'start', 'end', 'exceeds', 'minute', 'minutes', 'limit',
    'longer', 'than', 'shorter', 'period', '120',
  ]);

  const supplied = `${input.roomLabel} ${input.start} ${input.end}`
    .toLowerCase()
    .match(/[a-z0-9:]+/g) ?? [];

  supplied.forEach((token) => allowed.add(token));

  const outputTokens =
    explanation.toLowerCase().match(/[a-z0-9:]+/g) ?? [];

  return outputTokens.every((token) => allowed.has(token));
}

function validateOutput(
  output: ExplainOutput,
  input: ExplainInput
): boolean {
  if (
    !output ||
    typeof output.explanation !== 'string'
  ) {
    return false;
  }

  const explanation = output.explanation.trim();

  if (
    explanation.length === 0 ||
    explanation.length > 280 ||
    sentenceCount(explanation) > 2
  ) {
    return false;
  }

  if (!outputAgrees(explanation, input.isAvailable)) {
    return false;
  }

  if (!usesOnlyAllowedFacts(explanation, input)) {
    return false;
  }

  const mentionedTimes =
    explanation.match(/\b(?:[01]\d|2[0-3]):[0-5]\d\b/g) ?? [];

  if (
    mentionedTimes.some(
      (time) => time !== input.start && time !== input.end
    )
  ) {
    return false;
  }

  return true;
}

export const mockAdapter: ExplainAdapter = async (
  input
): Promise<ExplainOutput> => {
  switch (input.reasonCode) {
    case 'available':
      return {
        explanation: `${input.roomLabel} is available for ${input.start}–${input.end}. The deterministic checker found no conflict.`,
      };

    case 'invalid_time':
      return {
        explanation:
          'The requested time is invalid. Check the start and end times.',
      };

    case 'past_time':
      return {
        explanation:
          'The requested start time is in the past. Choose a later time.',
      };

    case 'too_long':
      return {
        explanation:
          'The request exceeds the 120-minute booking limit.',
      };

    case 'room_blocked':
      return {
        explanation: `${input.roomLabel} is unavailable because the room is blocked.`,
      };

    case 'overlap':
      return {
        explanation: `${input.roomLabel} is unavailable because the requested time overlaps an existing booking.`,
      };
  }
};

function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Explanation timeout'));
    }, timeoutMs);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

export async function explainAvailability(
  input: ExplainInput,
  adapter: ExplainAdapter,
  timeoutMs: number
): Promise<ExplainOutput> {
  validateInput(input);

  try {
    const output = await withTimeout(
      adapter(input),
      timeoutMs
    );

    if (!validateOutput(output, input)) {
      return fallback(input);
    }

    return {
      explanation: output.explanation.trim(),
    };
  } catch {
    return fallback(input);
  }
}
