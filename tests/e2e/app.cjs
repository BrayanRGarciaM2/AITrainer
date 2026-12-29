const { test: base, expect } = require('playwright/test');
const { readFile } = require('node:fs/promises');
const { resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const plan = require('../../plan.json');
const url = pathToFileURL(resolve(__dirname, '../../Entrenador_365_Local.html')).href;

async function openApp(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.clock.install({ time: new Date('2027-01-05T22:59:00Z') });
  await page.clock.pauseAt(new Date('2027-01-05T23:00:00Z'));
  await page.goto(url);
  const el = selector => page.locator(selector);
  const click = id => el('#' + id).click();
  const close = () => page.keyboard.press('Escape');
  const card = i => el('.set-card').nth(i);
  const tick = seconds => page.clock.fastForward(seconds * 1000);
  await expect(el('#homeScreen')).toBeVisible();

  async function start(id) {
    if (id) {
      await el('#manualRoutine summary').click();
      await el('#routineSelect').selectOption(id);
    }
    await click('startButton');
    await expect(el('#workoutScreen')).toBeVisible();
  }

  async function record(i = 0, count = 10, { kg, rir, note } = {}) {
    const row = card(i);
    const field = name => row.locator('[id$="-' + name + '"]');
    if (kg != null) await field('weight').fill(String(kg));
    await field('reps').fill(String(count));
    if (rir != null) await field('rir').fill(String(rir));
    if (note) {
      await field('note-toggle').click();
      await field('note').fill(note);
    }
    await field('done').click();
    await expect(row).toContainText('Registrada');
  }

  async function summary() {
    await click('finishButton');
    if (await el('#confirmModal').isVisible()) await click('confirmAction');
    await expect(el('#summaryScreen')).toBeVisible();
  }

  async function save(choice) {
    if (choice) await click(choice === 'keep' ? 'partialKeep' : 'partialAdvance');
    await click('saveButton');
    await expect(el('#saveNotice')).toContainText('Guardado localmente');
    await click('newSessionButton');
    await expect(el('#homeScreen')).toBeVisible();
  }

  async function partial(choice = 'advance', opts = {}) {
    await start(opts.routine);
    await record(0, opts.count, opts);
    await tick(5);
    await summary();
    await save(choice);
  }

  async function download(selector) {
    const [file] = await Promise.all([page.waitForEvent('download'), el(selector).click()]);
    return JSON.parse(await readFile(await file.path(), 'utf8'));
  }

  async function backup() {
    await click('dataButton');
    const data = await download('#exportDataButton');
    await close();
    return data;
  }

  async function upload(data, kind = 'history', message) {
    const [chooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      click(kind === 'plan' ? 'refreshButton' : 'importHistoryButton'),
    ]);
    await chooser.setFiles({ name: 'test.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(data)) });
    await expect(el('#toast')).toContainText(message || (kind === 'plan' ? 'Plan local actualizado' : /importados|Datos recuperados/));
  }

  async function review(fields) {
    await click('reviewButton');
    for (const [key, value] of Object.entries(fields)) {
      const input = el('#checkin' + key);
      if (key === 'Energy') await input.selectOption(String(value));
      else await input.fill(String(value));
    }
    await click('saveCheckinButton');
    await expect(el('#toast')).toContainText('Revisión guardada');
    await close();
  }

  return { page, errors, el, click, close, card, tick, start, record, summary, save,
    partial, download, backup, upload, review };
}

const test = base.extend({
  app: async ({ page }, use) => {
    const app = await openApp(page);
    await use(app);
    expect(app.errors).toEqual([]);
  },
  fresh: async ({ browser }, use) => {
    const context = await browser.newContext({ timezoneId: 'America/Bogota', locale: 'es-CO' });
    try {
      const app = await openApp(await context.newPage());
      await use(app);
      expect(app.errors).toEqual([]);
    } finally { await context.close(); }
  },
});
module.exports = { test, expect, plan };
