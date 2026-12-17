#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const { summarize } = require('../lib/summary');
const { version } = require('../package.json');
const arg = process.argv[2];
if (arg === '--version') {
  console.log(version);
} else {
  try {
    if (!arg) throw new Error('Usage: dispatch-ledger <records.json>');
    const records = JSON.parse(fs.readFileSync(arg, 'utf8'));
    console.log(JSON.stringify(summarize(records), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
