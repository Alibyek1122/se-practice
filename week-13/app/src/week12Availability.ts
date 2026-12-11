import {
  minutesToTime,
  validateWeek12Input,
  type Week12RequestInput,
} from './week12Validation';

export type Week12ReasonCode =
  | 'available'
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap';

export interface FixedBooking {
  id: 'B1' | 'B2';
  start: number;
  end: number;
}

export interface Week12Decision {
  isAvailable: boolean;
  reasonCode: Week12ReasonCode;
  message: string;
}

export const ROOM_LABEL = 'Room A-101';

export const FIXED_BOOKINGS: ReadonlyArray<Readonly<FixedBooking>> =
  Object.freeze([
    Object.freeze({ id: 'B1' as const, start: 600, end: 660 }),
    Object.freeze({ id: 'B2' as const, start: 840, end: 900 }),
  ]);

function unavailable(
  reasonCode: Exclude<Week12ReasonCode, 'available'>,
  message: string
): Week12Decision {
  return {
    isAvailable: false,
    reasonCode,
    message,
  };
}

export function evaluateWeek12Availability(
  input: Week12RequestInput,
  bookings: ReadonlyArray<Readonly<FixedBooking>> = FIXED_BOOKINGS
): Week12Decision {
  // Rule 1 — invalid_time
  const validation = validateWeek12Input(input);

  if (!validation.ok) {
    return unavailable(validation.reasonCode, validation.message);
  }

  const {
    startMinutes,
    endMinutes,
    nowMinutes,
    durationMinutes,
    roomBlocked,
  } = validation.value;

  // Rule 2 — past_time
  if (startMinutes <= nowMinutes) {
    return unavailable(
      'past_time',
      'Choose a start time later than now.'
    );
  }

  // Rule 3 — too_long
  if (durationMinutes > 120) {
    return unavailable(
      'too_long',
      `${durationMinutes} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.`
    );
  }

  // Rule 4 — room_blocked
  if (roomBlocked) {
    return unavailable(
      'room_blocked',
      `${ROOM_LABEL} is blocked.`
    );
  }

  // Rule 5 — overlap
  const overlappingBooking = bookings.find(
    (booking) =>
      startMinutes < booking.end && endMinutes > booking.start
  );

  if (overlappingBooking) {
    return unavailable(
      'overlap',
      `Overlaps ${overlappingBooking.id} ${minutesToTime(
        overlappingBooking.start
      )}-${minutesToTime(overlappingBooking.end)}.`
    );
  }

  // Rule 6 — available
  return {
    isAvailable: true,
    reasonCode: 'available',
    message: `${ROOM_LABEL} is available ${minutesToTime(
      startMinutes
    )}-${minutesToTime(endMinutes)}.`,
  };
}
