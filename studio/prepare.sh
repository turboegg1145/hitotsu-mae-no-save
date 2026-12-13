#!/usr/bin/env bash
# Build only the instruments used in this song. Keep user installations intact.
set -euo pipefail
source "$(dirname "$0")/paths.sh"
cd "$repo"
headers=${CLAP_INCLUDE:-"$tools/clap/include"}
surge=${SURGE_CLAP:-"$tools/usr/lib/clap/Surge XT.clap"}
samples=${SAMPLE_ROOT:-"$tools/Instruments"}
samples=$(realpath "$samples")
for f in "$headers/clap/clap.h" "$tools/usr/include/sfizz.h" "$tools/usr/lib/libsfizz.so" \
         "$surge" "$SURGE_DATA_HOME/patches_factory/Pads/MKS-70 Warm Pad.fxp" \
         "$SURGE_DATA_HOME/patches_factory/Keys/Soft Suitcase.fxp" \
         "$samples/BLACK_PEARL_2023_repack/Black_Pearl_2023_repack.sfz" \
         "$samples/karoryfer.growlybass-master/growlybass_clean.sfz" \
         "$samples/BlackAndGreen/Programs/modules/maps_green/ord.sfz"; do
  [[ -f "$f" ]] || { printf 'Missing %s\n' "$f" >&2; exit 1; }
done
for name in BLACK_PEARL_2023_repack karoryfer.growlybass-master BlackAndGreen; do
  ln -sfnT "$samples/$name" "$INSTRUMENTS_DIR/$name"
done
node studio/maps.mjs
"${CXX:-g++}" -O3 -Wall -Wextra -std=c++17 -shared -fPIC -fvisibility=hidden \
  -I "$headers" -I "$tools/usr/include" studio/Player.cpp \
  -L "$tools/usr/lib" -lsfizz -o "$CLAP_PATH/Migimimi.clap"
ln -sfnT "$(realpath "$surge")" "$CLAP_PATH/Surge XT.clap"
mkdir -p "$ini/Effects"/{Slot,Migimimi}
cp studio/FX/*.jsfx "$ini/Effects/Migimimi/"
cp score/音色/*.jsfx "$ini/Effects/Slot/"
if [[ ! -f "$ini/reaper.ini" ]]; then
  cat > "$ini/reaper.ini" <<'INI'
[REAPER]
lastproject=
linux_audio_mode=3
linux_audio_nch_in=0
linux_audio_nch_out=2
linux_audio_srate=48000
linux_audio_bsize=1024
linux_audio_bufs=4
INI
fi
node scripts/build.mjs --band
echo 'Ready to open build/Instrumental.rpp via studio/reaper.sh'
