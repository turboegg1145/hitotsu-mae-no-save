#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/paths.sh"
bin=${REAPER_BIN:-"$tools/reaper_linux_x86_64/REAPER/reaper"}
[[ -x "$bin" ]] || { echo 'Set REAPER_BIN to the REAPER executable.' >&2; exit 1; }
[[ -f "$ini/reaper.ini" ]] || { echo 'Run bash studio/prepare.sh first.' >&2; exit 1; }
exec "$bin" -cfgfile "$ini/reaper.ini" "$@"
