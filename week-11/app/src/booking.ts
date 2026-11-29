import {
  availabilityViolations,
  type AvailabilityViolation,
} from './availabilityRules';

export type AvailabilityReason =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export interface CanBookInput {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}

function violationToReason(
  violation: AvailabilityViolation
): AvailabilityReason {
  switch (violation) {
    case 'invalid-number':
    case 'start-before-day':
    case 'end-after-day':
    case 'invalid-order':
      return 'invalid_time';

    case 'not-future':
      return 'past_time';

    case 'too-long':
      return 'too_long';

    case 'blocked':
      return 'room_blocked';

    case 'overlap':
      return 'overlap';
  }
}

export function availabilityReason(
  input: CanBookInput
): AvailabilityReason {
  const violations = availabilityViolations(input);

  if (violations.length === 0) {
    return 'available';
  }

  return violationToReason(violations[0]);
}

export function canBook(input: CanBookInput): boolean {
  return availabilityReason(input) === 'available';
}
