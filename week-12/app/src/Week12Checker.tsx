import { useMemo, useState } from 'react';
import {
  evaluateWeek12Availability,
  FIXED_BOOKINGS,
  ROOM_LABEL,
} from './week12Availability';
import { minutesToTime } from './week12Validation';

export default function Week12Checker() {
  const [start, setStart] = useState('11:30');
  const [duration, setDuration] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [now, setNow] = useState('09:00');

  const durationMinutes =
    duration.trim() === '' ? Number.NaN : Number(duration);

  const decision = useMemo(
    () =>
      evaluateWeek12Availability({
        start,
        durationMinutes,
        roomBlocked,
        now,
      }),
    [start, durationMinutes, roomBlocked, now]
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-3xl space-y-6">
        <header>
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            Smart Campus
          </p>
          <h1 className="mt-1 text-3xl font-bold">
            Room Availability Checker
          </h1>
          <p className="mt-2 text-slate-600">
            Week 12 code-based build · {ROOM_LABEL}
          </p>
        </header>

        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Fixed bookings</h2>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {FIXED_BOOKINGS.map((booking) => (
              <div
                key={booking.id}
                className="rounded-xl border bg-slate-50 p-3"
              >
                <div className="font-semibold">{booking.id}</div>
                <div className="text-sm text-slate-600">
                  {minutesToTime(booking.start)}–
                  {minutesToTime(booking.end)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Check availability</h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-sm font-medium">Start time</span>
              <input
                aria-label="Start time"
                type="time"
                value={start}
                onChange={(event) => setStart(event.target.value)}
                className="w-full rounded-lg border px-3 py-2"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">
                Duration (minutes)
              </span>
              <input
                aria-label="Duration minutes"
                type="number"
                step="1"
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
                className="w-full rounded-lg border px-3 py-2"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Current time</span>
              <input
                aria-label="Current time"
                type="time"
                value={now}
                onChange={(event) => setNow(event.target.value)}
                className="w-full rounded-lg border px-3 py-2"
              />
            </label>

            <label className="flex items-center gap-3 rounded-lg border px-3 py-2">
              <input
                aria-label="Room blocked"
                type="checkbox"
                checked={roomBlocked}
                onChange={(event) =>
                  setRoomBlocked(event.target.checked)
                }
              />
              <span className="text-sm font-medium">
                Room blocked
              </span>
            </label>
          </div>
        </section>

        <section
          aria-live="polite"
          className="rounded-2xl border bg-white p-5 shadow-sm"
        >
          <h2 className="text-lg font-semibold">Decision</h2>

          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-slate-500">isAvailable</dt>
              <dd className="font-semibold">
                {String(decision.isAvailable)}
              </dd>
            </div>

            <div>
              <dt className="text-sm text-slate-500">reasonCode</dt>
              <dd className="font-mono font-semibold">
                {decision.reasonCode}
              </dd>
            </div>
          </dl>

          <p className="mt-4 rounded-xl bg-slate-50 p-3">
            {decision.message}
          </p>
        </section>
      </div>
    </main>
  );
}
