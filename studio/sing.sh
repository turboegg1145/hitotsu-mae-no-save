#!/usr/bin/env bash
# Render one OpenUtau take at a time, with resumption after an interruption.
set -euo pipefail
cd "$(dirname "$0")/.."
[[ -f build/parts/index.json ]] || { echo 'First run node scripts/build.mjs.' >&2; exit 1; }
for dir in build/parts/[0-9][0-9]; do
  [[ -f "$dir/input.ustx" ]] || { echo "Missing $dir/input.ustx" >&2; exit 1; }
  if [[ ${FORCE:-0} != 1 && -s "$dir/Teto_01.wav" && -f "$dir/ok.sha256" ]] &&
     (cd "$dir" && sha256sum --check --status ok.sha256); then
    echo "Reusing $dir"
    continue
  fi
  echo "Singing $dir"
  rm -f "$dir/ok.sha256"
  bash studio/voice.sh "$dir/input.ustx" "$dir" - >"$dir/render.log" 2>&1 ||
    { tail -30 "$dir/render.log" >&2; exit 1; }
  (cd "$dir" && sha256sum input.ustx Teto_01.wav > ok.sha256)
done
