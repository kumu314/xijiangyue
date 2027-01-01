/* 取证脚本：截取 hero 听朗读按钮的「正常」与「同位置空白背景」两张同尺寸图，
   供后续像素级 WCAG 取样。 */
import { chromium } from 'playwright-core';
import { chromeOptions, indexUrl, artifactDirectory } from './test-paths.mjs';
const out = artifactDirectory('r8-pixel');
const browser = await chromium.launchPersistentContext('', {
  ...chromeOptions, args: ['--no-sandbox'], viewport: { width: 390, height: 844 },
});
const page = await browser.newPage();
await page.goto(indexUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.evaluate(() => { localStorage.clear(); localStorage.setItem('xjy_layout', 'vertical'); });
await page.reload({ waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForTimeout(500);
const rect = await page.evaluate(() => {
  const r = document.querySelector('.hero .btn-quiet').getBoundingClientRect();
  return { x: Math.floor(r.left), y: Math.floor(r.top), width: Math.ceil(r.width), height: Math.ceil(r.height) };
});
const clip = { x: rect.x - 4, y: rect.y - 4, width: rect.width + 8, height: rect.height + 8 };
await page.screenshot({ path: out + '/r8-quiet-normal.png', clip });
await page.addStyleTag({ content: '.hero .btn-quiet{color:transparent !important}.hero .btn-quiet svg{visibility:hidden !important}' });
await page.waitForTimeout(120);
await page.screenshot({ path: out + '/r8-quiet-bg.png', clip });
console.log(JSON.stringify({ rect, clip }));
await browser.close();
