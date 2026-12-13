// Tests for the published arrangement. Adapt the reference counts after composing changes.
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const text = file => readFileSync(file, 'utf8');
const json = file => JSON.parse(text(file));
const count = (s, re) => (s.match(re) || []).length;
const same = (a,b) => assert.ok(readFileSync(a).equals(readFileSync(b)), a + ' differs from ' + b);
execFileSync(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit' });
for (const name of ['Band.mid', 'Band.rpp', 'Hitotsu.rpp', 'cues.tsv']) {
  same('session/' + name, 'build/' + name);
}
same('audio/Hitotsu.lrc','build/whole.lrc');
const midi = readFileSync('session/Band.mid');
assert.equal(midi.toString('ascii', 0, 4), 'MThd');
assert.deepEqual([8,10,12].map(i => midi.readUInt16BE(i)), [1,20,960]);
const band = text('session/Band.rpp');
const listen = text('session/Hitotsu.rpp');
for (const rpp of [band, listen]) {
  assert.equal(count(rpp, /^  MARKER /gm), 46);
  assert.equal(count(rpp, /<SOURCE MIDI/g), 19);
  assert.equal(count(rpp, /^\s*E \d+ 90 /gm), 10748);
  assert.doesNotMatch(rpp, /<STATE|NaN|Infinity|<SOURCE WAVE/);
}
assert.equal(count(band, /^  <TRACK$/gm), 26);
assert.equal(count(band, /<VOLENV2/g), 24);
assert.equal(count(listen, /\bMUTESOLO 0 /g), 1);
assert.equal(count(listen, /<SOURCE FLAC/g), 2);
assert.doesNotMatch(listen, /<CLAP |<JS |<VST /);
for (const [,file] of listen.matchAll(/^\s*FILE "([^"]+)"/gm)) {
  assert.ok(['../session/Guide.flac','../session/Master.flac'].includes(file));
  for (const dir of ['build','session']) assert.ok(existsSync(resolve(dir,file)));
}
console.log('OK  MIDI, 10,748 notes, 46 cues, both REAPER sessions, media links and LRC');

const saved = text('session/Teto.ustx');
assert.match(saved, /^  relative_path: Guide\.flac\r?$/m);
assert.equal(count(saved, /^    lyric: /gm), 849);
assert.equal(count(saved, /^  notes:/gm), 29);
const dry = json('build/Dry.ustx');
const wet = json('build/Teto.ustx');
const num = p => p.notes.length;
assert.deepEqual(dry.tracks.map((_,t) => dry.voice_parts.filter(p => p.track_no === t)
  .reduce((n,p) => n + num(p), 0)), [562,286,1]);
assert.equal(wet.wave_parts[0].relative_path, '../session/Guide.flac');
assert.equal(dry.wave_parts.length, 0);
for (let i=0; i<dry.voice_parts.length; i++) {
  const withoutGain = p => ({ ...p, curves: p.curves.filter(c => c.abbr !== 'dyn') });
  assert.deepEqual(withoutGain(dry.voice_parts[i]), withoutGain(wet.voice_parts[i]));
}
assert.notDeepEqual(dry.voice_parts[8].curves, wet.voice_parts[8].curves);
const plan = json('build/parts/index.json');
assert.equal(plan.length, 26);
assert.equal(plan.reduce((n,t) => n+t.count, 0), 32);
for (const take of plan) {
  const page = json(dirname('build/' + take.file) + '/input.ustx');
  assert.equal(page.tracks.length, 1);
  assert.deepEqual(page.voice_parts.map(p => ({
    ...p, track_no: take.track, position: p.position + take.origin
  })), take.indices.map(i => dry.voice_parts[i]));
}
console.log('OK  29 OpenUtau parts, 849 notes, dry and audition dynamics, 26 takes and 32 edits');

if (process.argv.includes('--voices')) {
  // Reattach each phone to the full time axis. Both reports round to 0.01 ms.
  function phones(path, track, offset = 0) {
    return text(path).trimEnd().split(/\r?\n/).slice(1).map(row => {
      const [tr,part,t,d,pre,key,sy,alias,status] = row.split('\t');
      assert.equal(status,'OK');
      return [track ?? +tr,part,+t + offset,+d,+pre,key,sy,alias];
    });
  }
  const order = (a,b) => a[0] - b[0] || a[2] - b[2];
  const ref = phones('build/reopen/phones.tsv').sort(order);
  const sung = plan.flatMap(p => phones(dirname('build/' + p.file) + '/phones.tsv',
    p.track, p.origin * 1000 / 1344)).sort(order);
  assert.equal(ref.length,849);
  assert.equal(sung.length,ref.length);
  ref.forEach((row,i) => row.forEach((v,j) => {
    const w = sung[i][j];
    assert.ok(typeof v === 'number' ? Math.abs(v - w) <= 0.011 : v === w,
      'Mismatch on phone ' + (i+1) + ', column ' + (j+1) + ': ' + v + ' vs ' + w);
  }));
  console.log('OK  Every regenerated phone matches the reopened score to 0.011 ms');
}
