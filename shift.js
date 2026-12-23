'use strict';
/*
 * الورديات المتغيرة (ورادي) — rotating shifts.
 *
 * The rule: whatever a person picks is their shift for the week they picked it in,
 * and it moves one step every Saturday after that.
 * So the anchor is the pick itself, not a fixed start date.
 *
 * Week boundaries are Saturday 00:00 Africa/Cairo. Egypt is UTC+2 in the winter
 * months the rotation runs in (December/January); a fixed +02:00 offset is used so
 * the boundary is stable and does not depend on the host timezone.
 */
const WEEK_MS = 7 * 24 * 3600 * 1000;
const CAIRO_OFFSET_MS = 2 * 3600 * 1000;

/* the most recent Saturday 00:00 (Cairo) at or before ts (ms) */
function weekStart(ts) {
  const local = ts + CAIRO_OFFSET_MS;          // shift so that UTC midnight == Cairo midnight
  const day = 24 * 3600 * 1000;
  const dow = new Date(local).getUTCDay();     // 0=Sun … 6=Sat
  const back = (dow + 1) % 7;                  // days since the last Saturday
  const midnight = Math.floor(local / day) * day;
  return midnight - back * day - CAIRO_OFFSET_MS;
}

/* one step forward, wrapping 1→2→3→1 */
function shiftAt(picked, steps) {
  return ((picked - 1 + steps) % 3 + 3) % 3 + 1;
}

function validShift(n) { return n === 1 || n === 2 || n === 3; }

/*
 * What a rider's record shows at a given moment.
 *   picked   the shift stored on the record (0 = لسه ما اختارش)
 *   pickedAt the timestamp the pick (or the last admin change) was made
 *   now      the shift that applies in the current week
 *   next     the shift that applies in the following week
 *   steps    how many Saturdays have passed since the pick (0 for a fixed employee)
 *   fixed    true for a ثابت employee: the shift never moves
 */
function shiftInfo(r, nowMs) {
  const now = (typeof nowMs === 'number') ? nowMs : Date.now();
  const picked = (r && validShift(r.shift)) ? r.shift : 0;
  const atMs = r && r.shiftPickedAt ? Date.parse(r.shiftPickedAt) : NaN;
  /* A fixed (ثابت) employee writes his shift once and it never moves.
     A rotating (ورادي) employee's pick is anchored to the week it was made in. */
  const fixed = !!(r && r.kind === 'fixed');
  if (!picked) return { picked: 0, pickedAt: '', now: 0, next: 0, steps: 0, week: weekStart(now), fixed: fixed };
  /* a pick with no usable timestamp is treated as made in the current week */
  const base = isNaN(atMs) ? weekStart(now) : weekStart(atMs);
  const steps = fixed ? 0 : Math.round((weekStart(now) - base) / WEEK_MS);
  return {
    picked: picked,
    pickedAt: r.shiftPickedAt || '',
    now: shiftAt(picked, steps),
    next: shiftAt(picked, steps + (fixed ? 0 : 1)),
    steps: steps,
    week: weekStart(now),
    fixed: fixed
  };
}

module.exports = { WEEK_MS, CAIRO_OFFSET_MS, weekStart, shiftAt, shiftInfo, validShift };
