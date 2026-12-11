export interface Week12RequestInput {
  start: string;
  durationMinutes: number;
  roomBlocked: boolean;
  now: string;
}

export interface ValidatedWeek12Input {
  startMinutes: number;
  endMinutes: number;
  nowMinutes: number;
  durationMinutes: number;
  roomBlocked: boolean;
}

export type ValidationResult =
  | { ok: true; value: ValidatedWeek12Input }
  | { ok: false; reasonCode: 'invalid_time'; message: string };

export function timeToMinutes(value: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value.trim());

  if (!match) {
    return null;
  }

  return Number(match[1]) * 60 + Number(match[2]);
}

export function minutesToTime(value: number): string {
  const hours = Math.floor(value / 60);
  const minutes = value % 60;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

export function validateWeek12Input(
  input: Week12RequestInput
): ValidationResult {
  const startMinutes = timeToMinutes(input.start);
  const nowMinutes = timeToMinutes(input.now);

  if (startMinutes === null || nowMinutes === null) {
    return {
      ok: false,
      reasonCode: 'invalid_time',
      message: 'Enter valid start and current times in HH:MM format.',
    };
  }

  if (
    !Number.isInteger(input.durationMinutes) ||
    input.durationMinutes <= 0
  ) {
    return {
      ok: false,
      reasonCode: 'invalid_time',
      message: 'Enter a positive whole-number duration.',
    };
  }

  const endMinutes = startMinutes + input.durationMinutes;

  if (endMinutes > 1440) {
    return {
      ok: false,
      reasonCode: 'invalid_time',
      message: 'The booking must finish before the end of the day.',
    };
  }

  return {
    ok: true,
    value: {
      startMinutes,
      endMinutes,
      nowMinutes,
      durationMinutes: input.durationMinutes,
      roomBlocked: input.roomBlocked,
    },
  };
}
