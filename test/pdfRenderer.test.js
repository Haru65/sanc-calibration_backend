import assert from 'node:assert/strict';
import test from 'node:test';
import { buildChromiumArgs } from '../src/services/pdfRenderer.js';

test('keeps the bundled Chromium sandbox and zygote flags consistent', () => {
  const args = buildChromiumArgs(true);

  assert.ok(args.includes('--no-sandbox'));
  assert.ok(args.includes('--no-zygote'));
  assert.ok(!args.includes('--single-process'));
});

test('removes sandbox-incompatible flags for a system Chrome executable', () => {
  const args = buildChromiumArgs(false);

  assert.ok(!args.includes('--no-sandbox'));
  assert.ok(!args.includes('--disable-setuid-sandbox'));
  assert.ok(!args.includes('--no-zygote'));
});

test('never disables web security for PDF rendering', () => {
  for (const usesBundledChromium of [true, false]) {
    const args = buildChromiumArgs(usesBundledChromium);
    assert.ok(!args.includes('--disable-web-security'));
    assert.ok(!args.includes('--allow-running-insecure-content'));
  }
});
