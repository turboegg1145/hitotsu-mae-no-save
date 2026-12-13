import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';

// Each row binds a dry part (or a pair sung in one pass) to one or more edits
// in the REAPER session. Preserve the original nudges on the backing vocals.
// Columns: OpenUtau part index, item count, additional delay in milliseconds.
const takes = [
  [[0, 1]], [2], [5], [6], [7], [8], [9], [10], [11], [14], [15],
  [[3, 4]], [12], [13], [19, 1, 9], [25, 1, 8], [26, 1, 8], [28],
  [[16, 17], 5, 11], [18, 3, 8], [20, 1, 9], [21, 1, 9], [22, 1, 9],
  [23, 1, 8], [24, 1, 8], [27, 1, 8]
];
const at = item => Number(item.match(/\bPOSITION (\S+)/)[1]);
const tps = 480 * 168 / 60;

export function bindTakes(arrangement) {
  const dry = JSON.parse(readFileSync('build/Dry.ustx', 'utf8'));
  assert.equal(dry.bpm, 168);
  const pending = arrangement.extra.flatMap(t =>
    (t.items || []).map((str, i) => ({ track: t, str, i })));
  const used = takes.flatMap(([idx]) => idx).sort((a,b) => a - b);
  assert.deepEqual(used, dry.voice_parts.map((_,i) => i));
  const plan = takes.map(([idx, count = 1, delayMs = 0], j) => {
    const indices = [idx].flat();
    const parts = indices.map(i => dry.voice_parts[i]);
    const track = parts[0].track_no;
    assert.ok(parts.every(p => p.track_no === track));
    const edits = pending.splice(0, count);
    assert.equal(edits.length, count);
    const start = Math.min(...edits.map(e => at(e.str))) - delayMs / 1000;
    // Keep a whole beat of space for the initial consonant when possible.
    const origin = Math.max(0, Math.floor(
      Math.min(start * tps, ...parts.map(p => p.position)) / 480 - 1) * 480);
    const dir = 'parts/' + String(j + 1).padStart(2, '0');
    const file = dir + '/Teto_01.wav';
    const input = {
      ...dry, wave_parts: [], tracks: [{ ...dry.tracks[track], volume: 0 }],
      voice_parts: parts.map(p => ({ ...p, track_no: 0, position: p.position - origin }))
    };
    mkdirSync('build/' + dir, { recursive: true });
    writeFileSync('build/' + dir + '/input.ustx', JSON.stringify(input));
    for (const { track, str, i } of edits) {
      const offset = at(str) - delayMs / 1000 - origin / tps;
      assert.ok(offset >= 0 && offset < 1 + 24, 'Unexpected source position');
      track.items[i] = str.replace(/\bFILE ".*"/, 'FILE "' + file + '"')
        .replace(/\bSOFFS \S+/, 'SOFFS ' + offset.toFixed(9));
    }
    return { file, track, indices, names: parts.map(p => p.name), origin, delayMs, count };
  });
  assert.equal(pending.length, 0);
  writeFileSync('build/parts/index.json', JSON.stringify(plan, null, 2) + '\n');
  return plan;
}
