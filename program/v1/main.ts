import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const text = 'Home Wi-Fi router, 2026: a blinking box hidden behind the television that supplied invisible internet to the house, was blamed for every frozen screen, and was revived by unplugging it, counting to ten, and plugging it in again.';

assert.ok(Array.from(text).length >= 1 && Array.from(text).length <= 280);
assert.ok(!/[\r\n]/u.test(text));
assert.equal((text.match(/\./gu) ?? []).length, 1);
assert.ok(text.endsWith('.'));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), text, 'utf8');
