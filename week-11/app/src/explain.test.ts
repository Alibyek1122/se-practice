import { describe, expect, test } from 'vitest';
import {
  explainAvailability,
  fallback,
  mockAdapter,
  type ExplainAdapter,
  type ExplainInput,
} from './explain';

function input(
  overrides: Partial<ExplainInput> = {}
): ExplainInput {
  return {
    roomLabel: 'Atlas 101',
    start: '14:00',
    end: '15:00',
    isAvailable: true,
    reasonCode: 'available',
    ...overrides,
  };
}

describe('explainAvailability — Week 11 cases', () => {
  test('E1 available: returns a generated explanation that agrees', async () => {
    const request = input();

    const result = await explainAvailability(
      request,
      mockAdapter,
      100
    );

    expect(result.explanation.toLowerCase()).toContain('available');
    expect(result.explanation.length).toBeLessThanOrEqual(280);
  });

  test('E2 overlap: contradictory model output is replaced by fallback', async () => {
    const request = input({
      isAvailable: false,
      reasonCode: 'overlap',
    });

    const contradictoryAdapter: ExplainAdapter = async () => ({
      explanation: 'The room is available.',
    });

    const result = await explainAvailability(
      request,
      contradictoryAdapter,
      100
    );

    expect(result).toEqual(fallback(request));
    expect(result.explanation.toLowerCase()).toContain('overlap');
  });

  test('E3 blocked room: explanation agrees with room_blocked', async () => {
    const request = input({
      isAvailable: false,
      reasonCode: 'room_blocked',
    });

    const result = await explainAvailability(
      request,
      mockAdapter,
      100
    );

    expect(result.explanation.toLowerCase()).toContain('blocked');
  });

  test('E4 invalid time: malformed time input is rejected', async () => {
    const request = input({
      start: '25:00',
      isAvailable: false,
      reasonCode: 'invalid_time',
    });

    await expect(
      explainAvailability(request, mockAdapter, 100)
    ).rejects.toThrow('Invalid time input');
  });

  test('E5 past time: explanation agrees with past_time', async () => {
    const request = input({
      isAvailable: false,
      reasonCode: 'past_time',
    });

    const result = await explainAvailability(
      request,
      mockAdapter,
      100
    );

    expect(result.explanation.toLowerCase()).toContain('past');
  });

  test('E6 empty input: empty room label is rejected', async () => {
    const request = input({
      roomLabel: '   ',
    });

    await expect(
      explainAvailability(request, mockAdapter, 100)
    ).rejects.toThrow('Invalid roomLabel');
  });

  test('E7 long input: room label over 60 characters is rejected', async () => {
    const request = input({
      roomLabel: 'A'.repeat(61),
    });

    await expect(
      explainAvailability(request, mockAdapter, 100)
    ).rejects.toThrow('Invalid roomLabel');
  });

  test('E8 F4: timeout returns the safe fallback', async () => {
    const request = input({
      isAvailable: false,
      reasonCode: 'overlap',
    });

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
    const request = input({
      isAvailable: false,
      reasonCode: 'room_blocked',
    });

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
});
