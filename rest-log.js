/* Entrenador 365: measurements of the rest TIMER, not proof of actual rest. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EntrenadorRestLog = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const REASONS = ['timer_completed', 'ended_early', 'restarted', 'replaced', 'session_finished'];
  const finite = n => typeof n === 'number' && Number.isFinite(n);
  const seconds = n => Math.round(n) / 1000;
  const safeText = text => typeof text === 'string' && text.length > 0 && text.length <= 200 && !text.includes('\u0000');
  const timestamp = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(value) && Number.isFinite(Date.parse(value));
  const metaOf = timer => timer && timer.kind === 'rest' && timer.restMeta && timer.restMeta.schema === 1 && safeText(timer.restMeta.id) && finite(timer.restMeta.startedAt) && finite(timer.restMeta.pausedMillis) && timer.restMeta.pausedMillis >= 0 && finite(timer.restMeta.plannedSeconds) && timer.restMeta.plannedSeconds > 0 ? timer.restMeta : null;

  function start(draft, now, afterSetId) {
    if (!draft || !draft.timer || draft.timer.kind !== 'rest' || !finite(now)) return null;
    const timer = draft.timer;
    if (metaOf(timer) && !timer.restMeta.closed) return timer.restMeta;
    if (!finite(timer.original) || timer.original <= 0 || !finite(timer.total) || timer.total <= 0) return null;
    const count = Array.isArray(draft.restLog) ? draft.restLog.length : 0;
    const base = String(draft.id || 'session').replace(/[^A-Za-z0-9_.:-]/g, '').slice(0, 100);
    timer.restMeta = {
      schema: 1, id: 'rest:' + base + ':' + Math.round(now) + ':' + count,
      afterSetId: safeText(afterSetId) ? afterSetId : null,
      startedAt: now, pausedMillis: 0, pauseStartedAt: null,
      plannedSeconds: timer.original, closed: false
    };
    return timer.restMeta;
  }

  function pause(timer, now) {
    const meta = metaOf(timer);
    if (!meta || meta.closed || !finite(now) || meta.pauseStartedAt != null) return;
    meta.pauseStartedAt = Math.max(meta.startedAt, now);
  }

  function resume(timer, now) {
    const meta = metaOf(timer);
    if (!meta || meta.closed || !finite(now) || !finite(meta.pauseStartedAt)) return;
    meta.pausedMillis += Math.max(0, now - meta.pauseStartedAt);
    meta.pauseStartedAt = null;
  }

  function close(draft, reason, now) {
    const timer = draft && draft.timer, meta = metaOf(timer);
    if (!meta || meta.closed || !finite(now)) return null;
    if (!REASONS.includes(reason)) throw new Error('El motivo del cierre del temporizador no es válido.');
    let endedAt = now;
    // When a background tab wakes up late, the timer ended at its deadline.
    // We do not label the whole inactive-tab interval as actual rest.
    const pauseBeganAfterDeadline = timer.paused && finite(meta.pauseStartedAt) && finite(timer.deadline) && meta.pauseStartedAt >= timer.deadline;
    if ((!timer.paused || pauseBeganAfterDeadline) && finite(timer.deadline) && now >= timer.deadline) {
      reason = 'timer_completed';
      endedAt = timer.deadline;
    }
    endedAt = Math.max(meta.startedAt, endedAt);
    const elapsedMillis = endedAt - meta.startedAt;
    const openPause = finite(meta.pauseStartedAt) ? Math.max(0, endedAt - meta.pauseStartedAt) : 0;
    const pausedMillis = Math.min(elapsedMillis, meta.pausedMillis + openPause);
    const event = {
      id: meta.id, afterSetId: meta.afterSetId, measurement: 'timer',
      plannedSeconds: meta.plannedSeconds, targetSeconds: timer.total,
      startedAt: new Date(meta.startedAt).toISOString(), endedAt: new Date(endedAt).toISOString(),
      elapsedSeconds: seconds(elapsedMillis), activeSeconds: seconds(elapsedMillis - pausedMillis),
      pausedSeconds: seconds(pausedMillis), reason
    };
    validateIntervals([event]);
    if (!Array.isArray(draft.restLog)) draft.restLog = [];
    if (!draft.restLog.some(previous => previous.id === event.id)) draft.restLog.push(event);
    meta.closed = true;
    return event;
  }

  function validateIntervals(raw) {
    if (!Array.isArray(raw) || raw.length > 10000) throw new Error('El registro de temporizadores no es válido.');
    const seen = new Set();
    for (const item of raw) {
      if (!item || typeof item !== 'object' || !safeText(item.id) || seen.has(item.id) || item.measurement !== 'timer' || item.afterSetId !== null && !safeText(item.afterSetId)) throw new Error('La identidad de un descanso registrado no es válida.');
      seen.add(item.id);
      if (!REASONS.includes(item.reason) || !timestamp(item.startedAt) || !timestamp(item.endedAt)) throw new Error('Las fechas de un descanso registrado no son válidas.');
      if (!finite(item.plannedSeconds) || item.plannedSeconds <= 0 || item.plannedSeconds > 86400 || !finite(item.targetSeconds) || item.targetSeconds <= 0 || item.targetSeconds > 86400) throw new Error('La duración programada del descanso no es válida.');
      for (const key of ['elapsedSeconds', 'activeSeconds', 'pausedSeconds']) if (!finite(item[key]) || item[key] < 0 || item[key] > 31622400) throw new Error('La duración registrada del temporizador no es válida.');
      if (Math.abs(item.activeSeconds + item.pausedSeconds - item.elapsedSeconds) > 0.004 || Math.abs((Date.parse(item.endedAt) - Date.parse(item.startedAt)) / 1000 - item.elapsedSeconds) > 0.004) throw new Error('Los tiempos registrados del temporizador son inconsistentes.');
    }
    return JSON.parse(JSON.stringify(raw));
  }

  return Object.freeze({ start, pause, resume, close, validateIntervals });
});
