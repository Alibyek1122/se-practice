import { describe, expect, test } from 'vitest';
import {
  evaluateWeek12Availability,
  FIXED_BOOKINGS,
} from './week12Availability';

const NOW = '09:00';

function check(
  start: string,
  durationMinutes: number,
  roomBlocked = false
) {
  return evaluateWeek12Availability({
    start,
    durationMinutes,
    roomBlocked,
    now: NOW,
  });
}

describe('Week 12 common contract T1-T8', () => {
  test('T1 available: 11:30 for 60 minutes', () => {
    expect(check('11:30', 60)).toMatchObject({
      isAvailable: true,
      reasonCode: 'available',
    });
  });

  test('T2 overlap: 10:30 for 60 minutes overlaps B1', () => {
    expect(check('10:30', 60)).toMatchObject({
      isAvailable: false,
      reasonCode: 'overlap',
    });
  });

  test('T3 room_blocked: blocked room is unavailable', () => {
    expect(check('11:30', 60, true)).toMatchObject({
      isAvailable: false,
      reasonCode: 'room_blocked',
    });
  });

  test('T4 invalid_time: zero-minute duration', () => {
    expect(check('11:30', 0)).toMatchObject({
      isAvailable: false,
      reasonCode: 'invalid_time',
    });
  });

  test('T5 too_long: 121-minute duration', () => {
    expect(check('11:30', 121)).toMatchObject({
      isAvailable: false,
      reasonCode: 'too_long',
    });
  });

  test('T6 past_time: 08:00 is not after 09:00', () => {
    expect(check('08:00', 30)).toMatchObject({
      isAvailable: false,
      reasonCode: 'past_time',
    });
  });

  test('T7 available: 13:00-14:00 only touches B2', () => {
    expect(check('13:00', 60)).toMatchObject({
      isAvailable: true,
      reasonCode: 'available',
    });
  });

  test('T8 fixed bookings remain unchanged after T1-T7', () => {
    const before = FIXED_BOOKINGS.map((booking) => ({ ...booking }));

    check('11:30', 60);
    check('10:30', 60);
    check('11:30', 60, true);
    check('11:30', 0);
    check('11:30', 121);
    check('08:00', 30);
    check('13:00', 60);

    expect(FIXED_BOOKINGS).toEqual(before);
    expect(FIXED_BOOKINGS).toEqual([
      { id: 'B1', start: 600, end: 660 },
      { id: 'B2', start: 840, end: 900 },
    ]);
  });
});
