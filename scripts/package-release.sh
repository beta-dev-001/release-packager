#!/usr/bin/env bash
set -euo pipefail
expected="v$(node -p 'require("./package.json").version')"
[[ "$RELEASE_TAG" == "$expected" ]] || { echo "Expected $expected"; exit 1; }
[[ "${GITHUB_REF:-refs/heads/main}" == refs/heads/main ]] || exit 1
if git show-ref --verify --quiet "refs/tags/$RELEASE_TAG"; then
  echo 'Tag already exists'; exit 1
fi
npm ci
npm test
mkdir -p dist unpacked
npm pack --pack-destination dist
archive="dispatch-ledger-${RELEASE_TAG#v}.tgz"
tar -tzf "dist/$archive"
tar -xzf "dist/$archive" -C unpacked
test "$(node unpacked/package/bin/dispatch-ledger.js --version)" = "${RELEASE_TAG#v}"
node unpacked/package/bin/dispatch-ledger.js fixtures/shipments.json > smoke.json
node -e 'require("node:assert/strict").deepEqual(require("./smoke.json"), {total:4,dispatched:2,pending:1,held:1,dispatchedUnits:20})'
(cd dist && sha256sum "$archive" > SHA256SUMS.txt && sha256sum -c SHA256SUMS.txt)
