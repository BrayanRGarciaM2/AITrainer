'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const data = require('../local-data.js');
const progression = require('../progression-engine.js');
const reviews = require('../progress-reviews.js');
const plan = require('./plan-fixture.cjs')();
const clone = value => JSON.parse(JSON.stringify(value));
const NOW = '2026-12-26T17:30:00Z';
const validators = {validateProgress: reviews.normalizeProgress};

function workout(id = 'workout-1') {
  return {
    id, performedOn: '2026-12-26', routine: 'Superior B',
    source: {spreadsheetId: plan.source.spreadsheetId, templateSessionId: 'S006', planVersion: plan.version, planUpdatedAt: plan.source.modifiedAt},
    startedAt: '2026-12-26T16:00:00Z', finishedAt: '2026-12-26T16:45:00Z', durationSeconds: 2700,
    sets: [{id: 'row-109', exercise: 'Remo unilateral apoyado', side: 'Izquierdo', number: 1, loadType: 'single', unit: 'reps', weightKg: 10, count: 12, rir: 3, note: 'Controlado'}],
    skippedSets: [], savedAt: NOW,
    restLog: [{id: 'rest-1', startedAt: '2026-12-26T16:05:00Z', endedAt: '2026-12-26T16:06:30Z', plannedSeconds: 90, elapsedSeconds: 90}]
  };
}
function store(workouts = [], extra = {}) {
  return {schema: 'entrenador365.store.v2', workouts, draft: null, exportedIds: {}, progressionDecisions: {}, ...extra};
}
function snapshot(value = store(), id = 'snapshot-1', selectedPlan = plan) {
  return data.buildSnapshot(selectedPlan, value, NOW, {snapshotId: id, validators});
}
function checkin(id = 'review-1') {
  return {id, performedOn: '2026-12-26', createdAt: NOW, sessionIds: ['workout-1'], weightKg: 85, waistCm: null, energy: 4, notes: 'Punto de partida'};
}
function restDay(id = 'day-1') {
  return {id, performedOn: '2026-12-26', createdAt: NOW, kind: 'walk', minutes: 30, notes: ''};
}
function progress(extra = {}) { return {reviewEverySessions: 8, checkins: [], restDays: [], ...extra}; }
function draft(id = 'draft-1', count = 0) {
  return {id, schema: 2, saveStatus: 'draft', currentExercise: 0, results: {set1: {completed: count > 0, reps: count}}, session: {routine: 'Superior B'}};
}
function serialized(value) { return JSON.stringify(value, null, 2) + '\n'; }

class Directory {
  constructor(files = {}) {
    this.files = new Map(Object.entries(files));
    this.events = [];
    this.failures = new Map();
    this.activeWriters = 0;
    this.maxWriters = 0;
  }
  failOnce(name, phase) { this.failures.set(name + ':' + phase, true); }
  maybeFail(name, phase) {
    const key = name + ':' + phase;
    if (this.failures.delete(key)) throw new Error('Simulated ' + phase + ' failure: ' + name);
  }
  async getFileHandle(name, options = {}) {
    this.events.push('get:' + name);
    if (!this.files.has(name)) {
      if (options.create) this.files.set(name, '');
      else { const error = new Error('Not found'); error.name = 'NotFoundError'; throw error; }
    }
    const directory = this;
    return {
      async getFile() {
        const text = directory.files.get(name);
        return {size: Buffer.byteLength(text), async text() { return text; }};
      },
      async createWritable() {
        directory.events.push('open:' + name);
        directory.maybeFail(name, 'open');
        directory.activeWriters++;
        directory.maxWriters = Math.max(directory.maxWriters, directory.activeWriters);
        let staged = '', closed = false;
        return {
          async write(text) { directory.events.push('write:' + name); directory.maybeFail(name, 'write'); staged = text; },
          async close() {
            directory.events.push('close:' + name); directory.maybeFail(name, 'close');
            directory.files.set(name, staged); closed = true; directory.activeWriters--;
          },
          async abort() { directory.events.push('abort:' + name); if (!closed) { closed = true; directory.activeWriters--; } }
        };
      }
    };
  }
}

test('a portable snapshot preserves v2 results and rest logs exactly, without mutating the old store', () => {
  const oldStore = store([workout()], {exportedIds: {'workout-1': NOW}, legacyPreference: 'unchanged'}), before = clone(oldStore);
  const saved = snapshot(oldStore);
  const restored = data.validateSnapshot(JSON.parse(JSON.stringify(saved)), validators);
  assert.deepEqual(restored.store.workouts, oldStore.workouts);
  assert.deepEqual(oldStore, before);
  assert.equal(restored.store.legacyPreference, 'unchanged');
  assert.deepEqual(restored.store.progress, progress());
  assert.deepEqual(restored.plan, plan);
  restored.store.workouts[0].sets[0].count = 999;
  assert.equal(oldStore.workouts[0].sets[0].count, 12);
});

test('split views share their canonical identity and retain the information needed to recalculate the next routine', () => {
  const saved = data.buildSnapshot(plan, store([workout()]), NOW, {snapshotId: 'coherent-snapshot', recommendation: progression.recommend(plan, [workout()])});
  const files = data.splitFiles(saved);
  assert.deepEqual(Object.keys(files), [data.CANONICAL_FILE, ...data.VIEW_FILES]);
  for (const file of Object.values(files)) {
    assert.equal(file.snapshotId, saved.snapshotId); assert.equal(file.exportedAt, NOW);
  }
  assert.deepEqual(files['rutinas.json'].plan, plan);
  assert.deepEqual(files['historial.json'].sheetHistory, plan.history);
  assert.deepEqual(files['historial.json'].workouts[0].restLog, workout().restLog);
  assert.equal(files['estado.json'].derived.nextRoutineId, 'inferior-b');
  assert.deepEqual(files[data.CANONICAL_FILE], saved);
});

test('restore combines stable identities idempotently while ignoring savedAt only', () => {
  const local = store([workout()], {exportedIds: {'workout-1': NOW}});
  const same = workout(); same.savedAt = null;
  const incoming = snapshot(store([same, workout('workout-2')]));
  const result = data.mergeSnapshot(plan, local, incoming, validators);
  assert.equal(result.addedWorkouts, 1);
  assert.deepEqual(result.store.workouts[0], local.workouts[0]);
  const again = data.mergeSnapshot(result.plan, result.store, incoming, validators);
  assert.equal(again.addedWorkouts, 0);
  assert.deepEqual(again.store, result.store);
  assert.equal(result.store.exportedIds['workout-1'], NOW);
});

test('changed results or rest logs under the same workout identity stop the whole merge', () => {
  const local = store([workout()]), before = clone(local);
  for (const mutate of [w => w.sets[0].count++, w => w.restLog[0].elapsedSeconds++]) {
    const changed = workout(); mutate(changed);
    assert.throws(() => data.mergeSnapshot(plan, local, snapshot(store([changed])), validators), {code: 'ID_CONFLICT'});
    assert.deepEqual(local, before);
  }
});

test('wrong Sheet source, different partial decisions and competing drafts cannot overwrite local data', () => {
  const wrongPlan = clone(plan); wrongPlan.source.spreadsheetId = 'another-book';
  assert.throws(() => data.mergeSnapshot(plan, store(), snapshot(store(), 'other-source', wrongPlan)), {code: 'WRONG_SOURCE'});
  const a = store([workout()], {progressionDecisions: {'workout-1': 'advance'}});
  const b = snapshot(store([workout()], {progressionDecisions: {'workout-1': 'keep'}}));
  assert.throws(() => data.mergeSnapshot(plan, a, b), {code: 'DECISION_CONFLICT'});
  assert.throws(() => data.mergeSnapshot(plan, store([], {draft: draft()}), snapshot(store([], {draft: draft('draft-2')}))), {code: 'DRAFT_CONFLICT'});
});

test('merging a completed workout retires an older draft of that same workout', () => {
  const local = store([], {draft: draft('workout-1')});
  const result = data.mergeSnapshot(plan, local, snapshot(store([workout()])));
  assert.equal(result.store.draft, null);
  assert.equal(result.store.workouts.length, 1);
});

test('progress and rest days merge by identity and retain the local review cadence', () => {
  const local = store([workout()], {progress: progress({reviewEverySessions: 4, checkins: [checkin()]})});
  const incoming = snapshot(store([], {progress: progress({reviewEverySessions: 12, checkins: [checkin(), checkin('review-2')], restDays: [restDay()]})}));
  const result = data.mergeSnapshot(plan, local, incoming, validators);
  assert.equal(result.addedCheckins, 1); assert.equal(result.addedRestDays, 1);
  assert.equal(result.store.progress.reviewEverySessions, 4);
  assert.equal(result.store.progress.checkins.length, 2);
  assert.deepEqual(result.store.progress.restDays, [restDay()]);
  const fromOldStore = data.mergeSnapshot(plan, store(), incoming, validators);
  assert.equal(fromOldStore.store.progress.reviewEverySessions, 12);
  const changed = clone(incoming); changed.store.progress.checkins[0].weightKg = 84;
  assert.throws(() => data.mergeSnapshot(plan, local, changed, validators), {code: 'ID_CONFLICT'});
});

test('an empty initialized browser restores the backup cadence while locally chosen cadence or records take precedence', () => {
  const incoming = snapshot(store([], {progress: progress({reviewEverySessions: 4})}));
  const empty = data.mergeSnapshot(plan, store([], {progress: progress()}), incoming, validators);
  assert.equal(empty.store.progress.reviewEverySessions, 4);
  const chosen = data.mergeSnapshot(plan, store([], {progress: progress({reviewEverySessions: 12})}), incoming, validators);
  assert.equal(chosen.store.progress.reviewEverySessions, 12);
  const recorded = data.mergeSnapshot(plan, store([], {progress: progress({restDays: [restDay()]})}), incoming, validators);
  assert.equal(recorded.store.progress.reviewEverySessions, 8);
});

test('seed history combines without losing older entries and activePlan matches the selected plan', () => {
  const newer = clone(plan); newer.capturedAt = '2026-12-26T16:00:00Z'; newer.historyCapturedAt = NOW;
  newer.history = [{id: 'sheet:extra', routine: 'Superior B', routineId: 'superior-b', performedOn: '2026-12-25', completedSets: 1, plannedSets: 1}];
  const result = data.mergeSnapshot(plan, store([], {activePlan: clone(plan)}), snapshot(store(), 'new-plan', newer));
  assert.equal(result.plan.history.length, plan.history.length + 1);
  assert.deepEqual(result.store.activePlan, result.plan);
  const contradictory = clone(plan); contradictory.routines[0].name += ' alterada';
  assert.throws(() => data.mergeSnapshot(plan, store(), snapshot(store(), 'conflicting-plan', contradictory)), {code: 'PLAN_CONFLICT'});
});

test('validation delegates to application validators and rejects malformed data before serialization', () => {
  const calls = [], callbacks = Object.fromEntries(['validatePlan', 'validateWorkout', 'validateRestoredDraft', 'validateProgress'].map(name => [name, value => { calls.push(name); assert.ok(value); }]));
  data.validateSnapshot(snapshot(store([workout()], {draft: draft()})), callbacks);
  assert.deepEqual(calls, ['validatePlan', 'validateWorkout', 'validateRestoredDraft', 'validateProgress']);
  const invalid = store([workout()]); invalid.workouts[0].sets[0].weightKg = Infinity;
  assert.throws(() => snapshot(invalid), {code: 'INVALID_DATA'});
  const unsafe = snapshot(); unsafe.store.bad = JSON.parse('{"__proto__":{"polluted":true}}');
  assert.throws(() => data.validateSnapshot(unsafe), {code: 'INVALID_DATA'});
  assert.equal({}.polluted, undefined);
  const invalidProgress = snapshot(); invalidProgress.store.progress.checkins = [{id: 'bad'}];
  assert.throws(() => data.validateSnapshot(invalidProgress, validators));
});

test('folder saves require reading first, read only app-owned names and write canonical before views', async () => {
  const directory = new Directory({'unrelated.json': '{"private":"not read"}'});
  const writer = await data.createFolderWriter(directory, validators);
  await assert.rejects(writer.save(snapshot()), {code: 'READ_REQUIRED', mainSaved: false});
  assert.equal(await writer.read(), null);
  const result = await writer.save(snapshot());
  assert.equal(result.mainSaved, true); assert.equal(result.viewsSaved, true);
  const opens = directory.events.filter(x => x.startsWith('open:'));
  assert.deepEqual(opens, [data.CANONICAL_FILE, ...data.VIEW_FILES].map(name => 'open:' + name));
  assert.ok(directory.events.indexOf('close:' + data.CANONICAL_FILE) < directory.events.indexOf('open:' + data.VIEW_FILES[0]));
  assert.ok(!directory.events.includes('get:unrelated.json'));
  assert.equal(directory.files.get('unrelated.json'), '{"private":"not read"}');
});

test('an existing folder cannot be overwritten unless its recorded data was combined', async () => {
  const original = snapshot(store([workout()], {progress: progress({restDays: [restDay()]})}));
  const directory = new Directory({[data.CANONICAL_FILE]: serialized(original)});
  const writer = await data.createFolderWriter(directory, validators);
  const read = await writer.read();
  await assert.rejects(writer.save(snapshot()), {code: 'MERGE_REQUIRED', mainSaved: false});
  assert.equal(directory.files.get(data.CANONICAL_FILE), serialized(original));
  const merged = data.mergeSnapshot(plan, store([workout('workout-2')]), read, validators);
  const result = await writer.save(snapshot(merged.store, 'combined', merged.plan));
  assert.equal(result.mainSaved, true);
  assert.equal(JSON.parse(directory.files.get(data.CANONICAL_FILE)).store.workouts.length, 2);
});

test('folder saves keep recorded partial decisions and export markers', async () => {
  const original = snapshot(store([workout()], {progressionDecisions: {'workout-1': 'keep'}, exportedIds: {'workout-1': NOW}}));
  const directory = new Directory({[data.CANONICAL_FILE]: serialized(original)});
  const writer = await data.createFolderWriter(directory, validators); await writer.read();
  await assert.rejects(writer.save(snapshot(store([workout()]))), {code: 'MERGE_REQUIRED'});
  assert.equal(directory.events.filter(e => e.startsWith('open:')).length, 0);
});

test('an external canonical modification stops queued saving before any overwrite', async () => {
  const original = snapshot();
  const directory = new Directory({[data.CANONICAL_FILE]: serialized(original)});
  const writer = await data.createFolderWriter(directory, validators); await writer.read();
  const external = snapshot(store([workout('external')]), 'external-copy');
  directory.files.set(data.CANONICAL_FILE, serialized(external));
  await assert.rejects(writer.save(snapshot(store([workout()]))), {code: 'EXTERNAL_CHANGE', mainSaved: false});
  assert.equal(directory.files.get(data.CANONICAL_FILE), serialized(external));
  assert.equal(directory.events.filter(e => e.startsWith('open:')).length, 0);
});

test('serial queued saves leave the newest snapshot and never overlap writable streams', async () => {
  const directory = new Directory(), writer = await data.createFolderWriter(directory, validators);
  const reading = writer.read();
  const first = writer.save(snapshot(store([workout()]), 'first'));
  const second = writer.save(snapshot(store([workout(), workout('workout-2')]), 'second'));
  await Promise.all([reading, first, second]);
  assert.equal(directory.maxWriters, 1);
  for (const name of [data.CANONICAL_FILE, ...data.VIEW_FILES]) assert.equal(JSON.parse(directory.files.get(name)).snapshotId, 'second');
});

test('an atomic canonical close failure retains the previous complete backup and does not update views', async () => {
  const original = snapshot(), directory = new Directory({[data.CANONICAL_FILE]: serialized(original)});
  const writer = await data.createFolderWriter(directory, validators); await writer.read();
  directory.failOnce(data.CANONICAL_FILE, 'close');
  await assert.rejects(writer.save(snapshot(store([workout()]), 'failed')), {mainSaved: false});
  assert.equal(directory.files.get(data.CANONICAL_FILE), serialized(original));
  assert.equal(directory.files.has('historial.json'), false);
  assert.ok(directory.events.includes('abort:' + data.CANONICAL_FILE));
  assert.equal((await writer.save(snapshot(store([workout()]), 'retry'))).mainSaved, true);
});

test('a view failure reports a saved canonical snapshot and the exact failed view, then can be retried', async () => {
  const directory = new Directory(), writer = await data.createFolderWriter(directory, validators); await writer.read();
  directory.failOnce('historial.json', 'write');
  const result = await writer.save(snapshot(store([workout()]), 'partial-views'));
  assert.equal(result.mainSaved, true); assert.equal(result.viewsSaved, false);
  assert.deepEqual(result.failedViews.map(x => x.name), ['historial.json']);
  assert.equal(JSON.parse(directory.files.get(data.CANONICAL_FILE)).snapshotId, 'partial-views');
  assert.equal(JSON.parse(directory.files.get('estado.json')).snapshotId, 'partial-views');
  assert.equal((await writer.save(snapshot(store([workout()]), 'repaired'))).viewsSaved, true);
});

test('existing drafts must be merged on first connection; own later draft edits and completion are saveable', async () => {
  const original = snapshot(store([], {draft: draft()}));
  const directory = new Directory({[data.CANONICAL_FILE]: serialized(original)}), writer = await data.createFolderWriter(directory, validators);
  await writer.read();
  await assert.rejects(writer.save(snapshot()), {code: 'MERGE_REQUIRED'});
  await writer.save(original);
  await writer.save(snapshot(store([], {draft: draft('draft-1', 12)}), 'edited-draft'));
  assert.equal(JSON.parse(directory.files.get(data.CANONICAL_FILE)).store.draft.results.set1.reps, 12);
  await writer.save(snapshot(store([workout('draft-1')]), 'finished-draft'));
  assert.equal(JSON.parse(directory.files.get(data.CANONICAL_FILE)).store.draft, null);
});

test('orphan views, corrupt canonical JSON and disconnected folders do not permit writes', async () => {
  const orphan = new Directory({'historial.json': '{}'}), a = await data.createFolderWriter(orphan);
  await assert.rejects(a.read(), {code: 'CANONICAL_MISSING'});
  await assert.rejects(a.save(snapshot()), {code: 'READ_REQUIRED'});
  assert.equal(orphan.files.get('historial.json'), '{}');
  const corrupt = new Directory({[data.CANONICAL_FILE]: 'not JSON'}), b = await data.createFolderWriter(corrupt);
  await assert.rejects(b.read(), {code: 'INVALID_JSON'});
  assert.equal(corrupt.files.get(data.CANONICAL_FILE), 'not JSON');
  const c = await data.createFolderWriter(new Directory()); await c.read(); c.close();
  await assert.rejects(c.save(snapshot()), {code: 'FOLDER_CLOSED', mainSaved: false});
});
