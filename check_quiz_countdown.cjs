const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    for (const file of ['docs/index.html', 'Geography Study Kit/Geography Study Guide.html']) {
      const page = await browser.newPage();
      const now = new Date();
      await page.clock.install({ time: now });
      await page.clock.pauseAt(new Date(+now + 10000));
      await page.route('http://localhost/', route => route.fulfill({ contentType: 'text/html', body: readFileSync(file) }));
      await page.goto('http://localhost/');
      const select = (id, value) => page.locator('#' + id).evaluate((el, value) => {
        el.value = value;
        el.dispatchEvent(new Event('change'));
      }, value);
      const options = page.locator('.quiz-options');
      for (const mode of ['map', 'flag', 'known', 'neighbors', 'language', 'language']) {
        if (mode === 'language' && await page.locator('#mode').inputValue() === mode)
          await select('language-direction', 'country');
        else await select('mode', mode);
        await select('quiz-format', 'mcq');
        await page.clock.runFor(5000);
        assert.equal(await options.count(), 0);
        assert.equal(await page.locator('#answer-timer').isVisible(), false);
        assert(await page.locator('#next').isDisabled());
        await page.locator('#start-quiz').evaluate(el => el.click());
        await page.clock.runFor(1500);
        await page.locator('#next').evaluate(el => el.click());
        for (const seconds of [3, 2, 1]) {
          assert.equal(await options.isVisible(), false);
          assert.equal(await options.locator('button').first().isDisabled(), true);
          assert.match(await page.locator('.quiz p[role=status]').innerText(), new RegExp(seconds));
          await page.clock.runFor(1000);
        }
        assert(await options.isVisible());
        await options.locator('button').first().evaluate(el => el.click());
        assert(await page.locator('#quiz-feedback').innerText());
        await select('quiz-format', 'written');
        assert.equal(await page.locator('.quiz form').count(), 0);
        await page.locator('#start-quiz').evaluate(el => el.click());
        assert(await page.locator('.quiz form').isVisible());
        assert.equal(await page.locator('.quiz p[role=status]').count(), 0);
      }
      console.log('Passed', file);
      await page.close();
    }
  } finally {
    await browser.close();
  }
})();
