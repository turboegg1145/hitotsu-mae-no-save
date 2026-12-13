#!/usr/bin/env bash
# Only source inside the Opt-in REAPER scripts below.
repo=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)
tools=$(realpath "${TOOLS_DIR:-$repo/Tools}")
run="$repo/.runtime"
export INSTRUMENTS_DIR="$run/Instruments"
export HOME="$run/home" XDG_CACHE_HOME="$run/cache" XDG_DATA_HOME="$run/home/.local/share"
export XDG_CONFIG_HOME="$run/home/.config" XDG_STATE_HOME="$run/home/.local/state"
export LD_LIBRARY_PATH="$tools/usr/lib:$tools/usr/lib/x86_64-linux-gnu:${LD_LIBRARY_PATH:-/usr/lib}"
export CLAP_PATH="$HOME/.clap" SURGE_DATA_HOME="${SURGE_DATA_HOME:-$tools/usr/share/surge-xt}"
export GSETTINGS_BACKEND=memory GDK_BACKEND=x11
ini="$XDG_CONFIG_HOME/REAPER"
mkdir -p "$CLAP_PATH" "$XDG_CACHE_HOME" "$XDG_DATA_HOME" "$XDG_STATE_HOME" "$ini" "$INSTRUMENTS_DIR"
