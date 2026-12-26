/* Entrenador 365: progression follows recorded sessions, never a calendar. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EntrenadorProgression = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const DEFAULT_CYCLE = ['superior-a', 'inferior-a', 'superior-b', 'inferior-b'];
  const own = (object, key) => !!object && Object.prototype.hasOwnProperty.call(object, key);
  const positiveInteger = value => Number.isInteger(value) && value > 0;
  const cleanName = value => typeof value === 'string' ? value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() : '';
  const validId = value => typeof value === 'string' && /^[A-Za-z0-9_.:-]{1,160}$/.test(value);

  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }

  function timestamp(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return null;
    const result = Date.parse(value);
    return Number.isFinite(result) ? result : null;
  }

  function readDecision(decisions, id) {
    if (!own(decisions, id)) return null;
    const value = decisions[id];
    if (value === 'advance' || value === 'count') return 'advance';
    return value === 'keep' ? 'keep' : null;
  }

  function describePlan(plan) {
    const routines = Array.isArray(plan && plan.routines) ? plan.routines : [];
    const byId = new Map(routines.filter(r => r && typeof r.id === 'string').map(r => [r.id, r]));
    const byName = new Map(routines.filter(r => r && typeof r.name === 'string').map(r => [cleanName(r.name), r.id]));
    const configured = plan && plan.progression && plan.progression.cycle;
    const proposed = Array.isArray(configured) && configured.length ? configured : DEFAULT_CYCLE;
    const cycle = [...new Set(proposed.filter(id => byId.has(id)))];
    if (!cycle.length) cycle.push(...byId.keys());
    return {
      byId, byName, cycle,
      spreadsheetId: plan && plan.source && plan.source.spreadsheetId || '',
      routineId(record) {
        if (byId.has(record.routineId)) return record.routineId;
        if (byId.has(record.routine)) return record.routine;
        return byName.get(cleanName(record.routine)) || null;
      }
    };
  }

  function normalizeSeed(raw, index, info, decisions) {
    if (!raw || !validId(raw.id) || !validDate(raw.performedOn) || !positiveInteger(raw.completedSets)) return null;
    const spreadsheetId = raw.spreadsheetId || raw.source && raw.source.spreadsheetId || info.spreadsheetId;
    if (info.spreadsheetId && spreadsheetId !== info.spreadsheetId) return null;
    const plannedSets = positiveInteger(raw.plannedSets) && raw.plannedSets >= raw.completedSets ? raw.plannedSets : null;
    const isPartial = raw.status === 'partial' || plannedSets !== null && raw.completedSets < plannedSets || raw.status !== 'completed' && plannedSets === null;
    const id = raw.id;
    return {
      id, routineId: info.routineId(raw), routine: typeof raw.routine === 'string' ? raw.routine : '',
      performedOn: raw.performedOn, sourceKind: 'sheets', spreadsheetId,
      completedSets: raw.completedSets, plannedSets, isPartial,
      decision: readDecision(decisions, id),
      sourceSessionId: typeof raw.sourceSessionId === 'string' ? raw.sourceSessionId : null,
      linkedWorkoutId: validId(raw.workoutId) ? raw.workoutId : null,
      finishedAt: timestamp(raw.finishedAt) === null ? null : raw.finishedAt,
      order: Number.isFinite(raw.order) ? raw.order : index,
      importedToSheets: true
    };
  }

  function normalizeWorkout(raw, index, info, decisions) {
    if (!raw || !validId(raw.id) || !validDate(raw.performedOn) || raw.saveStatus === 'draft' || raw.status === 'draft') return null;
    if (!raw.source || info.spreadsheetId && raw.source.spreadsheetId !== info.spreadsheetId) return null;
    // Drafts and a timer alone never count as completed training.
    if (timestamp(raw.finishedAt) === null || !Array.isArray(raw.sets) || !raw.sets.length || !Array.isArray(raw.skippedSets)) return null;
    if (raw.sets.some(set => !set || !positiveInteger(set.count))) return null;
    const sourceSessionId = raw.source.sheetSessionId || raw.source.importedSessionId || null;
    return {
      id: raw.id, routineId: info.routineId(raw), routine: typeof raw.routine === 'string' ? raw.routine : '',
      performedOn: raw.performedOn, sourceKind: 'local', spreadsheetId: raw.source.spreadsheetId,
      completedSets: raw.sets.length, plannedSets: raw.sets.length + raw.skippedSets.length,
      isPartial: raw.skippedSets.length > 0,
      decision: readDecision(decisions, raw.id),
      // templateSessionId is deliberately not an import or duplicate identity.
      sourceSessionId: typeof sourceSessionId === 'string' ? sourceSessionId : null,
      linkedWorkoutId: null,
      finishedAt: raw.finishedAt,
      order: index,
      importedToSheets: !!sourceSessionId
    };
  }

  function identityKeys(session) {
    const keys = ['workout:' + session.spreadsheetId + ':' + session.id];
    if (session.linkedWorkoutId) keys.push('workout:' + session.spreadsheetId + ':' + session.linkedWorkoutId);
    if (session.sourceSessionId) keys.push('sheet:' + session.spreadsheetId + ':' + session.sourceSessionId);
    return keys;
  }

  function compareSessions(a, b) {
    if (a.performedOn !== b.performedOn) return a.performedOn < b.performedOn ? -1 : 1;
    const at = timestamp(a.finishedAt), bt = timestamp(b.finishedAt);
    if (at !== null && bt !== null && at !== bt) return at - bt;
    // A dated Sheets summary has no invented time. On a tie, a timed local
    // session follows that summary; later imports use the actual performedOn.
    if ((at === null) !== (bt === null)) return at === null ? -1 : 1;
    if (a.sourceKind === 'sheets' && b.sourceKind === 'sheets' && a.order !== b.order) return a.order - b.order;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  }

  function buildHistory(plan, workouts, decisions, info) {
    const seeded = Array.isArray(plan && plan.history) ? plan.history : Array.isArray(plan && plan.progression && plan.progression.history) ? plan.progression.history : [];
    const local = Array.isArray(workouts) ? workouts : [];
    const records = [], identities = new Map();
    let ignoredCount = 0, duplicateCount = 0;
    const entries = seeded.map((raw, index) => normalizeSeed(raw, index, info, decisions)).concat(local.map((raw, index) => normalizeWorkout(raw, index, info, decisions)));
    for (const entry of entries) {
      if (!entry) { ignoredCount++; continue; }
      const keys = identityKeys(entry), previousIndex = keys.map(key => identities.get(key)).find(value => value !== undefined);
      if (previousIndex !== undefined) {
        duplicateCount++;
        const previous = records[previousIndex];
        // A local record supplies details/decision for the same confirmed Sheet
        // session, without creating a second step in the sequence.
        if (previous.sourceKind === 'sheets' && entry.sourceKind === 'local') {
          records[previousIndex] = Object.assign({}, entry, {
            sourceSessionId: entry.sourceSessionId || previous.sourceSessionId,
            importedToSheets: true,
            decision: entry.decision || previous.decision
          });
        }
        for (const key of keys) identities.set(key, previousIndex);
        continue;
      }
      const index = records.length;
      records.push(entry);
      for (const key of keys) identities.set(key, index);
    }
    records.sort(compareSessions);
    for (const session of records) {
      session.knownRoutine = info.cycle.includes(session.routineId);
      session.advances = session.knownRoutine && (!session.isPartial || session.decision === 'advance');
    }
    return { history: records, ignoredCount, duplicateCount };
  }

  function recommend(plan, workouts, decisions) {
    const info = describePlan(plan || {}), result = buildHistory(plan || {}, workouts, decisions || {}, info);
    const { history, ignoredCount, duplicateCount } = result;
    const cycle = info.cycle;
    if (!cycle.length) return { routineId: null, status: 'no-plan', reason: 'No hay rutinas disponibles en este plan.', lastSession: history.at(-1) || null, lastAdvancingSession: null, pendingPartial: null, partials: [], nextSequence: [], history, ignoredCount, duplicateCount };
    let routineId = cycle[0], lastAdvancingSession = null, lastRelevantSession = null, pendingPartial = null;
    for (const session of history) {
      if (!session.knownRoutine) continue;
      lastRelevantSession = session;
      if (session.advances) {
        routineId = cycle[(cycle.indexOf(session.routineId) + 1) % cycle.length];
        lastAdvancingSession = session;
        pendingPartial = null;
      } else {
        routineId = session.routineId;
        pendingPartial = session.decision === 'keep' ? null : session;
      }
    }
    const lastSession = history.at(-1) || null;
    let status = lastRelevantSession ? 'ready' : 'no-history';
    const nextName = info.byId.get(routineId).name || routineId;
    let reason;
    if (pendingPartial) {
      status = 'partial-review';
      reason = 'Guardaste una sesión parcial de ' + pendingPartial.routine + '. Elige si la das por terminada o prefieres repetirla; la secuencia no avanzará sola.';
    } else if (lastRelevantSession && lastRelevantSession.isPartial && lastRelevantSession.decision === 'keep') {
      reason = 'Elegiste repetir ' + nextName + ' después de la sesión parcial. Los días sin entrenar mantienen este paso.';
    } else if (lastAdvancingSession) {
      reason = 'Después de ' + lastAdvancingSession.routine + ' corresponde ' + nextName + '. Los días sin entrenar mantienen este paso.';
    } else {
      reason = 'Empieza por ' + nextName + '. La secuencia avanzará con tus sesiones guardadas, no con el calendario.';
    }
    if (lastSession && !lastSession.knownRoutine) reason += ' La última sesión registrada usa una rutina anterior o fuera de este ciclo y no cambia su orden.';
    const start = cycle.indexOf(routineId);
    return {
      routineId, status, reason, lastSession, lastRelevantSession, lastAdvancingSession, pendingPartial,
      partials: pendingPartial ? [pendingPartial] : [],
      nextSequence: cycle.map((_, offset) => cycle[(start + offset) % cycle.length]),
      history, ignoredCount, duplicateCount
    };
  }

  return Object.freeze({ recommend, compareSessions });
});
