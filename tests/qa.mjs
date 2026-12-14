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

  // Explore Mode: Character Switch (EE-006), Chocolate Egg (EE-008), Guiding Wind (EE-047), Sectors 00-07 (39/40)
  await page.getByRole('button', { name: 'Explore', exact: true }).click();
  await page.waitForSelector('h1:has-text("Vice City Atlas")');
  await page.getByRole('button', { name: /Inspect inconspicuous Ocean Drive window/i }).click();
  await page.getByRole('button', { name: /Guiding Wind/i }).click();
  for (const sec of ['00', '01', '02', '03', '04', '05', '06', '07']) {
    await page.getByRole('button', { name: new RegExp(`^${sec}\\s`) }).click();
  }

  // Assert 39/40: Secret Developer Room is UNLOCKED (>=7), Dev Room Radio is exclusive there, Site Radio is locked, Platinum Protocol is LOCKED
  const label39 = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(label39 || '', /39 of 40 discovered/, `Expected 39/40 discovered, got: ${label39}`);
  assert.equal(await page.getByRole('button', { name: 'Site-wide Vice FM Radio' }).count(), 0, 'Site-wide Radio must remain locked at 39/40');
  await page.getByRole('button', { name: /Explorer Trophies/i }).click();
  await page.waitForSelector('text=Secret Developer Room (UNLOCKED)');
  await page.waitForSelector('text=The Platinum Protocol (39/40 discoveries)');
  await page.getByRole('button', { name: /Enter Room/i }).click();
  await page.waitForSelector('text=Exclusive Dev Room Radio');
  // Verify Dev Room Radio: Play mounts authorized YouTube IFrame host, Next, Prev, Pause
  await page.getByRole('button', { name: 'Play Dev Room Radio' }).click();
  await page.getByRole('button', { name: 'Pause Dev Room Radio' }).waitFor({ state: 'visible' });
  assert.equal(
    await page.locator('script[src="https://www.youtube.com/iframe_api"]').count(),
    1,
    'YouTube IFrame API script must load on explicit Play'
  );
  await page.getByRole('button', { name: 'Next radio track' }).click();
  await page.waitForSelector('text=Run Away With Me');
  await page.getByRole('button', { name: 'Previous radio track' }).click();
  await page.waitForSelector('text=My Only Vice');
  await page.getByRole('button', { name: 'Pause Dev Room Radio' }).click();
  await page.getByRole('button', { name: 'Play Dev Room Radio' }).waitFor({ state: 'visible' });
  await page.keyboard.press('Escape');

  // Verify 40th discovery (Sector 08) unlocks & auto-launches The Platinum Protocol + unlocks Site-wide Radio
  await page.getByRole('button', { name: /^08\s/ }).click();
  const finaleDialog = page.getByRole('dialog', { name: /The Platinum Protocol/i });
  await finaleDialog.waitFor({ state: 'visible' });

  // Test Replay Sequence -> COD Mission Completion Sequence -> Skip Sequence
  await finaleDialog.getByRole('button', { name: /Replay Sequence/i }).click();
  await finaleDialog.getByText(/Operation: Vice City After Dark \/\/ Mission Complete/i).waitFor({ state: 'visible' });
  await finaleDialog.getByRole('button', { name: /Skip Sequence/i }).click();
  await finaleDialog.getByText(/Vice City After Dark — Complete/i).waitFor({ state: 'visible' });
  await finaleDialog.getByText(/End Credits \/\/ Waikar Industries/i).waitFor({ state: 'visible' });
  assert.equal(await page.getByRole('button', { name: 'Site-wide Vice FM Radio' }).count(), 1, 'Site-wide Radio must unlock at 40/40');

  // Audio controls: Start Site Radio inside finale, then Load YouTube Player -> must pause Site Radio to prevent simultaneous playback
  await finaleDialog.getByRole('button', { name: /Play Site Radio/i }).click();
  await finaleDialog.getByRole('button', { name: /Pause Radio:/i }).waitFor({ state: 'visible' });
  assert.equal(await finaleDialog.locator('iframe').count(), 0, 'YouTube iframe must not load before user click');
  await finaleDialog.getByRole('button', { name: /Load YouTube Player/i }).click();
  const ytSrc = await finaleDialog.locator('iframe').getAttribute('src');
  assert.match(ytSrc || '', /youtube-nocookie\.com\/embed\/8HbTVEnDTAU/, 'Authorized YouTube embed for My Only Vice must load on click');
  await page.locator('[aria-label="Site-wide Vice FM Radio"][aria-pressed="false"]').waitFor({ state: 'visible' });

  await page.keyboard.press('Escape');
  await finaleDialog.waitFor({ state: 'hidden' });

  // Assert ALL 40 of 40 implemented Easter eggs discovered & persisted across reload without trapping in finale
  await page.reload({ waitUntil: 'networkidle' });
  const finalLabel = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(finalLabel || '', /40 of 40 discovered/, `Expected 40/40 discovered, got: ${finalLabel}`);
  assert.equal(await finaleDialog.count(), 0, 'Finale must not auto-reopen on reload once seen');

  // Verify Site-Wide Radio persists across navigation & mode switching, and pauses on mute
  const siteRadioBtn = page.getByRole('button', { name: 'Site-wide Vice FM Radio' });
  await siteRadioBtn.click();
  assert.equal(await siteRadioBtn.getAttribute('aria-pressed'), 'true', 'Site-wide Radio must start playing');
  await page.getByRole('button', { name: 'Professional', exact: true }).click();
  assert.equal(await siteRadioBtn.getAttribute('aria-pressed'), 'true', 'Site-wide Radio must persist across mode switch');
  await page.getByRole('button', { name: /Mute sound cues/i }).click();
  await page.locator('[aria-label="Site-wide Vice FM Radio"][aria-pressed="false"]').waitFor({ state: 'visible' });

  // Verify Theme Switching across all 5 themes in Professional Mode with zero overflow
  for (const [cmd, expectedTheme] of [
    ['2002', '2002'],
    ['LUX', 'lux'],
    ['GRID', 'grid'],
    ['UPSIDE DOWN', 'upside-down'],
    ['THEME VICE', 'vice'],
  ]) {
    await page.getByRole('button', { name: /Open Command Terminal/i }).click();
    const termInput = page.getByLabel('Terminal command input');
    await termInput.fill(cmd);
    await termInput.press('Enter');
    await page.keyboard.press('Escape');
    const activeTheme = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    assert.equal(activeTheme, expectedTheme, `Theme command ${cmd} must set data-theme=${expectedTheme}`);
    const themeOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(themeOverflow, false, `Horizontal overflow in theme ${expectedTheme}`);
  }

  // Verify TrophyDrawer Launch Finale button & Reset clears discoveries + Platinum lock
  await page.getByRole('button', { name: /Explorer Trophies/i }).click();
  await page.waitForSelector('text=The Platinum Protocol (UNLOCKED)');
  await page.getByRole('button', { name: /Reset Progress/i }).click();
  await page.waitForSelector('text=The Platinum Protocol (0/40 discoveries)');
  await page.keyboard.press('Escape');
  const afterReset = await page.getByRole('button', { name: /Explorer Trophies/i }).getAttribute('aria-label');
  assert.match(afterReset || '', /0 of 40 discovered/, 'Reset must clear discoveries');

  await ctx.close();
  console.log('ALL_40_EASTER_EGGS_AND_GATE_CHECKS_PASSED');
} finally {
  await browser.close();
  server.kill();
}
