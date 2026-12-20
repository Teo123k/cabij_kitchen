import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

test('sample delivery labels draft exports and downloads a recipe PDF', async t => {
  const cacheDir = await mkdtemp(join(tmpdir(), 'cabij-acceptance-'));
  const app = await createServer({
    configFile: false, envFile: false, plugins: [react()],
    cacheDir, optimizeDeps: { entries: ['index.html'] },
    server: { host: '127.0.0.1', port: 41739 }
  });
  t.after(async () => {
    await app.close();
    await rm(cacheDir, { recursive: true, force: true });
  });
  await app.listen();
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ acceptDownloads: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`http://127.0.0.1:${app.httpServer.address().port}/?workspace=projects&sample=true`);
  await page.getByRole('navigation', { name: 'Project workflow' }).getByRole('button', { name: /Review & export/ }).click();
  await page.getByRole('heading', { name: 'Draft exports' }).waitFor();
  assert.ok(await page.getByRole('button', { name: 'Share approved prep sheet' }).isDisabled());
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download recipe PDF' }).click();
  const download = await downloadPromise;
  assert.equal(download.suggestedFilename(), 'cabij-standardised-recipes.pdf');
  assert.match((await readFile(await download.path())).subarray(0, 8).toString(), /^%PDF-/);
  assert.deepEqual(errors, []);
});
