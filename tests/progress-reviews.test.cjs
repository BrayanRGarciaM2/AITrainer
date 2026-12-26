'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('../progress-reviews.js');
const engine = require('../progression-engine.js');
const plan = require('./plan-fixture.cjs')();
const clone = value => JSON.parse(JSON.stringify(value));

function workout(id, date = '2026-12-24', options = {}) {
  return {
    id, routine: 'Superior B', performedOn: date,
    source: { spreadsheetId: plan.source.spreadsheetId, templateSessionId: 'S006' },
    startedAt: date + 'T16:00:00Z', finishedAt: date + 'T17:00:00Z',
    savedAt: date + 'T17:00:01Z',
    sets: [{ id: 'row-109', exercise: 'Remo unilateral apoyado', side: 'Izquierdo', number: 1, loadType: 'single', unit: 'reps', weightKg: 10, count: 10, rir: 3 }],
    skippedSets: [], ...options
  };
}

function checkin(id = 'review-1', date = '2026-12-20', fields = {}) {
  return {
    id, performedOn: date, createdAt: date + 'T19:00:00Z', sessionIds: ['sheet:S005'],
    weightKg: null, waistCm: null, energy: null, notes: 'Punto de partida registrado.', ...fields
  };
}

function store(workouts = [], progress = { checkins: [checkin()] }, extra = {}) {
  return { workouts, progress, progressionDecisions: {}, ...extra };
}

test('progress defaults, backward migration and normalization preserve original data', () => {
  assert.deepEqual(reviews.normalizeProgress(), { reviewEverySessions: 8, checkins: [], restDays: [] });
  const source = { checkins: [checkin()], restDays: [] };
  const before = JSON.stringify(source), output = reviews.normalizeProgress(source);
  assert.equal(output.reviewEverySessions, 8);
  output.checkins[0].sessionIds.push('another-id');
  assert.equal(JSON.stringify(source), before);
  assert.throws(() => reviews.normalizeProgress({ checkins: false }), /lista/);
  assert.throws(() => reviews.normalizeProgress({ restDays: '' }), /lista/);
  for (const value of [0, 1, 6, 9, '8', NaN]) assert.throws(() => reviews.normalizeProgress({ reviewEverySessions: value }), /4, 8 o 12/);
});

test('checkins require an actual entry and reject invalid measurements and dates', () => {
  assert.throws(() => reviews.validateCheckin(checkin('r', '2026-12-20', { notes: ' ' })), /al menos/);
  const energyOnly = reviews.validateCheckin(checkin('r', '2026-12-20', { notes: '', energy: 3 }));
  assert.equal(energyOnly.weightKg, null);
  assert.equal(energyOnly.energy, 3);
  for (const fields of [{ weightKg: '85' }, { weightKg: 0 }, { weightKg: Infinity }, { waistCm: -5 }, { energy: 2.5 }, { energy: 6 }]) {
    assert.throws(() => reviews.validateCheckin(checkin('r', '2026-12-20', fields)), /número/);
  }
  assert.throws(() => reviews.validateCheckin(checkin('r', '2026-02-30')), /fecha/);
  assert.throws(() => reviews.validateCheckin(checkin('r', '2026-12-20', { createdAt: '2026-12-20' })), /fecha/);
  assert.throws(() => reviews.validateCheckin(checkin('r', '2026-12-20', { sessionIds: ['x', 'x'] })), /sesiones/);
});

test('initial review is optional and never changes the routine or fabricates a workout', () => {
  const data = store([], {}), before = JSON.stringify(data);
  const status = reviews.reviewStatus(plan, data);
  assert.equal(status.status, 'baseline');
  assert.equal(status.totalCount, 1);
  assert.equal(status.countSinceReview, 0);
  assert.deepEqual(status.countedSessionIds, ['sheet:S005']);
  assert.match(status.reason, /opcional/);
  assert.equal(engine.recommend(plan, data.workouts).routineId, 'superior-b');
  assert.equal(JSON.stringify(data), before);
});

test('review cadence counts completed sessions rather than elapsed calendar days', () => {
  const workouts = Array.from({ length: 8 }, (_, i) => workout('session-' + i, '2026-12-' + (21 + i)));
  const seven = reviews.reviewStatus(plan, store(workouts.slice(0, 7)));
  const eight = reviews.reviewStatus(plan, store(workouts));
  assert.equal(seven.status, 'countdown');
  assert.equal(seven.remaining, 1);
  assert.equal(eight.status, 'due');
  assert.equal(eight.countSinceReview, 8);
  const monthsLater = clone(plan);
  monthsLater.capturedAt = '2027-08-01T20:00:00Z';
  assert.deepEqual(reviews.reviewStatus(monthsLater, store(workouts.slice(0, 7))), seven);
});

test('changing cadence recomputes the notice without changing recorded reviews', () => {
  const workouts = Array.from({ length: 6 }, (_, i) => workout('session-' + i, '2026-12-' + (21 + i)));
  const data = store(workouts, { reviewEverySessions: 8, checkins: [checkin()] });
  assert.equal(reviews.reviewStatus(plan, data).remaining, 2);
  data.progress.reviewEverySessions = 4;
  assert.equal(reviews.reviewStatus(plan, data).status, 'due');
  data.progress.reviewEverySessions = 12;
  assert.equal(reviews.reviewStatus(plan, data).remaining, 6);
  assert.equal(data.progress.checkins.length, 1);
});

test('a newly imported older workout does not create a review that was not due', () => {
  const importedOlder = workout('old-import', '2026-12-19', { finishedAt: '2026-12-29T20:00:00Z' });
  const data = store([workout('new-session'), importedOlder]);
  const status = reviews.reviewStatus(plan, data);
  assert.equal(status.countSinceReview, 1);
  assert.deepEqual(status.pendingSessionIds, ['new-session']);
  assert.equal(status.totalCount, 3);
});

test('same-day time only counts a local session completed after the review', () => {
  const baseline = checkin('r', '2026-12-24');
  const after = workout('after', '2026-12-24', { finishedAt: '2026-12-24T20:00:00Z' });
  const data = store([after, workout('before')], { checkins: [baseline] });
  assert.deepEqual(reviews.reviewStatus(plan, data).pendingSessionIds, ['after']);
  const changedPlan = clone(plan);
  changedPlan.history.push({ ...changedPlan.history.at(-1), id: 'sheet:S099', sourceSessionId: 'S099', performedOn: '2026-12-24' });
  assert.deepEqual(reviews.reviewStatus(changedPlan, data).pendingSessionIds, ['after']);
});

test('drafts, unknown routines, partial keep and undecided partials do not count', () => {
  const entries = [
    workout('draft', '2026-12-24', { status: 'draft' }),
    workout('unknown', '2026-12-24', { routine: 'Caminar' }),
    workout('partial-keep', '2026-12-24', { skippedSets: [{ id: 'skipped' }] }),
    workout('partial-undecided', '2026-12-24', { skippedSets: [{ id: 'skipped' }] }),
    workout('partial-advance', '2026-12-24', { skippedSets: [{ id: 'skipped' }] }),
    workout('other-sheet', '2026-12-24', { source: { spreadsheetId: 'other' } })
  ];
  const data = store(entries, undefined, { progressionDecisions: { 'partial-keep': 'keep', 'partial-advance': 'advance' } });
  assert.deepEqual(reviews.reviewStatus(plan, data).pendingSessionIds, ['partial-advance']);
});

test('the progression engine prevents double counting linked Sheet and local sessions', () => {
  const sheetCopy = workout('copied-workout', '2026-12-18', {
    routine: 'Inferior A', source: { spreadsheetId: plan.source.spreadsheetId, sheetSessionId: 'S005' }
  });
  const a = workout('one');
  const status = reviews.reviewStatus(plan, store([sheetCopy, a, a]));
  assert.equal(status.totalCount, 2);
  assert.deepEqual(status.pendingSessionIds, ['one']);
});

test('createCheckin captures only sessions known as completed by the review date and time', () => {
  const earlier = workout('earlier', '2026-12-24');
  const later = workout('later', '2026-12-24', { finishedAt: '2026-12-24T21:00:00Z' });
  const future = workout('future', '2026-12-25');
  const data = store([earlier, later, future]);
  const before = JSON.stringify(data);
  const entry = reviews.createCheckin(plan, data, { performedOn: '2026-12-24', notes: 'Revisé mis registros.' }, { id: 'new-review', now: '2026-12-24T19:00:00Z' });
  assert.deepEqual(entry.sessionIds, ['sheet:S005', 'earlier']);
  assert.equal(entry.weightKg, null);
  assert.equal(JSON.stringify(data), before);
  const nextProgress = reviews.addCheckin(data.progress, entry);
  assert.deepEqual(reviews.reviewStatus(plan, { ...data, progress: nextProgress }).pendingSessionIds, ['later', 'future']);
});

test('saving a review is idempotent, mutable backups remain independent, and conflicts reject', () => {
  const original = reviews.normalizeProgress();
  const entry = checkin();
  const added = reviews.addCheckin(original, entry);
  assert.equal(original.checkins.length, 0);
  assert.equal(reviews.addCheckin(added, entry).checkins.length, 1);
  assert.throws(() => reviews.addCheckin(added, { ...entry, energy: 4 }), /datos diferentes/);
  const restored = reviews.normalizeProgress(JSON.parse(JSON.stringify(added)));
  assert.deepEqual(restored, added);
  restored.checkins[0].notes = 'Cambió una copia';
  assert.equal(added.checkins[0].notes, entry.notes);
});

test('rest and walk entries record actual dates but do not advance workouts or review count', () => {
  const data = store([workout('one')]);
  const beforeRoutine = engine.recommend(plan, data.workouts).routineId;
  const beforeReview = reviews.reviewStatus(plan, data);
  const rest = { id: 'rest-1', performedOn: '2026-12-25', createdAt: '2026-12-25T19:00:00Z', kind: 'rest', minutes: null, notes: '' };
  data.progress = reviews.addRestDay(data.progress, rest);
  data.progress = reviews.addRestDay(data.progress, { ...rest, id: 'walk-1', kind: 'walk', minutes: 25 });
  assert.equal(data.progress.restDays.length, 2);
  assert.equal(reviews.addRestDay(data.progress, rest).restDays.length, 2);
  assert.equal(engine.recommend(plan, data.workouts).routineId, beforeRoutine);
  assert.deepEqual(reviews.reviewStatus(plan, data), beforeReview);
  assert.throws(() => reviews.validateRestDay({ ...rest, kind: 'workout' }), /descanso o caminata/);
  assert.throws(() => reviews.validateRestDay({ ...rest, minutes: -1 }), /minutos/);
  assert.throws(() => reviews.addRestDay(data.progress, { ...rest, minutes: 10 }), /datos diferentes/);
});

test('measurement summaries show actual deltas without filling missing values', () => {
  const first = checkin('r1', '2026-12-20', { weightKg: 83.2, waistCm: 91.4, energy: 3 });
  const second = checkin('r2', '2026-12-26', { weightKg: 82.9, waistCm: 91, energy: 4 });
  const summary = reviews.measurementSummary({ checkins: [second, first] });
  assert.equal(summary.latest.id, 'r2');
  assert.equal(summary.weightDeltaKg, -0.3);
  assert.equal(summary.waistDeltaCm, -0.4);
  assert.equal(summary.energyDelta, 1);
  const absent = reviews.measurementSummary({ checkins: [first, { ...second, weightKg: null }] });
  assert.equal(absent.weightDeltaKg, null);
  assert.equal(reviews.measurementSummary().previous, null);
});

test('comparisons match exercise, side, load type, unit and set number', () => {
  const older = workout('older', '2026-12-21');
  const newer = workout('newer', '2026-12-24');
  newer.sets[0].count = 12;
  newer.sets[0].rir = 2;
  const pairs = reviews.compareTraining([newer, older]);
  assert.equal(pairs.length, 1);
  assert.equal(pairs[0].before.workoutId, 'older');
  assert.equal(pairs[0].countDelta, 2);
  assert.equal(pairs[0].weightDeltaKg, 0);
  assert.equal(pairs[0].rirDelta, -1);
  assert.equal(pairs[0].sameLoad, true);
  for (const change of [{ side: 'Derecho' }, { loadType: 'total' }, { unit: 'seconds' }, { number: 2 }, { exercise: 'Otro ejercicio' }]) {
    const different = clone(newer);
    Object.assign(different.sets[0], change);
    assert.deepEqual(reviews.compareTraining([older, different]), []);
  }
  const otherSource = clone(newer);
  otherSource.source.spreadsheetId = 'another-book';
  assert.deepEqual(reviews.compareTraining([older, otherSource]), []);
});

test('changing load displays raw differences without inferring an automatic improvement', () => {
  const older = workout('older', '2026-12-21');
  const newer = workout('newer', '2026-12-24');
  newer.sets[0].weightKg = 12.5;
  newer.sets[0].count = 8;
  newer.sets[0].rir = null;
  const pair = reviews.compareTraining([older, newer])[0];
  assert.equal(pair.countDelta, -2);
  assert.equal(pair.weightDeltaKg, 2.5);
  assert.equal(pair.rirDelta, null);
  assert.equal(pair.comparable, false);
  assert.match(pair.label, /sin atribuir una mejora automática/);
});

test('only last two matching saved workouts are compared, without duplicate slots or drafts', () => {
  const older = workout('older', '2026-12-21');
  const middle = workout('middle', '2026-12-22');
  const newer = workout('newer', '2026-12-24');
  newer.sets[0].rir = 0;
  newer.sets.push(clone(newer.sets[0]));
  const draft = workout('draft', '2026-12-25', { saveStatus: 'draft' });
  const before = JSON.stringify([older, middle, newer]);
  const pairs = reviews.compareTraining([newer, draft, middle, newer, older]);
  assert.equal(pairs.length, 1);
  assert.equal(pairs[0].before.workoutId, 'middle');
  assert.equal(pairs[0].after.workoutId, 'newer');
  assert.equal(pairs[0].rirDelta, -3);
  assert.equal(JSON.stringify([older, middle, newer]), before);
});

test('timed exercises compare recorded seconds separately from repetition-based entries', () => {
  const older = workout('older', '2026-12-21');
  Object.assign(older.sets[0], { exercise: 'Plancha lateral con rodillas', loadType: 'bodyweight', weightKg: 0, unit: 'seconds', count: 25, rir: null });
  const newer = workout('newer', '2026-12-24', { sets: [{ ...older.sets[0], count: 30 }] });
  const pair = reviews.compareTraining([older, newer])[0];
  assert.equal(pair.unit, 'seconds');
  assert.equal(pair.countDelta, 5);
  assert.equal(pair.rirDelta, null);
  assert.match(pair.label, /duraciones/);
});
