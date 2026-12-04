/** Hold the product screenshot response and check its reserved height in both themes.
 * Run against a built SITE_URL with CHROME_PATH and PUPPETEER_MODULE as needed. */
import assert from "node:assert/strict";

const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE || "puppeteer-core");
const base = process.env.SITE_URL || "http://127.0.0.1:8180";
const browser = await puppeteer.launch({
  executablePath:
    process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});

async function checkPreviewSize(theme) {
  const preview = await browser.newPage();
  const releaseImage = Promise.withResolvers();
  try {
    await preview.setViewport({ width: 390, height: 844 });
    await preview.emulateMediaFeatures([{ name: "prefers-color-scheme", value: theme }]);
    await preview.setCacheEnabled(false);
    await preview.setRequestInterception(true);
    preview.on("request", async (request) => {
      if (new URL(request.url()).pathname.startsWith("/images/library-")) await releaseImage.promise;
      await request.continue();
    });
    await preview.goto(base, { waitUntil: "domcontentloaded" });
    const image = await preview.waitForSelector(".product-preview img");
    await image.evaluate((img) => img.scrollIntoView({ block: "center" }));
    const before = await image.evaluate((img) => img.offsetHeight);
    releaseImage.resolve();
    const after = await image.evaluate(async (img) => {
      await img.decode();
      return img.offsetHeight;
    });
    assert.ok(
      after > 0 && before === after,
      `${theme}: preview height changed from ${before} to ${after}`,
    );
    console.log(`${theme}: screenshot reserves ${before}px before and after decoding.`);
  } finally {
    releaseImage.resolve();
    await preview.close();
  }
}

async function checkLivePhoto() {
  const page = await browser.newPage();
  try {
    await page.goto(base);
    const button = await page.waitForSelector('.pair-example button', {visible:true});
    const heic = await page.$eval('.pair-still [data-moment]', el => el.getAttribute('href'));
    await button.focus();
    for (const [key, moment] of [['Enter','gliding'], ['Space','perched'], ['Enter','lifting']]) {
      await page.keyboard.press(key);
      assert.equal(await page.$eval('.pair-example', el => el.dataset.moment), moment);
      const visible = await page.$$eval('[data-exposure]', nodes => nodes.filter(el => getComputedStyle(el).display !== 'none').map(el => el.dataset.exposure));
      assert.deepEqual(visible,[moment]);
      assert.equal(await page.$eval('.pair-still [data-moment]', el => el.getAttribute('href')), heic);
    }
    await page.setJavaScriptEnabled(false);
    await page.reload();
    assert.equal(await page.$eval('.pair-example figcaption', el => el.hidden), true);
    assert.equal(await page.$eval('[data-exposure="lifting"]', el => getComputedStyle(el).display), 'inline');
    await page.click('.hero-actions a[href="#download"]');
    assert.equal(new URL(page.url()).hash, '#download');
    assert.match(await page.$eval('#download a.air-button--primary', el => el.href), /github\.com\/cloakyard\/cloakroll\/releases\/tag\//);
    console.log('Live Photo selection, fixed HEIC and script-free download passed.');
  } finally {
    await page.close();
  }
}

try {
  for (const theme of ["light", "dark"]) await checkPreviewSize(theme);
  await checkLivePhoto();
} finally {
  await browser.close();
}
