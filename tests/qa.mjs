import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const PORT = 4179;
const BASE = `http://127.0.0.1:${PORT}/`;

const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', 'dist'], {
  stdio: 'ignore',
});

await new Promise((r) => setTimeout(r, 1200));

const browser = await chromium.launch({ headless: true });

try {
  // 1. All 6 viewports: zero overflow & zero page errors
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(overflow, false, `Horizontal overflow at ${width}px`);
    assert.equal(errors.length, 0, `Page errors at ${width}px: ${errors.join('; ')}`);
    await ctx.close();
  }

  // 2. Regression: Corrupted localStorage recovery
  const corruptCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const corruptPage = await corruptCtx.newPage();
  await corruptPage.addInitScript(() => {
    localStorage.setItem('waikar_discovery_v1', '{broken-json');
  });
  await corruptPage.goto(BASE, { waitUntil: 'networkidle' });
  const initialLabel = await corruptPage.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(initialLabel || '', /0 of 40 discovered/, 'Corrupted storage should safely fallback to 0/40');
  await corruptCtx.close();

  // 3. Regression: Rapid repeated clicks produce exact single discovery & single toast
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const sunsetBtn = page.getByRole('button', { name: /Inspect Vice City sunset motif/i });
  await sunsetBtn.click();
  await sunsetBtn.click();
  await sunsetBtn.click();
  const afterRapid = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(afterRapid || '', /1 of 40 discovered/, 'Repeated click should only unlock once');

  // 4. Reload persistence & Reset
  await page.reload({ waitUntil: 'networkidle' });
  const afterReload = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(afterReload || '', /1 of 40 discovered/, 'Discovery must persist across reload');

  await page.getByRole('button', { name: /Explorer Trophies/i }).click();
  await page.getByRole('button', { name: /Reset Progress/i }).click();
  await page.keyboard.press('Escape');
  const afterReset = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(afterReset || '', /0 of 40 discovered/, 'Reset must clear discoveries');

  // 5. Resume PDF availability
  const pdfResp = await page.request.get(`${BASE}Prathmesh_Waikar_Resume.pdf`);
  assert.equal(pdfResp.status(), 200, 'Resume PDF must return HTTP 200');

  await ctx.close();
  console.log('ALL_REGRESSION_TESTS_PASSED');
} finally {
  await browser.close();
  server.kill();
}
