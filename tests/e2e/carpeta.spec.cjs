const { test, expect } = require('./app.cjs');
const path = require('node:path');

// Chrome necesita un origen HTTP para su sistema de archivos privado.
// Playwright sirve el mismo HTML sin iniciar un servidor ni usar la red.
test.beforeEach(async ({ app: a }) => {
  const url = 'http://localhost/Entrenador_365_Local.html';
  await a.page.route(url, route => route.fulfill({
    path: path.resolve(__dirname, '../../Entrenador_365_Local.html'),
    contentType: 'text/html; charset=utf-8',
  }));
  await a.page.goto(url);
  await expect(a.el('#homeScreen')).toBeVisible();
});

// Solo sustituimos el diálogo nativo. Los archivos se leen y escriben mediante
// File System Access en el almacenamiento privado del perfil temporal de Chrome.
async function picker(page, initial) {
  await page.evaluate(async data => {
    const root = await navigator.storage.getDirectory();
    const dir = await root.getDirectoryHandle('E2E', {create:true});
    if (data) {
      const file = await dir.getFileHandle('entrenador-datos.json', {create:true});
      const out = await file.createWritable();
      await out.write(JSON.stringify(data));
      await out.close();
    }
    window.showDirectoryPicker = async options => {
      window.requestedMode = options.mode;
      return dir;
    };
    window.readBackup = async () => {
      const handle = await dir.getFileHandle('entrenador-datos.json');
      return JSON.parse(await (await handle.getFile()).text());
    };
    const original = FileSystemFileHandle.prototype.createWritable;
    FileSystemFileHandle.prototype.createWritable = async function(...args) {
      if (window.holdWrite) await new Promise(resolve => { window.resumeWrite = resolve; });
      if (this.name === window.failWrite) throw new DOMException('Prueba de escritura', 'NotAllowedError');
      return original.apply(this,args);
    };
  }, initial);
}

test('HU-26 · leer y combinar antes de escribir, autoguardar y desconectar', async ({app:a, fresh}) => {
  await fresh.partial('advance');
  const initial = await fresh.backup();
  await a.review({Notes:'Dato local'});
  await picker(a.page, initial);
  await a.click('dataButton');
  await a.click('connectFolderButton');
  await expect(a.el('#dataFolderStatus')).toContainText('También guardado en la carpeta');
  expect(await a.page.evaluate(() => window.requestedMode)).toBe('readwrite');
  const read = () => a.page.evaluate(() => window.readBackup());
  const merged = await read();
  expect(merged.store.workouts).toEqual(initial.store.workouts);
  expect(merged.store.progress.checkins[0].notes).toBe('Dato local');
  await a.close();
  await expect(a.el('#selectedRoutineHeading')).toHaveText('Inferior A');
  await a.review({Notes:'Segundo dato'});
  // Esperar al cierre de los archivos antes de leerlos. Una lectura simultánea
  // puede quedar invalidada al sustituir el respaldo anterior en Chrome.
  await expect(a.el('#quickDataDetail')).toContainText('copia en carpeta pendiente');
  await a.tick(1);
  await expect(a.el('#quickDataStatus')).toHaveText('Navegador + carpeta');
  expect((await read()).store.progress.checkins).toHaveLength(2);
  await a.click('dataButton');
  await a.click('disconnectFolderButton');
  await expect(a.el('#dataFolderStatus')).toContainText('Carpeta sin conectar');
  await a.close();
  await a.review({Notes:'Solo local'});
  await a.tick(5);
  expect((await read()).store.progress.checkins).toHaveLength(2);
  expect((await a.backup()).store.progress.checkins).toHaveLength(3);
});

test('HU-26 · rechazar un respaldo inválido sin sobrescribirlo', async ({app:a}) => {
  await picker(a.page, {schema:'incompatible'});
  await a.click('dataButton');
  await a.click('connectFolderButton');
  await expect(a.el('#dataError')).toBeVisible();
  await expect(a.el('#dataFolderStatus')).not.toContainText('También guardado');
  expect(await a.page.evaluate(() => window.readBackup())).toEqual({schema:'incompatible'});
});

test('HU-27 · pendiente, escribiendo, éxito y fallo de vista o archivo principal', async ({app:a}) => {
  await picker(a.page);
  const status = a.el('#dataFolderStatus');
  await a.click('dataButton');
  await a.click('connectFolderButton');
  await expect(status).toContainText('También guardado en la carpeta');
  await a.close();
  await a.page.evaluate(() => { window.holdWrite = true; });
  await a.review({Notes:'Nueva revisión'});
  await a.click('dataButton');
  await expect(a.el('#dataBrowserStatus')).toHaveText('Guardado en navegador');
  await expect(status).toContainText('copia en carpeta pendiente');
  await a.tick(1);
  await expect(status).toContainText('Guardando también');
  await expect.poll(() => a.page.evaluate(() => typeof window.resumeWrite)).toBe('function');
  await a.page.evaluate(() => { window.holdWrite=false; window.resumeWrite(); });
  await expect(status).toContainText('También guardado en la carpeta');
  await a.page.evaluate(() => { window.failWrite='progreso.json'; });
  await a.click('saveFolderButton');
  await expect(status).toContainText('faltan algunas vistas');
  await expect(a.el('#dataError')).toContainText('progreso.json');
  expect((await a.page.evaluate(() => window.readBackup())).store.progress.checkins[0].notes).toBe('Nueva revisión');
  await a.page.evaluate(() => { window.failWrite='entrenador-datos.json'; });
  await a.click('saveFolderButton');
  await expect(status).toContainText('No se pudo actualizar la carpeta');
  await expect(a.el('#dataBrowserStatus')).toHaveText('Guardado en navegador');
  await expect(a.el('#dataError')).toBeVisible();
  await expect(a.el('#saveFolderButton')).toBeDisabled();
});
