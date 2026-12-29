const { test, expect, plan } = require('./app.cjs');

test('HU-18 · revisión tras cuatro sesiones contabilizadas, independientemente del calendario', async ({ app: a }) => {
  await a.review({ Notes:'Inicio' });
  await a.click('reviewButton');
  const interval = a.el('#reviewInterval');
  await expect(interval).toHaveValue('8');
  for (const value of ['12','8','4']) {
    await interval.selectOption(value);
    await expect(interval).toHaveValue(value);
  }
  await a.close();
  await a.tick(86400 * 15);
  await a.page.reload();
  await a.partial('keep');
  await expect(a.el('#reviewCount')).toHaveText('0 de 4 sesiones desde la revisión');
  for (let i=1; i<=4; i++) {
    await a.partial();
    await expect(a.el('#reviewCount')).toHaveText(i+' de 4 sesiones desde la revisión');
    if (i<4) await expect(a.el('#reviewHeading')).not.toContainText('Es momento');
  }
  await expect(a.el('#reviewHeading')).toContainText('Es momento');
});

test('HU-19 · referencia opcional, revisión completa y nota sin medidas', async ({ app: a }) => {
  await expect(a.el('#startButton')).toBeEnabled();
  await a.click('reviewButton');
  await a.click('saveCheckinButton');
  await expect(a.el('#reviewError')).toBeVisible();
  await a.close();
  await a.review({Date:'2027-01-01',Weight:75,Waist:83,Energy:5,Notes:'Inicio'});
  await a.review({Notes:'Solo nota'});
  const data = await a.backup();
  const [first,last] = data.store.progress.checkins;
  expect(first).toMatchObject({performedOn:'2027-01-01',weightKg:75,waistCm:83,energy:5,notes:'Inicio'});
  expect(last.notes).toBe('Solo nota');
  for (const k of ['weightKg','waistCm','energy']) expect(last[k] == null).toBe(true);
  expect(data.plan.routines).toEqual(plan.routines);
  await expect(a.el('#selectedRoutineHeading')).toHaveText('Superior A');
});

test('HU-20 · medidas comunes y series comparables con distintas cargas y RIR', async ({ app: a }) => {
  await a.review({Date:'2027-01-01',Weight:77,Waist:81});
  await a.review({Date:'2027-01-02',Weight:75,Energy:3});
  await a.partial('keep',{kg:12,rir:3,count:10});
  await a.partial('keep',{kg:15,rir:1,count:9});
  await a.click('reviewButton');
  const metrics = a.el('#measurementSummary > div');
  await expect(metrics.nth(0)).toContainText('-2 kg');
  await expect(metrics.nth(1)).toContainText('Sin comparación');
  await expect(metrics.nth(2)).toContainText('Sin comparación');
  const pair = a.el('#trainingComparison .history-set');
  await expect(pair).toHaveCount(1);
  for (const s of ['Press de pecho en suelo','serie 1','10 → 9 reps','12 kg por mancuerna → 15 kg por mancuerna','RIR 3 → 1'])
    await expect(pair).toContainText(s);
});

test('HU-21 · caminata y descanso no cuentan como entrenamiento', async ({ app: a }) => {
  await a.review({Notes:'Inicio'});
  for (const kind of ['walk','rest']) {
    await a.click('restDayButton');
    await a.el('#restDayKind').selectOption(kind);
    if (kind==='walk') await a.el('#restDayMinutes').fill('23');
    await a.el('#restDayNotes').fill('Nota '+kind);
    await a.click('saveRestDayButton');
  }
  await a.page.reload();
  const {store} = await a.backup();
  expect(store.workouts).toEqual([]);
  expect(store.progress.restDays).toHaveLength(2);
  expect(store.progress.restDays[0]).toMatchObject({kind:'walk',minutes:23,notes:'Nota walk',performedOn:'2027-01-05'});
  expect(store.progress.restDays[1]).toMatchObject({kind:'rest',notes:'Nota rest'});
  expect(store.progress.restDays[1].minutes == null).toBe(true);
  await expect(a.el('#selectedRoutineHeading')).toHaveText('Superior A');
  await expect(a.el('#reviewCount')).toHaveText('0 de 8 sesiones desde la revisión');
});

test('HU-20 · excluir series con otra identidad al comparar', async ({ app:a }) => {
  await a.partial('keep');
  const original = (await a.download('[data-history-export]')).workout;
  const changes = [
    {exercise:'Otro ejercicio'}, {side:'Derecho'}, {number:3},
    {unit:'seconds',rir:null}, {loadType:'total'},
  ];
  const others = changes.map((patch, i) => ({
    ...original, id:'variante-'+i, sets:[{...original.sets[0], ...patch}],
  }));
  others.push({...original,id:'otra-fuente',source:{...original.source,spreadsheetId:'otro-origen'}});
  await a.upload({schema:'entrenador365.backup.v1',workouts:others});
  await expect(a.el('#historyList article')).toHaveCount(7);
  await a.click('reviewButton');
  await expect(a.el('#trainingComparison')).toContainText('Necesitas repetir un ejercicio');
});
