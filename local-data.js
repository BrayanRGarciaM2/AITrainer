/* Entrenador 365 · Portable local data and explicit folder persistence. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EntrenadorData = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const SCHEMA = 'entrenador365.data.v1';
  const CANONICAL_FILE = 'entrenador-datos.json';
  const VIEW_FILES = ['rutinas.json', 'historial.json', 'estado.json', 'progreso.json'];
  const MAX_BYTES = 20 * 1024 * 1024;
  const own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const object = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const clone = v => JSON.parse(JSON.stringify(v));
  let serial = 0;

  function fail(code, message, extra) {
    const error = new Error(message);
    error.code = code;
    if (extra) Object.assign(error, extra);
    throw error;
  }
  function jsonSafe(value, depth = 0) {
    if (depth > 50) fail('INVALID_DATA', 'Los datos tienen demasiados niveles.');
    if (typeof value === 'number' && !Number.isFinite(value)) fail('INVALID_DATA', 'Hay un número no válido.');
    if (value == null || typeof value !== 'object') return;
    for (const key of Object.keys(value)) {
      if (['__proto__', 'prototype', 'constructor'].includes(key)) fail('INVALID_DATA', 'Los datos contienen una clave no permitida.');
      jsonSafe(value[key], depth + 1);
    }
  }
  function canonical(value) {
    if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
    if (object(value)) return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + canonical(value[k])).join(',') + '}';
    return JSON.stringify(value);
  }
  function stableWorkout(value) { const copy = clone(value); delete copy.savedAt; return canonical(copy); }
  function id(value) { return typeof value === 'string' && /^[A-Za-z0-9_.:-]{1,160}$/.test(value); }
  function iso(value) { return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(value) && Number.isFinite(Date.parse(value)); }
  function validatePlan(plan, validators) {
    if (!object(plan) || plan.schema !== 'entrenador.plan.v1' || !object(plan.source) || typeof plan.source.spreadsheetId !== 'string' || !plan.source.spreadsheetId || !Array.isArray(plan.routines) || !plan.routines.length) fail('INVALID_PLAN', 'Falta un plan de rutinas válido.');
    if (plan.history != null && !Array.isArray(plan.history)) fail('INVALID_PLAN', 'El historial de referencia no es una lista válida.');
    if (validators.validatePlan) validators.validatePlan(clone(plan));
  }
  function progressValue(raw, validators) {
    const progress = raw == null ? {reviewEverySessions: 8, checkins: [], restDays: []} : clone(raw);
    if (!object(progress) || ![4, 8, 12].includes(progress.reviewEverySessions) || !Array.isArray(progress.checkins) || !Array.isArray(progress.restDays)) fail('INVALID_PROGRESS', 'El registro de progreso no es válido.');
    if (validators.validateProgress) validators.validateProgress(clone(progress));
    for (const field of ['checkins', 'restDays']) {
      if (progress[field].length > 10000) fail('INVALID_PROGRESS', 'Hay demasiados registros de progreso.');
      const seen = new Map();
      for (const entry of progress[field]) {
        if (!object(entry) || !id(entry.id)) fail('INVALID_PROGRESS', 'Un registro de progreso no tiene identidad válida.');
        if (seen.has(entry.id) && seen.get(entry.id) !== canonical(entry)) fail('ID_CONFLICT', 'Un registro de progreso tiene versiones distintas.');
        seen.set(entry.id, canonical(entry));
      }
    }
    return progress;
  }
  function validateStore(store, plan, validators) {
    if (!object(store) || store.schema !== 'entrenador365.store.v2' || !Array.isArray(store.workouts) || store.workouts.length > 5000) fail('INVALID_STORE', 'El historial local no es válido.');
    const seen = new Map();
    for (const workout of store.workouts) {
      if (!object(workout) || !id(workout.id) || !Array.isArray(workout.sets) || !workout.sets.length || !object(workout.source)) fail('INVALID_WORKOUT', 'Hay un entrenamiento incompleto o no válido.');
      if (workout.source.spreadsheetId !== plan.source.spreadsheetId) fail('WRONG_SOURCE', 'Hay entrenamientos de otro libro; no se mezclaron los datos.');
      if (validators.validateWorkout) validators.validateWorkout(clone(workout));
      const key = stableWorkout(workout);
      if (seen.has(workout.id) && seen.get(workout.id) !== key) fail('ID_CONFLICT', 'El mismo entrenamiento tiene resultados diferentes.');
      seen.set(workout.id, key);
    }
    if (store.draft != null) {
      if (!object(store.draft) || !id(store.draft.id)) fail('INVALID_DRAFT', 'El borrador no es válido.');
      if (validators.validateRestoredDraft) validators.validateRestoredDraft(clone(store.draft));
    }
    for (const field of ['progressionDecisions', 'exportedIds']) if (store[field] != null && !object(store[field])) fail('INVALID_STORE', 'El estado local no es válido.');
    const historyIds = new Set((plan.history || []).map(x => x.id));
    for (const [key, value] of Object.entries(store.progressionDecisions || {})) {
      if (!id(key) || !['advance', 'keep'].includes(value) || !seen.has(key) && !historyIds.has(key)) fail('INVALID_DECISION', 'Hay una decisión de secuencia sin un entrenamiento válido.');
    }
    progressValue(store.progress, validators);
  }
  function validateSnapshot(raw, validators = {}) {
    if (!object(raw) || raw.schema !== SCHEMA || !id(raw.snapshotId) || !iso(raw.exportedAt)) fail('INVALID_SNAPSHOT', 'El archivo no es un respaldo completo compatible de Entrenador 365.');
    jsonSafe(raw);
    validatePlan(raw.plan, validators);
    validateStore(raw.store, raw.plan, validators);
    return clone(raw);
  }
  function buildSnapshot(plan, store, nowISO = new Date().toISOString(), options = {}) {
    if (!iso(nowISO)) fail('INVALID_DATE', 'La fecha del respaldo no es válida.');
    jsonSafe(plan); jsonSafe(store);
    const copy = clone(store);
    copy.progress = progressValue(copy.progress, options.validators || {});
    copy.progressionDecisions = copy.progressionDecisions || {};
    copy.exportedIds = copy.exportedIds || {};
    copy.draft = copy.draft || null;
    const recommendation = options.recommendation || null;
    const snapshot = {
      schema: SCHEMA,
      snapshotId: options.snapshotId || 'snapshot-' + Date.parse(nowISO).toString(36) + '-' + (++serial).toString(36) + '-' + Math.random().toString(36).slice(2, 10),
      exportedAt: nowISO,
      plan: clone(plan), store: copy,
      derivedState: {
        nextRoutineId: recommendation && recommendation.routineId || null,
        lastWorkoutId: recommendation && recommendation.lastSession && recommendation.lastSession.id || null,
        status: recommendation && recommendation.status || 'recalculate',
        note: 'La próxima rutina se recalcula desde el historial al abrir. Este estado es una referencia.'
      }
    };
    return validateSnapshot(snapshot, options.validators || {});
  }
  function splitFiles(raw) {
    const snapshot = validateSnapshot(raw), meta = {snapshotId: snapshot.snapshotId, exportedAt: snapshot.exportedAt};
    return {
      [CANONICAL_FILE]: snapshot,
      'rutinas.json': Object.assign({schema: 'entrenador365.routines.v1', plan: clone(snapshot.plan)}, meta),
      'historial.json': Object.assign({schema: 'entrenador365.history.v1', workouts: clone(snapshot.store.workouts), sheetHistory: clone(snapshot.plan.history || [])}, meta),
      'estado.json': Object.assign({schema: 'entrenador365.state.v1', derived: clone(snapshot.derivedState || {}), draft: clone(snapshot.store.draft || null), progressionDecisions: clone(snapshot.store.progressionDecisions || {}), exportedIds: clone(snapshot.store.exportedIds || {})}, meta),
      'progreso.json': Object.assign({schema: 'entrenador365.progress.v1'}, clone(snapshot.store.progress || progressValue(null, {})), meta)
    };
  }
  function mergeList(local, incoming, label, key = canonical) {
    const result = [], seen = new Map(); let added = 0;
    for (const [origin, list] of [[0, local || []], [1, incoming || []]]) for (const item of list) {
      if (!object(item) || !id(item.id)) fail('INVALID_DATA', 'Falta una identidad en ' + label + '.');
      const value = key(item);
      if (seen.has(item.id)) {
        if (seen.get(item.id) !== value) fail('ID_CONFLICT', 'Conflicto en ' + label + ': ' + item.id + '. No se reemplazaron datos.');
        continue;
      }
      seen.set(item.id, value); result.push(clone(item)); if (origin) added++;
    }
    return {values: result, added};
  }
  function mergeMaps(local, incoming, strict) {
    const result = Object.create(null);
    for (const map of [local || {}, incoming || {}]) for (const [key, value] of Object.entries(map)) {
      if (!id(key)) fail('INVALID_DATA', 'Una identidad local no es válida.');
      if (strict && own(result, key) && result[key] !== value) fail('DECISION_CONFLICT', 'Existen decisiones distintas para el entrenamiento ' + key + '.');
      if (!own(result, key)) result[key] = clone(value);
    }
    return result;
  }
  function planTime(plan) { return Date.parse(plan.capturedAt || plan.source && plan.source.modifiedAt) || 0; }
  function mergePlan(local, incoming) {
    if (local.source.spreadsheetId !== incoming.source.spreadsheetId) fail('WRONG_SOURCE', 'El respaldo pertenece a otro libro; no se mezclaron los datos.');
    const localTime = planTime(local), incomingTime = planTime(incoming);
    if (localTime === incomingTime && (canonical(local.routines) !== canonical(incoming.routines) || canonical(local.progression || {}) !== canonical(incoming.progression || {}))) fail('PLAN_CONFLICT', 'Hay dos planes distintos con la misma fecha de versión. Revisa el plan antes de combinarlo.');
    const result = clone(incomingTime > localTime ? incoming : local);
    const lt = Date.parse(local.historyCapturedAt || local.capturedAt) || 0;
    const it = Date.parse(incoming.historyCapturedAt || incoming.capturedAt) || 0;
    const first = it >= lt ? local : incoming, second = it >= lt ? incoming : local;
    const history = new Map();
    for (const entry of [...(first.history || []), ...(second.history || [])]) {
      if (!object(entry) || !id(entry.id)) fail('INVALID_PLAN', 'El historial de referencia tiene una identidad inválida.');
      if (history.has(entry.id) && lt === it && canonical(history.get(entry.id)) !== canonical(entry)) fail('HISTORY_CONFLICT', 'El historial de referencia contiene versiones contradictorias.');
      history.set(entry.id, clone(entry));
    }
    result.history = [...history.values()];
    if (second.historyCapturedAt) result.historyCapturedAt = second.historyCapturedAt;
    return result;
  }
  function mergeSnapshot(localPlan, localStore, raw, validators = {}) {
    const incoming = validateSnapshot(raw, validators);
    jsonSafe(localPlan); jsonSafe(localStore); validatePlan(localPlan, validators); validateStore(localStore, localPlan, validators);
    const plan = mergePlan(localPlan, incoming.plan);
    const workouts = mergeList(localStore.workouts, incoming.store.workouts, 'entrenamientos', stableWorkout);
    const lp = progressValue(localStore.progress, validators), ip = progressValue(incoming.store.progress, validators);
    const checkins = mergeList(lp.checkins, ip.checkins, 'revisiones de progreso');
    const restDays = mergeList(lp.restDays, ip.restDays, 'descansos y caminatas');
    const completed = new Set(workouts.values.map(w => w.id));
    const localDraft = localStore.draft && !completed.has(localStore.draft.id) ? localStore.draft : null;
    const incomingDraft = incoming.store.draft && !completed.has(incoming.store.draft.id) ? incoming.store.draft : null;
    if (localDraft && incomingDraft && canonical(localDraft) !== canonical(incomingDraft)) fail('DRAFT_CONFLICT', 'Hay dos borradores distintos. Termina o respalda el actual antes de importar.');
    const store = Object.assign({}, clone(incoming.store), clone(localStore), {
      workouts: workouts.values,
      draft: clone(localDraft || incomingDraft),
      progressionDecisions: mergeMaps(localStore.progressionDecisions, incoming.store.progressionDecisions, true),
      exportedIds: mergeMaps(localStore.exportedIds, incoming.store.exportedIds, false),
      progress: Object.assign({}, clone(ip), clone(lp), {
        reviewEverySessions: lp.checkins.length || lp.restDays.length || lp.reviewEverySessions !== 8 ? lp.reviewEverySessions : ip.reviewEverySessions,
        checkins: checkins.values, restDays: restDays.values
      })
    });
    if (own(localStore, 'activePlan') || own(incoming.store, 'activePlan')) store.activePlan = clone(plan);
    validateStore(store, plan, validators);
    return {plan, store, addedWorkouts: workouts.added, addedCheckins: checkins.added, addedRestDays: restDays.added};
  }
  async function readTextFile(directory, name) {
    let handle;
    try { handle = await directory.getFileHandle(name); }
    catch (error) { if (error && error.name === 'NotFoundError') return null; throw error; }
    const file = await handle.getFile();
    if (file.size > MAX_BYTES) fail('FILE_TOO_LARGE', 'El respaldo supera el máximo de 20 MB.');
    return file.text();
  }
  async function writeJSON(directory, name, value) {
    const handle = await directory.getFileHandle(name, {create: true});
    let writable;
    try {
      writable = await handle.createWritable();
      await writable.write(JSON.stringify(value, null, 2) + '\n');
      await writable.close();
    } catch (error) {
      if (writable && typeof writable.abort === 'function') try { await writable.abort(); } catch (_) {}
      throw error;
    }
  }
  async function createFolderWriter(directory, validators = {}) {
    if (!directory || typeof directory.getFileHandle !== 'function') fail('INVALID_DIRECTORY', 'Selecciona una carpeta compatible.');
    let baseline, previous, loaded = false, closed = false, hasWritten = false, tail = Promise.resolve();
    async function readCurrent() {
      if (closed) fail('FOLDER_CLOSED', 'La carpeta está desconectada.');
      const text = await readTextFile(directory, CANONICAL_FILE);
      let snapshot = null;
      if (text != null) {
        let parsed; try { parsed = JSON.parse(text); } catch (_) { fail('INVALID_JSON', 'El respaldo de la carpeta no contiene JSON válido.'); }
        snapshot = validateSnapshot(parsed, validators);
      } else {
        for (const file of VIEW_FILES) if (await readTextFile(directory, file) != null) fail('CANONICAL_MISSING', 'La carpeta contiene vistas JSON sin entrenador-datos.json. No se sobrescribieron esos archivos; elige una carpeta nueva o restaura el respaldo completo.');
      }
      baseline = text; previous = snapshot; loaded = true; hasWritten = false;
      return clone(snapshot);
    }
    function queue(operation) {
      const pending = tail.then(operation);
      tail = pending.catch(() => {});
      return pending;
    }
    function read() { return queue(readCurrent); }
    async function commit(snapshot) {
      if (closed) fail('FOLDER_CLOSED', 'La carpeta está desconectada.', {mainSaved: false});
      if (!loaded) fail('READ_REQUIRED', 'Lee y combina primero los datos de la carpeta.', {mainSaved: false});
      const current = await readTextFile(directory, CANONICAL_FILE);
      if (current !== baseline) fail('EXTERNAL_CHANGE', 'El respaldo cambió fuera de esta app. Reconecta la carpeta para revisar y combinar los cambios.', {mainSaved: false});
      if (previous) {
        // Finished records are immutable. A live draft must remain editable after
        // this writer has saved it; an initial folder draft still needs merging.
        const retained = clone(previous), candidateStore = clone(snapshot.store);
        retained.store.draft = null; candidateStore.draft = null;
        let merged;
        try { merged = mergeSnapshot(snapshot.plan, candidateStore, retained, validators); }
        catch (error) { error.mainSaved = false; throw error; }
        const missingDecision = Object.keys(previous.store.progressionDecisions || {}).some(key => !own(snapshot.store.progressionDecisions, key));
        const missingExport = Object.keys(previous.store.exportedIds || {}).some(key => !own(snapshot.store.exportedIds, key));
        const history = list => canonical((list || []).slice().sort((a, b) => a.id.localeCompare(b.id)));
        const missingPlan = history(merged.plan.history) !== history(snapshot.plan.history) || canonical(merged.plan.routines) !== canonical(snapshot.plan.routines) || canonical(merged.plan.progression || {}) !== canonical(snapshot.plan.progression || {});
        const missingDraft = !hasWritten && previous.store.draft && canonical(previous.store.draft) !== canonical(snapshot.store.draft) && !snapshot.store.workouts.some(w => w.id === previous.store.draft.id);
        if (merged.addedWorkouts || merged.addedCheckins || merged.addedRestDays || missingDecision || missingExport || missingPlan || missingDraft) fail('MERGE_REQUIRED', 'La carpeta contiene datos que faltan en esta sesión. Combínalos antes de guardar.', {mainSaved: false});
      }
      const files = splitFiles(snapshot);
      try { await writeJSON(directory, CANONICAL_FILE, files[CANONICAL_FILE]); }
      catch (error) { error.mainSaved = false; throw error; }
      baseline = JSON.stringify(files[CANONICAL_FILE], null, 2) + '\n'; previous = clone(snapshot); hasWritten = true;
      const failedViews = [];
      for (const name of VIEW_FILES) {
        try { await writeJSON(directory, name, files[name]); }
        catch (error) { failedViews.push({name, message: error.message || 'No se pudo actualizar esta vista.'}); }
      }
      return {mainSaved: true, viewsSaved: failedViews.length === 0, failedViews, snapshotId: snapshot.snapshotId};
    }
    function save(raw) {
      let snapshot;
      try { snapshot = validateSnapshot(raw, validators); }
      catch (error) { error.mainSaved = false; return Promise.reject(error); }
      return queue(() => commit(snapshot)).catch(error => { if (error.mainSaved !== true) error.mainSaved = false; throw error; });
    }
    return Object.freeze({read, save, close() { closed = true; }});
  }
  return Object.freeze({SCHEMA, CANONICAL_FILE, VIEW_FILES, MAX_BYTES, buildSnapshot, validateSnapshot, splitFiles, mergeSnapshot, createFolderWriter});
});
