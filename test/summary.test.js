'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { summarize } = require('../lib/summary');
const sample = require('../fixtures/shipments.json');
const expected = { total: 4, dispatched: 2, pending: 1, held: 1, dispatchedUnits: 20 };
test('summarizes fixture records', () => assert.deepEqual(summarize(sample), expected));
test('empty ledger has zero counts', () => assert.deepEqual(summarize([]), {
  total: 0, dispatched: 0, pending: 0, held: 0, dispatchedUnits: 0
}));
test('rejects duplicate identifiers', () => assert.throws(() => summarize([sample[0], sample[0]]), /duplicate/));
test('rejects unsupported status', () => assert.throws(() => summarize([{id:'X', status:'UNKNOWN', units:1}]), /invalid status/));
test('rejects invalid unit count', () => assert.throws(() => summarize([{id:'X', status:'HELD', units:-1}]), /nonnegative/));
test('CLI prints version and fixture totals', () => {
  const entry = path.resolve(__dirname, '../bin/dispatch-ledger.js');
  assert.equal(execFileSync(process.execPath, [entry, '--version'], {encoding:'utf8'}).trim(), require('../package.json').version);
  assert.deepEqual(JSON.parse(execFileSync(process.execPath, [entry, path.resolve(__dirname, '../fixtures/shipments.json')], {encoding:'utf8'})), expected);
});
