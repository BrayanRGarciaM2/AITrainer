'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const engine = require('../progression-engine.js');
const plan = require('./plan-fixture.cjs')();
const clone = value => JSON.parse(JSON.stringify(value));

function workout(id, routine, date = '2026-12-24', options = {}) {
  const template = plan.routines.find(r => r.id === routine);
  return {
    id,
    routine: template ? template.name : routine,
    performedOn: date,
    source: { spreadsheetId: plan.source.spreadsheetId, templateSessionId: template && template.templateSessionId || 'unrecognized' },
    startedAt: date + 'T16:00:00Z',
    finishedAt: date + 'T17:00:00Z',
    savedAt: date + 'T17:00:10Z',
    sets: [{ id: 'set-1', count: 12 }],
    skippedSets: [],
    ...options
  };
}

test('synthetic Sheet history recommends Superior B after recorded Inferior A', () => {
  const result = engine.recommend(plan, []);
  assert.equal(result.routineId, 'superior-b');
  assert.equal(result.lastSession.id, 'sheet:S005');
  assert.equal(result.lastSession.performedOn, '2026-12-18');
  assert.equal(result.history.length, 5);
  assert.equal(result.status, 'ready');
  assert.equal(result.pendingPartial, null);
  assert.deepEqual(result.nextSequence, ['superior-b', 'inferior-b', 'superior-a', 'inferior-a']);
});

test('calendar dates and planned session dates never advance a waiting step', () => {
  const changed = clone(plan);
  changed.capturedAt = '2027-06-01T17:00:00Z';
  for (const routine of changed.routines) routine.templateScheduledDate = '2027-06-01';
  assert.equal(engine.recommend(changed, []).routineId, 'superior-b');
  assert.equal(engine.recommend(plan, []).routineId, 'superior-b');
});

test('new completed workout advances once, then cycles back after Lower B', () => {
  const a = workout('completed-upper', 'superior-b');
  const b = workout('completed-lower', 'inferior-b', '2026-12-27');
  assert.equal(engine.recommend(plan, [a]).routineId, 'inferior-b');
  assert.equal(engine.recommend(plan, [a, b]).routineId, 'superior-a');
  const duplicate = engine.recommend(plan, [a, a, b]);
  assert.equal(duplicate.routineId, 'superior-a');
  assert.equal(duplicate.duplicateCount, 1);
  assert.equal(duplicate.history.length, 7);
});

test('a partial session requires explicit decision and cannot silently advance', () => {
  const partial = workout('partial-upper', 'superior-b', '2026-12-24', { skippedSets: [{ id: 'set-2' }] });
  const awaiting = engine.recommend(plan, [partial]);
  assert.equal(awaiting.routineId, 'superior-b');
  assert.equal(awaiting.status, 'partial-review');
  assert.equal(awaiting.pendingPartial.id, partial.id);
  assert.equal(engine.recommend(plan, [partial], { [partial.id]: 'advance' }).routineId, 'inferior-b');
  const keep = engine.recommend(plan, [partial], { [partial.id]: 'keep' });
  assert.equal(keep.routineId, 'superior-b');
  assert.equal(keep.status, 'ready');
  assert.equal(keep.pendingPartial, null);
});

test('later completed session supersedes an older unresolved partial', () => {
  const partial = workout('partial-upper', 'superior-b', '2026-12-24', { skippedSets: [{ id: 'set-2' }] });
  const next = workout('completed-upper', 'superior-b', '2026-12-26');
  const result = engine.recommend(plan, [partial, next]);
  assert.equal(result.routineId, 'inferior-b');
  assert.equal(result.pendingPartial, null);
  assert.equal(result.status, 'ready');
});

test('importing an old workout after a newer one does not rewind the sequence', () => {
  const recent = workout('newest', 'superior-b', '2026-12-24');
  const older = workout('backdated', 'superior-a', '2026-12-17', {
    finishedAt: '2026-12-28T17:00:00Z', savedAt: '2026-12-28T17:00:00Z'
  });
  const result = engine.recommend(plan, [recent, older]);
  assert.equal(result.routineId, 'inferior-b');
  assert.equal(result.lastSession.id, recent.id);
});

test('same-day local sessions use finish time, independent of import order', () => {
  const morning = workout('morning', 'superior-b');
  const evening = workout('evening', 'inferior-b', '2026-12-24', { finishedAt: '2026-12-24T21:00:00Z' });
  assert.equal(engine.recommend(plan, [evening, morning]).routineId, 'superior-a');
  assert.equal(engine.recommend(plan, [morning, evening]).routineId, 'superior-a');
});

test('drafts, empty results, zero reps and records from another book do not advance', () => {
  const entries = [
    workout('draft', 'superior-b', '2026-12-24', { saveStatus: 'draft' }),
    workout('running', 'superior-b', '2026-12-24', { finishedAt: null }),
    workout('zero', 'superior-b', '2026-12-24', { sets: [{ count: 0 }] }),
    workout('empty', 'superior-b', '2026-12-24', { sets: [] }),
    workout('different-source', 'superior-b', '2026-12-24', { source: { spreadsheetId: 'another-book' } })
  ];
  const result = engine.recommend(plan, entries);
  assert.equal(result.routineId, 'superior-b');
  assert.equal(result.ignoredCount, 5);
  assert.equal(result.lastSession.id, 'sheet:S005');
});

test('older Full Body and unknown routines remain visible without advancing the cycle', () => {
  const result = engine.recommend(plan, [workout('different-routine', 'Caminata', '2026-12-24')]);
  assert.equal(result.routineId, 'superior-b');
  assert.equal(result.lastSession.routine, 'Caminata');
  assert.equal(result.history[0].knownRoutine, false);
  assert.match(result.reason, /fuera de este ciclo/);
});

test('a linked Sheet session and local export count once; template IDs alone never deduplicate', () => {
  const copy = workout('same-record', 'inferior-a', '2026-12-18', {
    source: { spreadsheetId: plan.source.spreadsheetId, sheetSessionId: 'S005', templateSessionId: 'S009' }
  });
  const linked = engine.recommend(plan, [copy]);
  assert.equal(linked.history.length, 5);
  assert.equal(linked.duplicateCount, 1);
  assert.equal(linked.routineId, 'superior-b');
  assert.equal(linked.lastSession.importedToSheets, true);
  const a = workout('training-one', 'superior-b');
  const b = workout('training-two', 'superior-b', '2026-12-27');
  const independent = engine.recommend(plan, [a, b]);
  assert.equal(independent.history.length, 7);
  assert.equal(independent.duplicateCount, 0);
});

test('stable workout ID linked by Sheet summary deduplicates without changing stored data', () => {
  const amended = clone(plan);
  amended.history.at(-1).workoutId = 'original-local-id';
  const copy = workout('original-local-id', 'inferior-a', '2026-12-18');
  const beforePlan = JSON.stringify(amended), beforeWorkouts = JSON.stringify([copy]);
  const result = engine.recommend(amended, [copy]);
  assert.equal(result.history.length, 5);
  assert.equal(result.routineId, 'superior-b');
  assert.equal(JSON.stringify(amended), beforePlan);
  assert.equal(JSON.stringify([copy]), beforeWorkouts);
});

test('empty history starts cycle and malformed dates are ignored', () => {
  const emptyPlan = { ...plan, history: [] };
  assert.equal(engine.recommend(emptyPlan, []).routineId, 'superior-a');
  assert.equal(engine.recommend(emptyPlan, []).status, 'no-history');
  assert.equal(engine.recommend(emptyPlan, [workout('wrong-date', 'inferior-b', '2026-02-30')]).routineId, 'superior-a');
});
