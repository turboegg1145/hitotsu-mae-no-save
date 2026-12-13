// Run from any directory. Only build/ is written. Node 22+, no npm dependencies.
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
import { song, total, tail } from '../score/结尾/finish.mjs';
import { project, wave } from '../score/rpp.mjs';
import { bindTakes } from './takes.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const flags = process.argv.slice(2);
if (!flags.every(f => f === '--band' || f === '--mix')) {
  throw Error('Usage: node scripts/build.mjs [--band] [--mix]');
}
const library = process.env.SURGE_DATA_HOME;
delete process.env.SURGE_DATA_HOME; // portable files never embed local factory presets
mkdirSync('build', { recursive: true });
function vocal(...args) {
  execFileSync(process.execPath, ['score/结尾/score.mjs', ...args], { stdio: 'inherit' });
}
vocal('build/Dry.ustx');
vocal('build/Teto.ustx', 'session/Guide.flac');

const a = song();
const plan = bindTakes(a);
a.concert('Band', total, { from: 0, release: true, guide: true, tail, notes: [
  'ひとつ前のセーブ | 伴奏模板。演奏从第 2 小节开始。插件与音色需另装。',
  '10 Cloud → Pads / MKS-70 Warm Pad     14 Room → Keys / Soft Suitcase',
  '用 node scripts/build.mjs --band 载入本机的 Surge XT 预置。'
] });
const band = readFileSync('build/Band.rpp', 'utf8');
const markers = band.match(/^  MARKER .*$/gm);
const start = 12 * 15 / 168 + 0.29;
const duration = 10242514 / 48000;
const end = a.bar(total);
const midi = a.parts.filter(p => p.a.length).map(p => ({
  name: p.title, color: p.color, level: p.gain, pan: p.pan, mute: true,
  items: [a.midi(p, end)], envs: p.opts.envs || []
}));
function reference(stem, name, color, mute) {
  // The printed master is trimmed. The guide starts at project zero.
  // Use lossless sources so seeking into a verse keeps sample alignment.
  const guide = stem === 'Guide';
  const item = wave('../session/' + stem + '.flac', name, guide ? 0 : start,
    guide ? start + duration : duration, 0, 0, 0, 0).replace('<SOURCE WAVE', '<SOURCE FLAC');
  return { name, color, mute, items: [item], height: 90 };
}
const mix = project({ target: '.', pattern: 'Preview', start, duration, zoomp: 8,
  notes: [
    'ひとつ前のセーブ | 全曲 02 · 重音テト · 168 BPM · E♭',
    '前两轨为互斥的成品与伴奏。切换时请静音另一轨。',
    '其余是可编辑的 MIDI，保留音量包络，默认静音。插件工程见 Band.rpp。',
    '工程时间 = 听感时间 + 1.36143 秒。请另存后再编辑。'
  ],
  tracks: [
    reference('Master', 'ひとつ前のセーブ  /  重音テト', 0xd04b66, false),
    reference('Guide', '伴奏  /  Instrumental', 0x247a83, true),
    ...midi
  ]
}).replace('  TEMPO 168 4 4', m => m + '\n' + markers.join('\n'));
writeFileSync('build/Hitotsu.rpp', mix);
const rows = markers.map(m => {
  const [, index, time, label] = m.match(/MARKER (\d+) (\S+) "(.*?)"/);
  return [index, (+time - start).toFixed(3), time, label].join('\t');
});
writeFileSync('build/cues.tsv', ['id\tmaster_s\tproject_s\tlabel', ...rows, ''].join('\n'));
console.log('build/Hitotsu.rpp  %d MIDI tracks, %d markers, %d vocal takes', midi.length, rows.length, plan.length);

if (flags.length) {
  process.env.SURGE_DATA_HOME = library || 'Tools/usr/share/surge-xt';
  if (!existsSync(process.env.SURGE_DATA_HOME + '/patches_factory')) {
    throw Error('Set SURGE_DATA_HOME to the Surge XT data directory containing patches_factory.');
  }
  const production = song();
  bindTakes(production);
  if (flags.includes('--band')) {
    production.concert('Instrumental', total, { from: 0, guide: true, release: true, tail });
    console.log('build/Instrumental.rpp  local presets, no vocal audio');
  }
  if (flags.includes('--mix')) {
    for (const { file } of plan) {
      const dir = 'build/' + file.split('/').slice(0, -1).join('/') + '/';
      const stamp = dir + 'ok.sha256';
      assert.ok(existsSync(stamp), 'Render with bash studio/sing.sh first: ' + dir);
      const hash = name => createHash('sha256').update(readFileSync(dir + name)).digest('hex');
      const lines = readFileSync(stamp, 'utf8').trim().split('\n');
      for (const name of ['input.ustx', 'Teto_01.wav']) {
        assert.ok(statSync(dir + name).size > 44 && lines.includes(hash(name) + '  ' + name),
          'Changed take, run bash studio/sing.sh again: ' + dir);
      }
    }
    production.concert('Mix', total, { from: 12, release: true, tail,
      notes: ['全曲 02 | 干声已对齐，音量变化由各轨包络控制。导出后裁掉 290 毫秒。'] });
    console.log('build/Mix.rpp  local presets and vocal takes');
  }
}
