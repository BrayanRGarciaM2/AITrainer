const { test, expect } = require('./app.cjs');
const fixture = require('../plan-fixture.cjs');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

test('HU-22 · historial con datos de referencia, descanso y decisión dentro del detalle', async ({app:a}) => {
  await a.upload(fixture(), 'plan');
  await a.partial('keep');
  await expect(a.el('#sheetHistoryList article')).toHaveCount(5);
  await expect(a.el('#sheetHistoryList button')).toHaveCount(0);
  await expect(a.el('#historyList article')).toHaveCount(1);
  await expect(a.el('#historyList')).toContainText('Guardada sin avanzar');
  await a.el('[data-history-view]').click();
  await expect(a.el('#historyContent')).toContainText('10 reps');
  await expect(a.el('#historyContent input, #historyContent textarea')).toHaveCount(0);
  await a.el('#historyContent summary').click();
  await expect(a.el('#historyContent details')).toContainText('cuenta atrás 00:05');
  await expect(a.el('#historyContent')).toContainText(/sin avanzar|mantener|no cuenta/i);
});

test('HU-23 · exportación individual, historial sin referencias y conversión a CSV', async ({app:a}, info) => {
  await a.upload(fixture(), 'plan');
  await a.partial('keep',{kg:13,count:11,rir:2,note:'Serie medida'});
  const id = await a.el('[data-history-export]').getAttribute('data-history-export');
  const individual = await a.download('[data-history-export]');
  expect(individual.workout.id).toBe(id);
  const all = await a.download('#exportAllButton');
  expect(all.workouts).toEqual([individual.workout]);
  expect(all.progressionDecisions[id]).toBe('keep');
  await expect(a.el('#historyList')).toContainText('pendiente de pasar a Sheets');
  const file = info.outputPath('historial.json');
  fs.writeFileSync(file, JSON.stringify(all));
  execFileSync(process.env.PYTHON || 'python3', [path.resolve(__dirname, '../../convertir_entrenamiento.py'), file]);
  const lines = fs.readFileSync(info.outputPath('historial.csv'), 'utf8').trim().split(/\r?\n/);
  expect(lines).toHaveLength(2);
  for (const text of [id,'13','repeticiones','11','Serie medida']) expect(lines[1]).toContain(text);
});

test('HU-24 · copia completa recuperada en un contexto vacío', async ({app:a, fresh}) => {
  await a.upload(fixture(), 'plan');
  await a.review({Notes:'Referencia para restaurar'});
  await a.partial('advance');
  await a.start();
  await a.record(0, 12);
  await a.click('pauseSessionButton');
  const data = await a.backup();
  await expect(a.el('#toast')).toContainText('Se inició la descarga');
  expect(data.plan.history).toHaveLength(5);
  expect(data.store.progress.checkins[0].notes).toBe('Referencia para restaurar');
  expect(data.store.workouts).toHaveLength(1);
  expect(data.store.progressionDecisions[data.store.workouts[0].id]).toBe('advance');
  expect(data.store.draft.id).toBeTruthy();
  await fresh.upload(data);
  await fresh.page.reload();
  await expect(fresh.el('#selectedRoutineHeading')).toHaveText('Inferior B');
  const copy = await fresh.backup();
  expect(copy.plan.history).toEqual(data.plan.history);
  for (const key of ['workouts','progressionDecisions','progress','draft'])
    expect(copy.store[key]).toEqual(data.store[key]);
  await fresh.click('resumeButton');
  await expect(fresh.card(0).locator('[id$="-reps"]')).toHaveValue('12');
});

test('HU-25 · no duplicar y rechazar una copia contradictoria sin pérdidas', async ({app:a,fresh}) => {
  await a.partial();
  const data = await a.backup();
  await fresh.upload(data);
  await fresh.upload(data, 'history', /Datos recuperados · 0 entrenamientos/);
  const before = (await fresh.backup()).store;
  expect(before.workouts).toHaveLength(1);
  const conflict = await a.download('#exportAllButton');
  conflict.workouts[0].sets[0].count = 18;
  conflict.workouts.unshift({...conflict.workouts[0],id:'otro-entrenamiento'});
  await fresh.upload(conflict, 'history', /datos distintos/);
  await expect(fresh.el('#globalError')).toContainText('No se importó nada');
  await fresh.page.reload();
  expect((await fresh.backup()).store.workouts).toEqual(before.workouts);
  expect((await fresh.backup()).store.progressionDecisions).toEqual(before.progressionDecisions);
});
