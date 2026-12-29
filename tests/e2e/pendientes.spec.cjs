const { test, expect } = require('./app.cjs');

// Pruebas de aceptación activas. Las ausencias deben aparecer como fallos.
test('HU-14 · reiniciar el tiempo sin perder resultados ni descanso', async ({app:a}) => {
  await a.start();
  await a.tick(590);
  await a.record(0, 11);
  await a.tick(10);
  const reset = a.page.getByRole('button', {name:/reiniciar tiempo de entrenamiento/i});
  await expect(reset).toBeVisible();
  await reset.click();
  await expect(a.el('#elapsedLabel')).toContainText('00:00');
  await expect(a.el('#timerTime')).toHaveText('01:50');
  await a.page.reload();
  await a.click('resumeButton');
  await a.tick(35*60);
  await a.summary();
  await expect(a.el('#summaryTime')).toHaveText('35:00');
  await a.save('advance');
  const [workout] = (await a.backup()).store.workouts;
  expect(workout.durationSeconds).toBe(2100);
  expect(workout.sets[0].count).toBe(11);
});

test('HU-29 · la guía muestra el calentamiento de Inferior B al cambiar de rutina', async ({app:a}) => {
  await expect(a.el('#selectedRoutineHeading')).toHaveText('Superior A');
  await a.start('inferior-b');
  await expect(a.el('#workoutTitle')).toContainText('Inferior B');
  const guide = a.page.getByRole('button',{name:/calentamiento|calentar/i})
    .filter({hasNotText:/min|terminar|ya calenté/i});
  await expect(guide.first()).toBeVisible();
  await guide.first().click();
  await expect(a.page.getByText(/calentamiento.*inferior b|inferior b.*calentamiento/i).first()).toBeVisible();
});
