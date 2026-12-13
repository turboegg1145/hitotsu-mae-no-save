#!/usr/bin/env bash
# Compile a small entry point against the user's installed OpenUtau runtime.
# No global .NET installation, OpenUtau files or DAW preferences are changed.
set -euo pipefail
repo=$(cd "$(dirname "$0")/.." && pwd -P)
app=${OPENUTAU_DIR:-"${TOOLS_DIR:-$repo/Tools}/OpenUtau"}
dll="$repo/.runtime/Voice.dll"
[[ -x "$app/OpenUtau" && -f "$app/OpenUtau.Core.dll" ]] ||
  { echo 'Set OPENUTAU_DIR to the unpacked OpenUtau 0.1.576 directory.' >&2; exit 1; }
export DOTNET_NOLOGO=1 DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_SKIP_FIRST_TIME_EXPERIENCE=1
export DOTNET_CLI_HOME="$repo/.runtime/dotnet"
export DOTNET_PROCESSOR_COUNT=${OU_THREADS:-1} OU_THREADS=${OU_THREADS:-1}
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1
export XDG_CACHE_HOME="$repo/.runtime/cache"
mkdir -p "$DOTNET_CLI_HOME" "$XDG_CACHE_HOME/OpenUtau"
if [[ -n ${OPENUTAU_DATA:-} ]]; then
  # Point at the data directory containing Singers and Dependencies.
  data=$(realpath "$OPENUTAU_DATA")
  [[ -d "$data/Singers" && -d "$data/Dependencies" ]] ||
    { echo 'No Singers or Dependencies under OPENUTAU_DATA.' >&2; exit 1; }
  export XDG_DATA_HOME="$repo/.runtime/data"
  mkdir -p "$XDG_DATA_HOME/OpenUtau/Logs"
  for lib in Singers Dependencies; do
    ln -sfnT "$data/$lib" "$XDG_DATA_HOME/OpenUtau/$lib"
  done
fi
if [[ ! -f "$dll" || "$repo/studio/Voice.cs" -nt "$dll" || "$app/OpenUtau.Core.dll" -nt "$dll" ]]; then
  sdk=$(dotnet --list-sdks | sed -nE 's/^([0-9.]+) \[(.*)\]$/\2\/\1/p' | sort -V | tail -1)
  csc="$sdk/Roslyn/bincore/csc.dll"
  [[ -f "$csc" ]] || { echo 'Install .NET SDK 8 or newer.' >&2; exit 1; }
  refs=()
  for f in "$app"/{System.*.dll,netstandard.dll,OpenUtau.Core.dll,NAudio.Core.dll,Serilog.dll,Serilog.Sinks.Console.dll}; do
    refs+=("-r:$f")
  done
  dotnet "$csc" -nologo -nowarn:1701 -noconfig -nostdlib -optimize -target:library \
    -out:"$dll" "${refs[@]}" "$repo/studio/Voice.cs"
fi
DOTNET_STARTUP_HOOKS="$dll" "$app/OpenUtau" "$@"
