const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  for (let y = 0; y < await page.locator('body').evaluate(el => el.scrollHeight); y += 550) {
    await page.evaluate(y => window.scrollTo(0, y), y);
    await page.waitForTimeout(90);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'source/desktop.png', fullPage: true });
  assert.match(await page.locator('h1').innerText(), /Home of\s+quality cars\./);
  assert.equal(await page.locator('.vehicle-card').count(), 4);
  await page.getByRole('button', { name: 'Toyota', exact: true }).click();
  assert.equal(await page.locator('.vehicle-card').count(), 4);
  for (const title of await page.locator('.vehicle-title h3').allTextContents()) assert.match(title, /Toyota/);
  await page.getByRole('button', { name: 'All vehicles', exact: true }).click();
  await page.getByRole('button', { name: 'Explore more vehicles' }).click();
  assert.equal(await page.locator('.vehicle-card').count(), 13);
  await page.getByRole('button', { name: 'Show fewer vehicles' }).click();
  await page.locator('.vehicle-card').first().getByRole('button', { name: 'Enquire Now' }).click();
  assert.equal(await page.locator('select[name=vehicle]').inputValue(), 'Lexus RX');
  assert.equal(await page.locator('input[name=name]').evaluate(el => el === document.activeElement), true);
  assert.equal(await page.locator('form').evaluate(el => el.checkValidity()), false);
  await page.locator('input[name=name]').fill('Website preview');
  await page.locator('input[name=email]').fill('preview@example.com');
  await page.locator('input[name=consent]').check();
  assert.equal(await page.locator('form').evaluate(el => el.checkValidity()), true);
  const faq = page.locator('.faq-item').first();
  await faq.locator('summary').click();
  assert.equal(await faq.evaluate(el => el.open), true);
  await faq.locator('summary').click();
  assert.equal(await faq.evaluate(el => el.open), false);
  const widths = [1440, 1024, 768, 390, 360, 320];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => ({ actual: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    assert.ok(overflow.actual <= overflow.viewport, `Horizontal overflow at ${width}: ${JSON.stringify(overflow)}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open menu', exact: true }).click();
  assert.equal(await page.getByRole('button', { name: 'Close menu' }).getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('button', { name: 'Open menu' }).getAttribute('aria-expanded'), 'false');
  for (let y = 0; y < await page.locator('body').evaluate(el => el.scrollHeight); y += 550) {
    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), y);
    await page.waitForTimeout(90);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'source/mobile.png', fullPage: true });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.locator('.vehicle-photo img').first().evaluate(el => getComputedStyle(el).transitionDuration), '0s');
  assert.equal(await page.locator('svg').count(), 0);
  await page.goto('http://localhost:3000/robots.txt');
  assert.match(await page.locator('body').innerText(), /Sitemap/);
  assert.deepEqual(errors, []);
  console.log('PASS: build page, 13 models, filters, enquiry prefill, form validation, FAQs, mobile menu, six viewport widths, reduced motion, robots, no browser exceptions.');
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
