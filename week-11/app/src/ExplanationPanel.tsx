import { useEffect, useState } from 'react';
import { availabilityReason, canBook } from './booking';
import {
  explainAvailability,
  mockAdapter,
  type ExplainAdapter,
} from './explain';

type BookingInterval = {
  start: number;
  end: number;
};

type Props = {
  roomLabel: string;
  start: string;
  end: string;
  startMinutes: number | null;
  endMinutes: number | null;
  nowMinutes: number;
  blocked: boolean;
  bookings: BookingInterval[];
};

export default function ExplanationPanel({
  roomLabel,
  start,
  end,
  startMinutes,
  endMinutes,
  nowMinutes,
  blocked,
  bookings,
}: Props) {
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    setExplanation('');
    setUsedFallback(false);
  }, [
    roomLabel,
    start,
    end,
    startMinutes,
    endMinutes,
    nowMinutes,
    blocked,
    bookings,
  ]);

  async function handleExplain() {
    if (startMinutes === null || endMinutes === null) {
      return;
    }

    const request = {
      start: startMinutes,
      end: endMinutes,
      now: nowMinutes,
      blocked,
      bookings,
    };

    const isAvailable = canBook(request);
    const reasonCode = availabilityReason(request);

    const failingAdapter: ExplainAdapter = async () => {
      throw new Error('Simulated adapter failure');
    };

    const adapter = simulateFailure ? failingAdapter : mockAdapter;

    setLoading(true);

    const result = await explainAvailability(
      {
        roomLabel,
        start,
        end,
        isAvailable,
        reasonCode,
      },
      adapter,
      300
    );

    setExplanation(result.explanation);
    setUsedFallback(simulateFailure);
    setLoading(false);
  }

  return (
    <div className="rounded-xl border border-violet-200 bg-violet-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-violet-900">
            Generated explanation
          </p>
          <p className="text-xs text-violet-700">
            Optional explanation only — the deterministic checker decides availability.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExplain}
          disabled={loading || startMinutes === null || endMinutes === null}
          className="rounded-lg bg-violet-700 px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Explaining...' : 'Explain availability'}
        </button>
      </div>

      <label className="mt-3 flex items-center gap-2 text-xs text-violet-800">
        <input
          type="checkbox"
          checked={simulateFailure}
          onChange={(event) => setSimulateFailure(event.target.checked)}
        />
        Simulate explanation failure
      </label>

      {explanation && (
        <div className="mt-4 rounded-lg bg-white p-3 text-sm text-slate-700">
          {usedFallback && (
            <p className="mb-1 text-xs font-semibold text-amber-700">
              Safe fallback used
            </p>
          )}
          <p>{explanation}</p>
        </div>
      )}
    </div>
  );
}
