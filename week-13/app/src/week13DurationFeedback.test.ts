import { describe, expect, test } from 'vitest';
import { evaluateWeek12Availability } from './week12Availability';

describe('Week 13 duration feedback regression', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const result = evaluateWeek12Availability({
      start: '11:30',
      durationMinutes: 121,
      roomBlocked: false,
      now: '09:00',
    });

    expect(result.reasonCode).toBe('too_long');
    expect(result.message).toContain('120');
    expect(result.message).toContain('121');
    expect(result.message.toLowerCase()).toMatch(/choose|reduce|split|less/);
  });
});
