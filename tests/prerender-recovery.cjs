// Run after npm run build. Set PLAYWRIGHT_MODULE to an existing Playwright installation if needed.
const assert = require('node:assert/strict');
const { readFile } = require('node:fs/promises');
const { test } = require('node:test');
const { chromium, webkit } = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');

const origin = 'https://portfolio.test/';
const failure = 'Injected error while applying the initial EN title';

async function serveBuild(page) {
  await page.route(`${origin}**`, async (route) => {
    const pathname = new URL(route.request().url()).pathname;
    if (pathname === '/') {
      await route.fulfill({ path: 'dist/index.html' });
    } else if (/^\/assets\/[\w.-]+$/.test(pathname)) {
      await route.fulfill({ path: `dist${pathname}` });
    } else {
      await route.fulfill({ status: 404 });
    }
  });
}

for (const [name, engine] of Object.entries({ chromium, webkit })) {
  test(`${name}: an initial EN title error restores the prerender once`, async () => {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      page.setDefaultTimeout(5000);
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));

      await page.addInitScript(({ failure }) => {
        localStorage.setItem('portfolio-lang', 'en');
        localStorage.setItem('portfolio-theme', 'dark');
        window.enTitleAttempts = 0;
        const title = Object.getOwnPropertyDescriptor(Document.prototype, 'title');
        Object.defineProperty(document, 'title', {
          get: () => title.get.call(document),
          set(value) {
            if (value.startsWith('Aleksandr')) {
              window.enTitleAttempts += 1;
              throw new Error(failure);
            }
            title.set.call(document, value);
          },
        });
      }, { failure });

      await serveBuild(page);

      const originalHtml = await readFile('dist/index.html', 'utf8');
      const expectedTitle = originalHtml.match(/<title>([^<]+)<\/title>/)[1];
      await page.goto(origin);
      await page.waitForFunction(() => window.enTitleAttempts > 0);
      await page.locator('h1', { hasText: 'Сайты для бизнеса в сфере' }).waitFor();
      await page.waitForFunction(() => {
        return document.documentElement.lang === 'ru' && document.querySelector('#kitchen-length')?.disabled;
      });

      assert.equal(await page.title(), expectedTitle);
      assert.equal(await page.locator('meta[property="og:locale"]').getAttribute('content'), 'ru_RU');
      assert.equal(await page.locator('main :is(button,input):enabled').count(), 0);
      const menu = page.locator('header a[href="#footer-navigation"]');
      assert.equal(await menu.getAttribute('role'), null);
      await menu.click();
      assert.equal(new URL(page.url()).hash, '#footer-navigation');
      assert.equal(await page.evaluate(() => window.enTitleAttempts), 1);
      assert.deepEqual(errors, [failure]);
    } finally {
      await browser.close();
    }
  });

  for (const initial of ['light', 'dark']) {
    const next = initial === 'dark' ? 'light' : 'dark';
    test(`${name}: recovers a failed theme change from ${initial} to ${next}`, async () => {
      const browser = await engine.launch();
      try {
        const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
        const colors = { light: '#F7F6F2', dark: '#141414' };
        const labels = { light: 'Включить тёмную тему', dark: 'Включить светлую тему' };
        const themeError = 'Injected error updating theme-color';
        const restoreError = 'Injected error restoring description';
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));

        await page.addInitScript((theme) => localStorage.setItem('portfolio-theme', theme), initial);
        await serveBuild(page);
        await page.goto(origin);
        const toggle = page.getByRole('button', { name: labels[initial], exact: true });
        await toggle.click({ trial: true, timeout: 5000 });
        assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), colors[initial]);

        await page.evaluate(({ themeError, restoreError }) => {
          const themeMeta = document.querySelector('meta[name="theme-color"]');
          const setAttribute = themeMeta.setAttribute;
          themeMeta.setAttribute = function (name, value) {
            if (name === 'content') throw new Error(themeError);
            return setAttribute.call(this, name, value);
          };
          document.querySelector('meta[name="description"]').replaceWith = () => {
            throw new Error(restoreError);
          };
        }, { themeError, restoreError });

        await toggle.click();
        await page.waitForFunction(() => document.querySelector('#kitchen-length')?.disabled, null, { timeout: 5000 });
        await page.locator('h1', { hasText: 'Сайты для бизнеса в сфере' }).waitFor({ timeout: 5000 });
        const restored = page.getByRole('button', { name: labels[next], exact: true });
        assert.equal(await restored.isDisabled(), true);
        assert.equal(await page.locator('html').evaluate((html) => html.classList.contains('dark')), next === 'dark');
        assert.equal(await page.locator('html').evaluate((html) => getComputedStyle(html).colorScheme), next);
        assert.equal(await page.locator('body').evaluate((body) => getComputedStyle(body).backgroundColor),
          next === 'dark' ? 'rgb(20, 20, 20)' : 'rgb(247, 246, 242)');
        assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), colors[next]);
        assert.equal(await page.evaluate(() => localStorage.getItem('portfolio-theme')), next);
        assert.equal(await restored.locator('.lucide-sun').evaluate((icon) => getComputedStyle(icon).opacity), next === 'dark' ? '1' : '0');
        assert.equal(await restored.locator('.lucide-moon').evaluate((icon) => getComputedStyle(icon).opacity), next === 'light' ? '1' : '0');
        assert.deepEqual(errors, [themeError, restoreError]);
      } finally {
        await browser.close();
      }
    });
  }
}
