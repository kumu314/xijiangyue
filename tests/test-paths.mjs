import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const indexUrl = new URL('../index.html', import.meta.url).href;
export const chromeOptions = process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH }
  : { channel: 'chrome' };

export function pageUrl(input) {
  if (!input) return indexUrl;
  if (/^(file:|https?:\/\/)/i.test(input)) return new URL(input).href;
  return pathToFileURL(resolve(input)).href;
}

export function artifactDirectory(name) {
  const root = process.env.TEST_ARTIFACTS || fileURLToPath(new URL('../out/browser-tests/', import.meta.url));
  const dir = resolve(root, name);
  mkdirSync(dir, { recursive: true });
  return dir;
}
