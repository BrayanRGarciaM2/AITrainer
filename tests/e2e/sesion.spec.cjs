const { test, expect, plan } = require('./app.cjs');

test('HU-01 HU-02 HU-15 · rutina completa, secuencia y restauración', async ({ app: a, fresh }) => {
  const routine = plan.routines[0];
  await a.start();
  await expect(a.el('#queueList strong')).toHaveText(routine.exercises.map(e => e.name));
  for (const [i, e] of routine.exercises.entries()) {
    if (i) await a.click('nextExerciseButton');
    await expect(a.el('.set-card')).toHaveCount(e.sets.length);
    for (const [j, set] of e.sets.entries()) {
      await expect(a.card(j)).toHaveAttribute('data-set', set.id);
      await a.record(j, e.min);
    }
  }
  await a.summary();
  await expect(a.el('#progressionChoice')).toBeHidden();
  await a.save();
  await a.tick(86400 * 5);
  await a.page.reload();
  await expect(a.el('#selectedRoutineHeading')).toHaveText('Inferior A');
  await expect(a.el('#lastWorkoutLabel')).toContainText('Superior A');
  await expect(a.el('#recommendationReason')).toContainText('Superior A');
  await expect(a.el('#sequenceTrack strong')).toHaveText(['Inferior A','Superior B','Inferior B','Superior A']);
  const snapshot = await a.backup();
  expect(snapshot.store.workouts[0].sets).toHaveLength(12);
  expect(snapshot.store.draft).toBeNull();
  await fresh.upload(snapshot);
  await expect(fresh.el('#selectedRoutineHeading')).toHaveText('Inferior A');
});

test('HU-02 HU-28 · rechazo de plan inválido, versión y sesiones independientes', async ({ app: a }) => {
  await a.upload({ ...plan, routines: [] }, 'plan', /no es un plan compatible/);
  await a.partial('keep');
  const old = (await a.backup()).store.workouts[0];
  await a.start();
  await a.record();
  await a.click('pauseSessionButton');
  const draft = (await a.backup()).store.draft;
  expect(draft.id).not.toEqual(old.id);
  const next = structuredClone(plan);
  next.version = 'demo-v2';
  next.routines[0].exercises[0].name = 'Ejercicio actualizado';
  await a.upload(next, 'plan');
  const data = await a.backup();
  expect(data.plan.version).toBe('demo-v2');
  expect(data.store.workouts).toEqual([old]);
  expect(data.store.draft.session).toEqual(draft.session);
  await a.click('resumeButton');
  await expect(a.el('#exerciseContainer h2')).toHaveText(old.sets[0].exercise);
  await a.summary();
  await a.save('keep');
  const saved = (await a.backup()).store.workouts;
  expect(saved.map(w => w.id)).toEqual([old.id, draft.id]);
  expect(saved.map(w => w.source.planVersion)).toEqual([plan.version, plan.version]);
  await a.start();
  await expect(a.el('#exerciseContainer h2')).toHaveText('Ejercicio actualizado');
});

test('HU-03 · la selección manual determina el siguiente paso', async ({ app: a }) => {
  await expect(a.el('#selectedRoutineHeading')).toHaveText('Superior A');
  await a.partial('advance', { routine: 'superior-b' });
  await expect(a.el('#historyList h3')).toHaveText('Superior B');
  await expect(a.el('#selectedRoutineHeading')).toHaveText('Inferior B');
});

test('HU-04 HU-05 · recarga, reanudación y descarte con respaldo', async ({ app: a }) => {
  await a.start();
  await a.click('nextExerciseButton');
  await a.record(0, 14);
  await a.tick(10);
  await a.page.reload();
  await a.click('resumeButton');
  await expect(a.el('#exerciseContainer h2')).toHaveText('Remo unilateral apoyado');
  await expect(a.card(0).locator('[id$="-reps"]')).toHaveValue('14');
  await expect(a.el('#timerTime')).toHaveText('01:20');
  await a.click('pauseSessionButton');
  const { store } = await a.backup();
  await a.click('discardButton');
  await expect(a.el('#confirmTitle')).toContainText('descartar');
  const rescue = await a.download('#confirmAction');
  expect(rescue.activeDraft.id).toBe(store.draft.id);
  expect(rescue.activeDraft.results).toEqual(store.draft.results);
  await expect(a.el('#toast')).toHaveText('Descarga iniciada y borrador descartado.');
  await a.page.reload();
  await expect(a.el('#restoreCard')).toBeHidden();
});

test('HU-08 HU-09 HU-16 · guía, navegación, resumen y cambio de fecha', async ({ app: a }) => {
  await a.start();
  await a.record(0, 14);
  await a.tick(65);
  await expect(a.el('#progressLabel')).toContainText('1 de 12');
  await a.click('openGuideButton');
  const guide = plan.routines[0].exercises[0].guide;
  for (const key of ['preparation','steps','checks','adaptations'])
    await expect(a.el('#guideContent')).toContainText(guide[key]);
  await expect(a.el('#guideContent a')).toHaveAttribute('href', guide.url);
  await expect(a.el('#guideContent a')).toHaveAttribute('target','_blank');
  // El navegador abre la URL real, pero la respuesta es local y no depende de terceros.
  await a.page.context().route(guide.url, route => route.fulfill({ body:'Técnica de prueba', contentType:'text/html' }));
  const [popup] = await Promise.all([a.page.waitForEvent('popup'), a.el('#guideContent a').click()]);
  await expect(popup).toHaveURL(guide.url);
  await popup.close();
  await a.close();
  await a.click('nextExerciseButton');
  await expect(a.el('#exerciseContainer')).toContainText('EJERCICIO 2 DE 4');
  await expect(a.el('.set-card')).toHaveCount(4);
  await a.click('previousExerciseButton');
  await a.summary();
  await expect(a.el('#summarySubtitle')).toContainText('Superior A');
  await expect(a.el('#summaryTime')).toHaveText('01:05');
  await expect(a.el('#summaryCount')).toHaveText('1');
  await expect(a.el('#summaryList')).toContainText('Press de pecho en suelo');
  await expect(a.el('#summaryList')).toContainText('14 reps');
  await a.click('returnWorkoutButton');
  await expect(a.card(0).locator('[id$="-reps"]')).toHaveValue('14');
  await a.summary();
  await a.el('#workoutDate').fill('2027-01-03');
  await a.save('advance');
  expect((await a.backup()).store.workouts[0].performedOn).toBe('2027-01-03');
});

test('HU-10 · unidades, notas, lados y resultados fuera de objetivo', async ({ app: a }) => {
  await a.start();
  await expect(a.card(0)).toContainText('kg por mancuerna');
  await a.record(0, 14, {rir: 2, note:'Prueba de carga'});
  await expect(a.el('#timerTime')).toHaveText('02:00');
  await a.click('nextExerciseButton');
  await expect(a.card(0)).toContainText('una mancuerna');
  await a.record(0, 11);
  await a.record(1, 12);
  await a.summary();
  await a.save('advance');
  await a.start('inferior-b');
  await expect(a.card(0)).toContainText('kg totales');
  await a.record();
  for (let i=0; i<4; i++) await a.click('nextExerciseButton');
  await expect(a.el('#exerciseContainer')).toContainText('peso corporal');
  await expect(a.card(0).locator('[id$="-rir"]')).toHaveCount(0);
  await a.record(0, 25);
  await a.summary();
  await a.save('keep');
  const [upper,lower] = (await a.backup()).store.workouts;
  expect(upper.sets[0]).toMatchObject({loadType:'perDumbbell',count:14,unit:'reps',rir:2,note:'Prueba de carga'});
  expect(upper.sets[1].loadType).toBe('single');
  expect(upper.sets[1].side).not.toBe(upper.sets[2].side);
  expect(lower.sets[0].loadType).toBe('total');
  expect(lower.sets[1]).toMatchObject({unit:'seconds',count:25,weightKg:0,rir:null,loadType:'bodyweight'});
});

test('HU-11 · corregir y omitir sin reescribir el historial', async ({ app: a }) => {
  await a.start();
  await a.record();
  await a.card(0).getByText('Editar').click();
  await a.record(0, 13);
  await a.card(1).getByText('Omitir').click();
  await expect(a.card(1)).toContainText('Omitida');
  await a.summary();
  await a.save('keep');
  const before = (await a.backup()).store.workouts[0];
  expect(before.sets.map(s => s.count)).toEqual([13]);
  expect(before.skippedSets[0].id).toBe(plan.routines[0].exercises[0].sets[1].id);
  expect(before.skippedSets[0]).not.toHaveProperty('count');
  await a.el('[data-history-view]').click();
  await expect(a.el('#historyContent input, #historyContent textarea')).toHaveCount(0);
  await a.close();
  expect((await a.backup()).store.workouts[0]).toEqual(before);
});

for (const choice of ['keep','advance']) {
  test('HU-15 HU-17 · guardado parcial con decisión ' + choice, async ({ app: a, fresh }) => {
    await a.start();
    await a.click('finishButton');
    await expect(a.el('#toast')).toContainText('al menos una serie');
    await a.record();
    await a.summary();
    await a.click('saveButton');
    await expect(a.el('#saveNotice')).toContainText('Elige si quieres avanzar');
    await a.el('#workoutDate').fill('');
    await a.click('saveButton');
    await expect(a.el('#toast')).toContainText('fecha válida');
    await a.el('#workoutDate').fill('2027-01-05');
    await a.save(choice);
    const next = choice === 'keep' ? 'Superior A' : 'Inferior A';
    await expect(a.el('#selectedRoutineHeading')).toHaveText(next);
    const snapshot = await a.backup();
    const [workout] = snapshot.store.workouts;
    expect(snapshot.store.draft).toBeNull();
    expect(snapshot.store.progressionDecisions[workout.id]).toBe(choice);
    await fresh.upload(snapshot);
    await expect(fresh.el('#selectedRoutineHeading')).toHaveText(next);
    const recovered = (await fresh.backup()).store;
    expect(recovered.workouts).toEqual([workout]);
    expect(recovered.progressionDecisions[workout.id]).toBe(choice);
  });
}
