/* Entrenador 365: optional progress reviews based on recorded sessions. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./progression-engine.js'));
  else root.EntrenadorReviews = factory(root.EntrenadorProgression);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (progression) {
  'use strict';
  const INTERVALS = [4, 8, 12];
  const canonical = value => Array.isArray(value) ? '[' + value.map(canonical).join(',') + ']' : value && typeof value === 'object' ? '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + canonical(value[k])).join(',') + '}' : JSON.stringify(value);
  const fail = message => { throw new Error(message); };
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const validId = value => typeof value === 'string' && /^[A-Za-z0-9_.:-]{1,160}$/.test(value);

  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(value + 'T00:00:00Z');
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value && Number(value.slice(0, 4)) >= 1900 && Number(value.slice(0, 4)) <= 2100;
  }

  function validTimestamp(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(value) && validDate(value.slice(0, 10)) && Number.isFinite(Date.parse(value));
  }

  function optionalNumber(value, name, min, max, integer) {
    if (value == null) return null;
    if (!finite(value) || value < min || value > max || integer && !Number.isInteger(value)) fail('Revisa ' + name + ': se esperaba un número entre ' + min + ' y ' + max + '.');
    return value;
  }

  function common(raw, kind) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw) || !validId(raw.id)) fail('El identificador de ' + kind + ' no es válido.');
    if (!validDate(raw.performedOn) || !validTimestamp(raw.createdAt)) fail('La fecha de ' + kind + ' no es válida.');
    const notes = raw.notes == null ? '' : raw.notes;
    if (typeof notes !== 'string' || notes.length > 1500 || notes.includes('\u0000')) fail('Las notas de ' + kind + ' no son válidas.');
    return { id: raw.id, performedOn: raw.performedOn, createdAt: raw.createdAt, notes };
  }

  function validateCheckin(raw) {
    const result = common(raw, 'la revisión');
    if (!Array.isArray(raw.sessionIds) || raw.sessionIds.length > 10000 || raw.sessionIds.some(id => !validId(id)) || new Set(raw.sessionIds).size !== raw.sessionIds.length) fail('La lista de sesiones revisadas no es válida.');
    result.sessionIds = raw.sessionIds.slice();
    result.weightKg = optionalNumber(raw.weightKg, 'el peso en kg', 1, 1000, false);
    result.waistCm = optionalNumber(raw.waistCm, 'la cintura en cm', 10, 400, false);
    result.energy = optionalNumber(raw.energy, 'la energía percibida', 1, 5, true);
    if (result.weightKg === null && result.waistCm === null && result.energy === null && !result.notes.trim()) fail('Registra al menos una medida, tu energía o una nota sobre lo que revisaste.');
    return result;
  }

  function validateRestDay(raw) {
    const result = common(raw, 'la actividad');
    if (!['rest', 'walk'].includes(raw.kind)) fail('Elige descanso o caminata.');
    result.kind = raw.kind;
    result.minutes = optionalNumber(raw.minutes, 'los minutos', 0, 1440, true);
    return result;
  }

  function mergeEntries(entries, validate, label) {
    if (!Array.isArray(entries) || entries.length > 10000) fail('La lista de ' + label + ' no es válida.');
    const byId = new Map();
    for (const raw of entries) {
      const entry = validate(raw), previous = byId.get(entry.id);
      if (previous && canonical(previous) !== canonical(entry)) fail('El mismo identificador de ' + label + ' tiene datos diferentes.');
      if (!previous) byId.set(entry.id, entry);
    }
    return [...byId.values()];
  }

  function normalizeProgress(raw) {
    if (raw == null) return { reviewEverySessions: 8, checkins: [], restDays: [] };
    if (typeof raw !== 'object' || Array.isArray(raw)) fail('El registro de progreso no es válido.');
    const interval = raw.reviewEverySessions == null ? 8 : raw.reviewEverySessions;
    if (!INTERVALS.includes(interval)) fail('Elige una revisión cada 4, 8 o 12 sesiones.');
    return {
      reviewEverySessions: interval,
      checkins: mergeEntries(raw.checkins == null ? [] : raw.checkins, validateCheckin, 'revisiones'),
      restDays: mergeEntries(raw.restDays == null ? [] : raw.restDays, validateRestDay, 'actividades')
    };
  }

  function chronological(a, b) {
    return a.performedOn.localeCompare(b.performedOn) || Date.parse(a.createdAt) - Date.parse(b.createdAt) || a.id.localeCompare(b.id);
  }

  function countedHistory(plan, store) {
    if (!progression || typeof progression.recommend !== 'function') fail('No se pudo cargar la secuencia de entrenamientos.');
    return progression.recommend(plan, store && store.workouts || [], store && store.progressionDecisions || {}).history.filter(session => session.advances);
  }

  function sessionAfterCheckin(session, checkin) {
    if (session.performedOn !== checkin.performedOn) return session.performedOn > checkin.performedOn;
    // A date-only historical summary has no invented time. A later import on
    // the same date does not by itself prove a new session after the review.
    return validTimestamp(session.finishedAt) && Date.parse(session.finishedAt) > Date.parse(checkin.createdAt);
  }

  function reviewStatus(plan, store) {
    const progress = normalizeProgress(store && store.progress), history = countedHistory(plan, store);
    const lastCheckin = progress.checkins.slice().sort(chronological).at(-1) || null;
    const known = new Set(lastCheckin ? lastCheckin.sessionIds : []);
    const since = lastCheckin ? history.filter(session => !known.has(session.id) && sessionAfterCheckin(session, lastCheckin)) : history.filter(session => session.sourceKind === 'local');
    const interval = progress.reviewEverySessions;
    const status = !lastCheckin ? 'baseline' : since.length >= interval ? 'due' : 'countdown';
    return {
      status, due: status !== 'countdown', interval, countSinceReview: since.length,
      remaining: Math.max(0, interval - since.length), totalCount: history.length, lastCheckin,
      countedSessionIds: history.map(session => session.id), pendingSessionIds: since.map(session => session.id),
      reason: status === 'baseline' ? 'Puedes registrar tu punto de partida. Esta revisión es opcional y no cambia tu siguiente rutina.' : status === 'due' ? 'Ya registraste ' + since.length + ' sesiones de fuerza desde la última revisión. Puedes comparar tu progreso.' : 'Llevas ' + since.length + ' de ' + interval + ' sesiones para la próxima revisión. Los días sin entrenar no adelantan este aviso.'
    };
  }

  function createCheckin(plan, store, fields, options) {
    const now = options && options.now, id = options && options.id;
    if (!validTimestamp(now) || !validId(id)) fail('Falta la fecha o la identidad de la revisión.');
    const performedOn = fields && fields.performedOn;
    if (!validDate(performedOn)) fail('Selecciona la fecha de la revisión.');
    const sessions = countedHistory(plan, store).filter(session => session.performedOn < performedOn || session.performedOn === performedOn && (!validTimestamp(session.finishedAt) || Date.parse(session.finishedAt) <= Date.parse(now)));
    return validateCheckin(Object.assign({}, fields, { id, createdAt: now, sessionIds: sessions.map(session => session.id) }));
  }

  function addCheckin(rawProgress, entry) {
    const progress = normalizeProgress(rawProgress);
    progress.checkins = mergeEntries(progress.checkins.concat([entry]), validateCheckin, 'revisiones');
    return progress;
  }

  function addRestDay(rawProgress, entry) {
    const progress = normalizeProgress(rawProgress);
    progress.restDays = mergeEntries(progress.restDays.concat([entry]), validateRestDay, 'actividades');
    return progress;
  }

  function rounded(value) { return Math.round(value * 1000) / 1000; }

  function measurementSummary(rawProgress) {
    const checkins = normalizeProgress(rawProgress).checkins.slice().sort(chronological);
    const latest = checkins.at(-1) || null, previous = checkins.at(-2) || null;
    const delta = key => latest && previous && latest[key] !== null && previous[key] !== null ? rounded(latest[key] - previous[key]) : null;
    return { latest, previous, weightDeltaKg: delta('weightKg'), waistDeltaCm: delta('waistCm'), energyDelta: delta('energy') };
  }

  function compareTraining(workouts) {
    const valid = (Array.isArray(workouts) ? workouts : []).filter(w => w && validId(w.id) && validDate(w.performedOn) && validTimestamp(w.finishedAt) && w.status !== 'draft' && w.saveStatus !== 'draft' && Array.isArray(w.sets));
    valid.sort((a, b) => a.performedOn.localeCompare(b.performedOn) || Date.parse(a.finishedAt) - Date.parse(b.finishedAt) || a.id.localeCompare(b.id));
    const groups = new Map(), seenWorkouts = new Set();
    for (const workout of valid) {
      if (seenWorkouts.has(workout.id)) continue;
      seenWorkouts.add(workout.id);
      for (const set of workout.sets) {
        if (!set || typeof set.exercise !== 'string' || !set.exercise.trim() || !['Ambos', 'Izquierdo', 'Derecho'].includes(set.side) || !['reps', 'seconds'].includes(set.unit) || !['single', 'total', 'perDumbbell', 'bodyweight'].includes(set.loadType) || !Number.isInteger(set.number) || set.number < 1 || !Number.isInteger(set.count) || set.count < 1 || !finite(set.weightKg) || set.weightKg < 0) continue;
        const key = JSON.stringify([workout.source && workout.source.spreadsheetId || '', set.exercise.trim(), set.side, set.loadType, set.unit, set.number]);
        const pair = groups.get(key) || [];
        if (pair.some(item => item.workoutId === workout.id)) continue;
        pair.push({ workoutId: workout.id, performedOn: workout.performedOn, routine: workout.routine, count: set.count, weightKg: set.weightKg, rir: finite(set.rir) ? set.rir : null });
        if (pair.length > 2) pair.shift();
        groups.set(key, pair);
      }
    }
    const comparisons = [];
    for (const [key, pair] of groups) {
      if (pair.length !== 2) continue;
      const [spreadsheetId, exercise, side, loadType, unit, number] = JSON.parse(key), [before, after] = pair;
      const sameLoad = before.weightKg === after.weightKg;
      comparisons.push({
        key, spreadsheetId, exercise, side, loadType, unit, number, before, after, sameLoad,
        countDelta: after.count - before.count, weightDeltaKg: rounded(after.weightKg - before.weightKg),
        rirDelta: before.rir === null || after.rir === null ? null : rounded(after.rir - before.rir),
        comparable: sameLoad,
        label: sameLoad ? 'Misma carga: compara las ' + (unit === 'seconds' ? 'duraciones' : 'repeticiones') + ' junto con el esfuerzo registrado.' : 'Cambió la carga: los resultados se muestran sin atribuir una mejora automática.'
      });
    }
    return comparisons.sort((a, b) => b.after.performedOn.localeCompare(a.after.performedOn) || a.exercise.localeCompare(b.exercise) || a.side.localeCompare(b.side) || a.number - b.number);
  }

  return Object.freeze({ INTERVALS: Object.freeze(INTERVALS.slice()), normalizeProgress, validateCheckin, validateRestDay, reviewStatus, createCheckin, addCheckin, addRestDay, compareTraining, measurementSummary });
});
