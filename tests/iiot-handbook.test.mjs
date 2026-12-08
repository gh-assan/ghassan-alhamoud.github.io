import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dataVolume, diagnose, freshness, loadMetrics } from '../assets/js/iiot-handbook.mjs';

const stem = 'chapter-01-from-industrial-automation-to-intelligent-industrial-systems';
const rendered = readFileSync(new URL(`../iiot-handbook/${stem}.html`, import.meta.url), 'utf8');
const source = readFileSync(new URL(`../iiot-handbook/md/${stem}.md`, import.meta.url), 'utf8');

test('conveyor examples have the same total at different degrees of imbalance', () => {
  const cases = [
    [[20, 20, 20], 60, 0],
    [[15, 15, 15], 45, 0],
    [[28, 5, 27], 60, 115],
    [[30, 0, 30], 60, 150],
    [[0, 0, 0], 0, null],
  ];
  for (const [power, total, spread] of cases) {
    const actual = loadMetrics(power);
    assert.equal(actual.total, total);
    assert.equal(actual.spread == null ? null : Math.round(actual.spread), spread);
    assert.equal(Math.round(actual.shares.reduce((sum, share) => sum + share, 0)), total ? 100 : 0);
  }
});

test('recording window changes storage independently of sampling bandwidth', () => {
  const full = dataVolume(3, 12800, 16, 24);
  const half = dataVolume(3, 12800, 16, 12);
  assert.deepEqual(full, { samples: 115200, megabitsPerSecond: 1.8432, gigabytesPerDay: 19.90656 });
  assert.equal(half.megabitsPerSecond, full.megabitsPerSecond);
  assert.equal(half.gigabytesPerDay, full.gigabytesPerDay / 2);
});

test('the browser diagnostic agrees with the chapter Python example', () => {
  const [definition, example] = [...source.matchAll(/^```python\n([\s\S]*?)^```/gm)].map(match => match[1]);
  const cases = [
    [[28, 5, 27], 'steady_production', 1, false],
    [[20, 20, 20], 'steady_production', 5, false],
    [[15, 10, 5], 'steady_production', 5.01, false],
    [[12.5, 10, 7.5], 'steady_production', 5, false],
    [[28, 5, 27], 'steady_production', 1, true],
    [[28, 5, 27], 'startup', 1, true],
    [[3, 3, 3], 'steady_production', 1, false],
    [[30, -1, 25], 'steady_production', 1, false],
  ];
  const python = definition + `\nimport json
print(json.dumps([
    assess_drives([
        DriveObservation("drive-01", powers[0], 1),
        DriveObservation("drive-02", None if missing else powers[1], age),
        DriveObservation("drive-03", powers[2], 1),
    ], mode)
    for powers, mode, age, missing in json.loads(${JSON.stringify(JSON.stringify(cases))})
]))`;
  const outcomes = JSON.parse(execFileSync('python3', ['-c', python], { encoding: 'utf8' }));
  cases.forEach((args, i) => {
    const [status, , metrics] = diagnose(...args);
    assert.equal(status, outcomes[i].status);
    if (metrics) {
      assert.equal(metrics.total, outcomes[i].total_power_kw);
      assert.equal(Number(metrics.spread.toFixed(2)), outcomes[i].load_spread_percent);
    }
  });
  assert.match(execFileSync('python3', ['-c', definition + '\n' + example], { encoding: 'utf8' }), /'status': 'ABNORMAL'/);
  assert.equal(freshness(5, 5), true);
  assert.equal(freshness(5.01, 5), false);
  assert.equal(freshness(-1, 5), false);
});

test('generated chapter includes the manuscript, native figures, and all source interactions', () => {
  const figures = [...rendered.matchAll(/<figcaption>Figure 1\.(\d+)\b/g)].map(match => Number(match[1]));
  assert.deepEqual(figures, Array.from({ length: 24 }, (_, i) => i + 1));
  assert.equal((rendered.match(/<h2 id="\d+-/g) || []).length, 19);
  assert.match(rendered, /type="module" src="\/assets\/js\/iiot-handbook.mjs"/);
  for (const key of ['loads', 'volume', 'scenarios', 'freshness', 'diagnostic', 'worksheet', 'assessment']) {
    assert.ok(rendered.includes(`data-iiot-lab="${key}"`), key);
  }
  assert.equal([...rendered.matchAll(/data-answer="[012]"/g)].length, 8);
  assert.doesNotMatch(rendered, /Editorial notes — outside the chapter|data-client-defined-widget/);
});
