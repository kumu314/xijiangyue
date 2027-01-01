import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { indexUrl, pageUrl } from './test-paths.mjs';

test('the default target exists in this checkout, not in the caller’s working directory', () => {
  assert.equal(pageUrl(), indexUrl);
  assert.equal(indexUrl, new URL('../index.html', import.meta.url).href);
  assert.ok(existsSync(new URL(indexUrl)));
});

test('spaces, CJK, percent signs and fragments survive the file path round trip', () => {
  const local = resolve('试 验 #1%/index.html');
  const url = pageUrl(local);
  assert.equal(fileURLToPath(url), local);
  assert.equal(pageUrl(url), url);
});
