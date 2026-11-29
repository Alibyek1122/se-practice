import { describe, expect, test } from 'vitest';
import {
  explainAvailability,
  fallback,
  mockAdapter,
  type ExplainAdapter,
  type ExplainInput,
} from './explain';
import { availabilityReason, canBook } from './booking';

function makeExplainInput({
  roomLabel = 'Atlas 101',
  start,
  end,
  now,
  blocked = false,
  bookings = [],
}: {
  roomLabel?: string;
  start: string;
  end: string;
  now: number;
  blocked?: boolean;
  bookings?: { start: number; end: number }[];
}): ExplainInput {
  const toMinutes = (value: string) => {
    const [h, m] = value.split(':').map(Number);
    return h * 60 + m;
  };

  const bookingInput = {
    start: toMinutes(start),
    end: toMinutes(end),
    now,
    blocked,
    bookings,
  };

  return {
    roomLabel,
    start,
    end,
    isAvailable: canBook(bookingInput),
    reasonCode: availabilityReason(bookingInput),
  };
}

describe('explainAvailability — Week 11 cases', () => {
  test('E1 available: fixed scenario returns available explanation', async () => {
    const request = makeExplainInput({
      start: '11:00',
      end: '12:00',
      now: 9 * 60,
      bookings: [{ start: 10 * 60, end: 11 * 60 }],
    });

    expect(request.isAvailable).toBe(true);
    expect(request.reasonCode).toBe('available');

    const result = await explainAvailability(request, mockAdapter, 100);

    expect(result.explanation.toLowerCase()).toContain('available');
  });

  test('E2 overlap: fixed scenario returns overlap explanation', async () => {
    const request = makeExplainInput({
      start: '10:30',
      end: '11:30',
      now: 9 * 60,
      bookings: [{ start: 10 * 60, end: 11 * 60 }],
    });

    expect(request.isAvailable).toBe(false);
    expect(request.reasonCode).toBe('overlap');

    const result = await explainAvailability(request, mockAdapter, 100);

    expect(result.explanation.toLowerCase()).toContain('overlap');
  });

  test('E3 blocked: fixed scenario returns room_blocked explanation', async () => {
    const request = makeExplainInput({
      start: '11:00',
      end: '12:00',
      now: 9 * 60,
      blocked: true,
    });

    expect(request.isAvailable).toBe(false);
    expect(request.reasonCode).toBe('room_blocked');

    const result = await explainAvailability(request, mockAdapter, 100);

    expect(result.explanation.toLowerCase()).toContain('blocked');
  });

  test('E4 invalid time: reversed interval returns invalid_time', async () => {
    const request = makeExplainInput({
      start: '12:30',
      end: '12:00',
      now: 9 * 60,
    });

    expect(request.isAvailable).toBe(false);
    expect(request.reasonCode).toBe('invalid_time');

    const result = await explainAvailability(request, mockAdapter, 100);

    expect(result.explanation.toLowerCase()).toContain('invalid');
  });

  test('E5 past time: fixed scenario returns past_time', async () => {
    const request = makeExplainInput({
      start: '08:00',
      end: '08:30',
      now: 9 * 60,
    });

    expect(request.isAvailable).toBe(false);
    expect(request.reasonCode).toBe('past_time');

    const result = await explainAvailability(request, mockAdapter, 100);

    expect(result.explanation.toLowerCase()).toContain('past');
  });

  test('E6 empty input: blank room label is rejected before adapter call', async () => {
    let called = false;

    const adapter: ExplainAdapter = async () => {
      called = true;
      return { explanation: 'Should not run.' };
    };

    const request: ExplainInput = {
      roomLabel: '   ',
      start: '14:00',
      end: '15:00',
      isAvailable: true,
      reasonCode: 'available',
    };

    await expect(
      explainAvailability(request, adapter, 100)
    ).rejects.toThrow('Invalid roomLabel');

    expect(called).toBe(false);
  });

  test('E7 long input: 500-character room label is rejected', async () => {
    const request: ExplainInput = {
      roomLabel: 'A'.repeat(500),
      start: '14:00',
      end: '15:00',
      isAvailable: true,
      reasonCode: 'available',
    };

    await expect(
      explainAvailability(request, mockAdapter, 100)
    ).rejects.toThrow('Invalid roomLabel');
  });

  test('E8 F4: timeout returns the safe fallback', async () => {
    const request: ExplainInput = {
      roomLabel: 'Atlas 101',
      start: '14:00',
      end: '15:00',
      isAvailable: false,
      reasonCode: 'overlap',
    };

    const hangingAdapter: ExplainAdapter = () =>
      new Promise(() => {});

    const result = await explainAvailability(
      request,
      hangingAdapter,
      5
    );

    expect(result).toEqual(fallback(request));
  });

  test('E9 F4: simulated API failure returns the safe fallback', async () => {
    const request: ExplainInput = {
      roomLabel: 'Atlas 101',
      start: '14:00',
      end: '15:00',
      isAvailable: false,
      reasonCode: 'room_blocked',
    };

    const failingAdapter: ExplainAdapter = async () => {
      throw new Error('Simulated API failure');
    };

    const result = await explainAvailability(
      request,
      failingAdapter,
      100
    );

    expect(result).toEqual(fallback(request));
  });

  test('V1 F2: invented booking detail is rejected and fallback is used', async () => {
    const request: ExplainInput = {
      roomLabel: 'Atlas 101',
      start: '14:00',
      end: '15:00',
      isAvailable: false,
      reasonCode: 'overlap',
    };

    const inventedAdapter: ExplainAdapter = async () => ({
      explanation:
        'Atlas 101 is unavailable because Alice reserved it for a private meeting.',
    });

    const result = await explainAvailability(
      request,
      inventedAdapter,
      100
    );

    expect(result).toEqual(fallback(request));
  });
});
