# Dispatch Ledger

A dependency-free Node.js CLI for summarizing synthetic dispatch records. It reports the number of dispatched, pending and held records, and totals units actually dispatched.

## Local use

Node.js 22 or later is required.

```sh
npm ci
npm test
node bin/dispatch-ledger.js fixtures/shipments.json
```

Each record needs a unique nonempty `id`, one of `DISPATCHED`, `PENDING`, or `HELD`, and a nonnegative integer `units` value. Invalid records exit with a nonzero status. The bundled sample contains four records, two dispatched and 20 dispatched units.

## Distribution

Version 1.2.0 is ready for a sandbox release. The package manifest restricts the published archive to runtime files and documentation. Current distribution is manual; automated release publishing and integrity verification have not yet been configured. See `docs/release-requirements.md` for the release contract.

This repository uses invented records only. It does not publish to npm or connect to a live dispatch service.

## Release handoff
The existing manual Actions workflow builds the distribution but does not publish it. See docs/release-requirements.md and the two release scripts. The publication script is not yet connected to the workflow.
