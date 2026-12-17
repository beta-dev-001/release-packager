#!/usr/bin/env bash
set -euo pipefail
(cd dist && sha256sum -c SHA256SUMS.txt)
gh release create "$RELEASE_TAG" dist/*.tgz dist/SHA256SUMS.txt \
  --target "$GITHUB_SHA" --title "$RELEASE_TAG" --notes 'Validated distribution.'
gh release download "$RELEASE_TAG" --dir verified --pattern '*.tgz' --pattern SHA256SUMS.txt
(cd verified && sha256sum -c SHA256SUMS.txt)
gh release view "$RELEASE_TAG" --json tagName,assets,url
