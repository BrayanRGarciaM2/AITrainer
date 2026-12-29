const { test, expect } = require('./app.cjs');

test('HU-06 · 6 minutos, 8 minutos y Ya calenté no generan descansos', async ({ app: a }) => {
  await a.start();
  await a.click('warmup6Button');
  await expect(a.el('#timerTime')).toHaveText('06:00');
  await a.tick(10);
  await expect(a.el('#timerTime')).toHaveText('05:50');
  await a.click('warmup8Button');
  await expect(a.el('#timerTime')).toHaveText('08:00');
  await a.click('warmupDoneButton');
  await expect(a.el('#warmupNotice')).toBeHidden();
  await expect(a.el('#progressLabel')).toContainText('0 de 12');
  await a.click('pauseSessionButton');
  const { store } = await a.backup();
  expect(store.draft.warmupDone).toBe(true);
  expect(store.draft.restLog).toEqual([]);
  expect(store.workouts).toEqual([]);
});

test('HU-07 · ajustes persistentes y permiso de pantalla denegado', async ({ app: a }) => {
  await a.page.evaluate(() => {
    window.wakeRequests = [];
    Object.defineProperty(navigator, 'wakeLock', { value: {
      async request(mode) {
        window.wakeRequests.push(mode);
        throw new DOMException('Permiso denegado', 'NotAllowedError');
      },
    } });
  });
  await a.start();
  await a.click('settingsButton');
  await a.el('#soundSetting').check();
  await a.el('#wakeSetting').check();
  await a.close();
  expect(await a.page.evaluate(() => window.wakeRequests)).toContain('screen');
  await expect(a.el('#soundButton')).toHaveAttribute('aria-label', 'Desactivar sonido');
  await a.record();
  await a.tick(120);
  await expect(a.el('#timerCaption')).toHaveText('Listo para continuar');
  await a.page.reload();
  await a.click('settingsButton');
  for (const selector of ['#soundSetting', '#wakeSetting']) {
    await expect(a.el(selector)).toBeChecked();
    await a.el(selector).uncheck();
    await expect(a.el(selector)).not.toBeChecked();
  }
  await a.close();
  await a.click('resumeButton');
  await a.summary();
  await a.save('advance');
});

test('HU-12 · pausas, ampliación, reinicio, final anticipado y pestaña inactiva', async ({ app: a }) => {
  await a.start();
  await a.record();
  await a.tick(10);
  await a.click('pauseTimerButton');
  await a.tick(8);
  await expect(a.el('#timerTime')).toHaveText('01:50');
  await a.click('addTimerButton');
  await expect(a.el('#timerTime')).toHaveText('02:05');
  await a.click('pauseTimerButton');
  await a.tick(5);
  await a.click('resetTimerButton');
  await expect(a.el('#timerTime')).toHaveText('02:00');
  await a.tick(6);
  await a.click('skipTimerButton');
  await a.click('nextExerciseButton');
  await a.record();
  await expect(a.el('#timerTime')).toHaveText('01:30');
  // Simula que el navegador despierta diez minutos después, sin ejecutar cada tick.
  await a.tick(600);
  await a.summary();
  await a.save('advance');
  const w = (await a.backup()).store.workouts[0];
  expect(w.restIntervals).toHaveLength(3);
  const [first, second, last] = w.restIntervals;
  expect(first).toMatchObject({ afterSetId:w.sets[0].id, reason:'restarted', plannedSeconds:120,
    targetSeconds:135, activeSeconds:15, pausedSeconds:8, elapsedSeconds:23 });
  expect(Date.parse(first.endedAt)-Date.parse(first.startedAt)).toBe(23000);
  expect(second).toMatchObject({reason:'ended_early',activeSeconds:6,pausedSeconds:0});
  expect(last).toMatchObject({reason:'timer_completed',activeSeconds:90,afterSetId:w.sets[1].id});
  expect(Date.parse(last.endedAt)-Date.parse(last.startedAt)).toBe(90000);
});

test('HU-12 · un temporizador antiguo no inventa intervalos', async ({ app: a, fresh }) => {
  await a.start();
  await a.record();
  await a.click('pauseSessionButton');
  const old = await a.download('#backupDraftButton');
  delete old.activeDraft.timer.restMeta;
  await fresh.upload(old);
  await fresh.click('resumeButton');
  await fresh.tick(125);
  await fresh.summary();
  await fresh.save('keep');
  expect((await fresh.backup()).store.workouts[0].restIntervals || []).toEqual([]);
});

test('HU-13 · el reloj incluye los descansos y no bloquea a los 60 minutos', async ({ app: a }) => {
  await a.start();
  await a.record();
  await a.tick(3599);
  await expect(a.el('#elapsedLabel')).toContainText('59:59');
  await expect(a.el('#hourNotice')).toBeHidden();
  await a.tick(1);
  await expect(a.el('#hourNotice')).toBeVisible();
  await a.record(1);
  await a.summary();
  await expect(a.el('#summaryTime')).toHaveText('60:00');
  await expect(a.el('#summaryCount')).toHaveText('2');
});
