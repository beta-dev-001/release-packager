'use strict';

function summarize(records) {
  if (!Array.isArray(records)) throw new TypeError('records must be an array');
  const seen = new Set();
  const totals = { total: 0, dispatched: 0, pending: 0, held: 0, dispatchedUnits: 0 };
  for (const record of records) {
    if (!record || typeof record.id !== 'string' || !record.id.trim()) {
      throw new TypeError('record id is required');
    }
    if (seen.has(record.id)) throw new Error(`duplicate record: ${record.id}`);
    if (!['DISPATCHED', 'PENDING', 'HELD'].includes(record.status)) {
      throw new Error(`invalid status: ${record.status}`);
    }
    if (!Number.isSafeInteger(record.units) || record.units < 0) {
      throw new TypeError('units must be a nonnegative safe integer');
    }
    seen.add(record.id);
    totals.total++;
    totals[record.status.toLowerCase()]++;
    if (record.status === 'DISPATCHED') totals.dispatchedUnits += record.units;
  }
  return totals;
}
module.exports = { summarize };
