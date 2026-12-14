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

  // 3. Metadata, Favicon, Credits Modal, Reduced Motion, & Resume PDF
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: 'networkidle' });

  const meta = await page.evaluate(() => ({
    ogTitle: document.querySelector('meta[property="og:title"]')?.getAttribute('content'),
    ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute('content'),
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
    twitterCard: document.querySelector('meta[name="twitter:card"]')?.getAttribute('content'),
    icon: document.querySelector('link[rel="icon"]')?.getAttribute('href'),
  }));
  assert.ok(meta.ogTitle && meta.ogTitle.includes('Prathmesh'), 'OG title missing');
  assert.ok(meta.ogImage && meta.ogImage.startsWith('https://'), 'OG image must be absolute URL');
  assert.ok(meta.canonical && meta.canonical.startsWith('https://'), 'Canonical URL missing');
  assert.equal(meta.twitterCard, 'summary_large_image', 'Twitter card missing');
  assert.equal(meta.icon, '/assets/icons/grid.svg', 'Favicon missing');

  for (const path of ['robots.txt', 'sitemap.xml']) {
    const r = await page.request.get(`${BASE}${path}`);
    assert.equal(r.status(), 200, `${path} must return HTTP 200`);
  }

  // Shareable project URL check (?project=teleduct)
  const sharePage = await ctx.newPage();
  await sharePage.goto(`${BASE}?project=teleduct`, { waitUntil: 'networkidle' });
  await sharePage.waitForSelector('#project-drawer-title');
  const sharedTitle = await sharePage.locator('#project-drawer-title').textContent();
  assert.equal(sharedTitle, 'TeleDuct', 'Shareable URL ?project=teleduct must open TeleDuct drawer');
  await sharePage.close();

  const pdfResp = await page.request.get(`${BASE}Prathmesh_Waikar_Resume.pdf`);
  assert.equal(pdfResp.status(), 200, 'Resume PDF must return HTTP 200');
  const techPdfResp = await page.request.get(`${BASE}Prathmesh_Waikar_Technical_Resume.pdf`);
  assert.equal(techPdfResp.status(), 200, 'Technical Resume PDF must return HTTP 200');

  await page.getByRole('button', { name: /Credits & Licenses/i }).click();
  await page.waitForSelector('h2:has-text("Asset Credits & Licenses")');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: /Motion:/i }).click();
  const hasReducedClass = await page.evaluate(() => document.documentElement.classList.contains('reduced-motion'));
  assert.equal(hasReducedClass, true, 'Reduced motion toggle must add reduced-motion class');

  // 4. Individually trigger & verify ALL 40 implemented Easter eggs
  // Repeated click test on Sunset (EE-003)
  const sunsetBtn = page.getByRole('button', { name: /Inspect Vice City sunset motif/i });
  await sunsetBtn.click();
  await sunsetBtn.click();
  let label = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(label || '', /1 of 40 discovered/, 'Repeated click must unlock EE-003 exactly once');

  // Briefing (EE-013)
  await page.getByRole('button', { name: /Optional Briefing/i }).click();
  await page.keyboard.press('Escape');

  // Projects: Telemetry (EE-065), Viewpoint (EE-042), and all 6 flagship Case Studies (EE-016)
  await page.getByRole('button', { name: /Inspect Telemetry/i }).click();
  await page.getByRole('button', { name: 'Viewpoint', exact: true }).click();
  const studyButtons = await page.getByRole('button', { name: /Read Case Study/i }).all();
  for (const btn of studyButtons) {
    await btn.click();
    await page.keyboard.press('Escape');
  }

  // Operations, Codex, Journey, Contact hotspots
  await page.getByRole('button', { name: /Inspect Outpost Flag/i }).click();
  await page.getByRole('button', { name: 'Typewriter', exact: true }).click();
  await page.getByRole('button', { name: /Save Checkpoint/i }).click(); // EE-036 Ink Ribbon
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Holocron', exact: true }).click();
  await page.getByRole('button', { name: /Inspect Companion Cube/i }).click();
  await page.getByRole('button', { name: 'Raven', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Firefly', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: /Light Bonfire Checkpoint/i }).click();
  await page.getByRole('button', { name: /Inspect Vintage Journal/i }).click();
  await page.getByRole('button', { name: /Inspect Field Intel/i }).click();
  await page.getByRole('button', { name: /Tune Vice FM/i }).click();

  // Seven Orbs (EE-078)
  for (const n of [1, 2, 3, 4, 5, 6, 7]) {
    await page.getByRole('button', { name: `Collect hidden orb ${n}`, exact: true }).click();
  }

  // Terminal commands
  await page.getByRole('button', { name: /Open Command Terminal/i }).click();
  const input = page.getByLabel('Terminal command input');
  for (const cmd of [
    '163H',
    'LEONIDA',
    'STARS',
    '2002',
    'PANZER',
    'ASPIRINE',
    'LEAVEMEALONE',
    '115',
    'IDDQD',
    'OVERCLOCK',
    'GRID',
    'UPSIDE DOWN',
    'WINTER',
    'ENDURE',
  ]) {
    await input.fill(cmd);
    await input.press('Enter');
  }
  await input.fill('CLASSIFIED');
  await input.press('Enter');
  await page.keyboard.press('Escape');

  // LUX Lounge (EE-019), Devil Coin (EE-021), Piano (EE-020 & EE-022)
  await page.getByRole('button', { name: 'LUX', exact: true }).click();
  await page.getByRole('button', { name: /Inspect Devil Coin/i }).click();
  await page.getByRole('button', { name: /C Projects/i }).click();

  // Explore Mode: Character Switch (EE-006), Chocolate Egg (EE-008), Guiding Wind (EE-047), All 9 Sectors (EE-041)
  await page.getByRole('button', { name: 'Explore', exact: true }).click();
  await page.waitForSelector('h1:has-text("Vice City Atlas")');
  await page.getByRole('button', { name: /Inspect inconspicuous Ocean Drive window/i }).click();
  await page.getByRole('button', { name: /Guiding Wind/i }).click();
  for (const sec of ['00', '01', '02', '03', '04', '05', '06', '07', '08']) {
    await page.getByRole('button', { name: new RegExp(`^${sec}\\s`) }).click();
  }

  // Assert ALL 40 of 40 implemented Easter eggs discovered & persisted across reload!
  await page.reload({ waitUntil: 'networkidle' });
  const finalLabel = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(finalLabel || '', /40 of 40 discovered/, `Expected 40/40 discovered, got: ${finalLabel}`);

  // Verify Reset clears discoveries
  await page.getByRole('button', { name: /Explorer Trophies/i }).click();
  await page.getByRole('button', { name: /Reset Progress/i }).click();
  await page.keyboard.press('Escape');
  const afterReset = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(afterReset || '', /0 of 40 discovered/, 'Reset must clear discoveries');

  await ctx.close();
  console.log('ALL_40_EASTER_EGGS_AND_GATE_CHECKS_PASSED');
} finally {
  await browser.close();
  server.kill();
}
