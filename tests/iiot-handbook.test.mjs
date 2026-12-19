import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MORNING, aliasFrequency, aliasPlot, beltInventory, encoderSpeed, loopBudget, loopCurrent, loopReading, storageStall, transport, valveFlow, valveMove, velocityFromAcceleration, bottleneck, bufferOutcome, driveShare, freshnessState, gearTrain, loadShare, mechanicalPower, resonance, responseWindow, thermalResponse } from '../assets/js/iiot-handbook.mjs';

const chapters = {
  1: 'chapter-01-from-industrial-automation-to-intelligent-industrial-systems',
  2: 'chapter-02-why-do-we-need-intelligent-industrial-systems',
  3: 'chapter-03-how-does-the-physical-world-actually-work',
  4: 'chapter-04-sensors-actuators-and-embedded-systems',
};
const page = n => readFileSync(new URL(`../iiot-handbook/${chapters[n]}.html`, import.meta.url), 'utf8');
const source = n => readFileSync(new URL(`../iiot-handbook/md/${chapters[n]}.md`, import.meta.url), 'utf8');

test('the conveyor keeps a constant total while Drive 2 loses its share', () => {
  MORNING.times.forEach((_, i) => {
    const { total, shares } = loadShare(MORNING.drives.map(d => d[i]));
    assert.equal(total, 60);
    assert.equal(Math.round(shares.reduce((a, b) => a + b, 0)), 100);
  });
  assert.equal(Math.round(loadShare([28, 5, 27]).shares[1]), 8);
  assert.deepEqual(loadShare([0, 0, 0]).shares, [0, 0, 0]);
});

test('freshness distinguishes fresh, stale and unknown observations', () => {
  assert.equal(freshnessState(5, 5), 'fresh');
  assert.equal(freshnessState(5.01, 5), 'stale');
  assert.equal(freshnessState(-1, 5), 'unknown');
  assert.equal(freshnessState(NaN, 5), 'unknown');
});

test('the line output follows the constraint, which moves after an improvement', () => {
  const caps = c => c.map(capacity => ({ capacity }));
  assert.deepEqual(bottleneck(caps([340, 300, 320])).output, 300);
  assert.equal(bottleneck(caps([340, 300, 320])).constraint, 1);
  assert.equal(bottleneck(caps([400, 300, 320])).output, 300);
  assert.equal(bottleneck(caps([340, 360, 320])).constraint, 2);
});

test('the same warning fits or fails depending on organizational preparation', () => {
  const steps = removed => [6, 36, 12, 8].map((hours, i) => ({ hours, removed: removed.includes(i) }));
  assert.deepEqual(responseWindow(48, steps([])), { needed: 62, margin: -14, fits: false });
  assert.equal(responseWindow(48, steps([2])).fits, false);
  assert.deepEqual(responseWindow(48, steps([1])), { needed: 26, margin: 22, fits: true });
});

test('buffer cover decides whether a stoppage starves the next stage', () => {
  assert.deepEqual(bufferOutcome(640, 320, 1.5), { cover: 2, starved: 0, lostTonnes: 0 });
  assert.deepEqual(bufferOutcome(640, 320, 4), { cover: 2, starved: 2, lostTonnes: 640 });
  assert.equal(bufferOutcome(640, 320, 10).lostTonnes, 2560);
});

for (const n of [1, 2, 3, 4]) {
  test(`chapter ${n}: figures are numbered contiguously, sections match the handbook template`, () => {
    const html = page(n);
    const figures = [...html.matchAll(new RegExp(`<figcaption><b>Figure ${n}\\.(\\d+)\\b`, 'g'))].map(m => Number(m[1]));
    assert.ok(figures.length > 20, `chapter ${n} has ${figures.length} figures`);
    assert.deepEqual(figures, Array.from({ length: figures.length }, (_, i) => i + 1));
    assert.match(html, /type="module" src="\/assets\/js\/iiot-handbook.mjs"/);
    assert.doesNotMatch(source(n), /```python|data-answer=|data-iiot-lab=|^## .*(Questions and Worked Answers|Experiments|Acceptance Criteria)/m);
    for (const h of ['If You Only Read One Section', 'Summary', 'What Comes Next', 'Frequently Asked Questions', 'Glossary Terms Introduced', 'References and Further Reading', 'Revision History']) {
      assert.ok(html.includes(`>${h}</h2>`), h);
    }
    const faq = source(n).split('## Frequently Asked Questions')[1].split('\n## ')[0];
    assert.ok((faq.match(/^\*\*Q:/gm) || []).length <= 6, 'FAQ stays short');
    for (const svg of html.match(/<svg class="ix-svg[\s\S]*?<\/svg>/g) || []) {
      assert.match(svg, /role="img"/);
      assert.match(svg, /<title id=/);
    }
  });
}

test('every interactive figure is wired and works without JavaScript', () => {
  const hooks = { 1: ['loadshare', 'freshness'], 2: ['warning', 'bottleneck', 'buffer'], 3: ['gearbox', 'thermal', 'resonance', 'beltload', 'drivemargin'], 4: ['loop', 'encoder', 'alias', 'stall', 'transport', 'valve'] };
  for (const [n, keys] of Object.entries(hooks)) {
    const html = page(n);
    for (const key of keys) {
      const fig = html.match(new RegExp(`<figure class="ix-fig[^"]*"(?: data-ix-anim)? data-ix="${key}"[\\s\\S]*?</figure>`))?.[0];
      assert.ok(fig, `${key} figure`);
      assert.match(fig, /class="ix-controls ix-live" hidden/, `${key} hides controls until enhanced`);
      assert.match(fig, /<figcaption>/);
    }
  }
  assert.ok(page(1).includes('data-ix-anim'));
  assert.ok(page(2).includes('data-ix-anim'));
  assert.ok(page(3).includes('data-ix-anim'));
  assert.ok(page(4).includes('data-ix-anim'));
});

test('chapter 3: physical models reproduce the numbers quoted in the text', () => {
  assert.equal(Math.round(mechanicalPower(100, 1000) / 100) / 10, 10.5);
  assert.equal(mechanicalPower(100, 0), 0);
  const ideal = gearTrain(1500, 100, 10);
  assert.equal(ideal.rpm, 150);
  assert.equal(ideal.torque, 1000);
  assert.equal(Math.round(ideal.powerIn / 100) / 10, 15.7);
  assert.equal(Math.round(ideal.powerOut), Math.round(ideal.powerIn));
  assert.equal(gearTrain(1500, 100, 10, 0.95).torque, 950);
  const base = thermalResponse(1000, 25, 10800);
  assert.equal(base.equilibrium, 65);
  assert.equal(base.temperature.toFixed(1), '64.6');
  assert.equal(base.tau / 60, 40);
  assert.equal(Math.round(thermalResponse(1400, 25, 1e9).temperature), 81);
  assert.equal(Math.round(thermalResponse(1000, 18, 1e9).temperature), 81);
  assert.ok(thermalResponse(1000, 18, 0).tau > base.tau, 'weaker cooling responds more slowly');
  assert.equal(resonance(30), 5);
  assert.equal(resonance(25).toFixed(1), '2.9');
  assert.ok(resonance(50) < 1);
  const belt = beltInventory(60, 2, 300);
  assert.equal(belt.travel, 30);
  assert.equal(belt.flow.toFixed(1), '83.3');
  assert.equal(belt.perMetre.toFixed(1), '41.7');
  assert.equal(belt.tonnes.toFixed(2), '2.50');
  assert.equal(beltInventory(60, 1, 300).tonnes.toFixed(2), '5.00');
  assert.deepEqual(driveShare(60, 5), { each: 27.5, margin: 2.5, within: true });
  assert.deepEqual(driveShare(60, 0), { each: 30, margin: 0, within: true });
  assert.equal(driveShare(70, 0).within, false);
});

test('chapter 4: measurement models reproduce the numbers quoted in the text', () => {
  assert.equal(loopCurrent(0), 4);
  assert.equal(loopCurrent(100), 20);
  assert.equal(loopCurrent(58).toFixed(2), '13.28');
  assert.equal(loopCurrent(78).toFixed(2), '16.48');
  const mid = loopBudget(21.6, loopCurrent(78));
  assert.equal(mid.receiverV.toFixed(2), '4.12');
  assert.equal(mid.margin.toFixed(2), '0.82');
  assert.ok(mid.ok);
  assert.equal(loopBudget(21.6, 20).ok, false, 'the loop fails at full scale on a low supply');
  assert.equal(loopBudget(21.6, 22).receiverV.toFixed(1), '5.5');
  assert.equal(Math.round(loopReading(21.6, loopCurrent(78)).reading), 78);
  const short = loopReading(21.6, loopCurrent(100));
  assert.ok(short.limited && short.mA < 20 && short.reading < 100, 'a weak supply makes a hot motor read low');
  assert.equal(loopReading(21.6, 22).mA, short.mA, 'a fault signal cannot exceed what the supply can push');
  assert.equal(loopReading(24, 22).clipped, true);
  assert.equal(loopReading(24, 22).reading, 100);
  const half = { stem: 50, plug: 50 };
  assert.equal(valveFlow(50), 33);
  assert.deepEqual(valveMove(half, 80), { stem: 80, plug: 80 });
  assert.deepEqual(valveMove(half, 58, 'sticking'), half, 'small changes do nothing');
  assert.deepEqual(valveMove(half, 62, 'sticking'), { stem: 66, plug: 66 }, 'a larger change overshoots');
  assert.deepEqual(valveMove(half, 90, 'loose'), { stem: 90, plug: 50 }, 'the stem moves, the plug does not');
  assert.equal(aliasFrequency(900, 1000), 100);
  assert.equal(aliasFrequency(900, 6400), 900);
  assert.equal(aliasFrequency(5500, 6400), 900);
  assert.equal(aliasPlot(900, 1000).samples.length, 11);
  const fast = encoderSpeed(1500);
  assert.equal(fast.expected, 60);
  assert.equal(fast.rpmPerCount, 25);
  assert.deepEqual(fast.readings, [1500]);
  const slow = encoderSpeed(15);
  assert.equal(slow.expected.toFixed(1), '0.6');
  assert.deepEqual(slow.readings, [0, 25]);
  assert.equal(slow.intervalMs.toFixed(1), '16.7');
  assert.equal(velocityFromAcceleration(1, 25).toFixed(1), '6.4');
  assert.equal(velocityFromAcceleration(1, 1000).toFixed(2), '0.16');
  assert.deepEqual(storageStall(2), { backlog: 76800, lost: 0, recovery: 4 });
  assert.ok(storageStall(3.4).lost > 0, 'a stall past about three seconds loses data');
  assert.equal(storageStall(3.3).lost, 0);
  const t10 = transport(10);
  assert.equal(t10.front, 20);
  assert.equal(t10.tonnes.toFixed(2), '2.22');
  assert.equal(t10.discharge, 300);
  assert.equal(transport(30).discharge, 200);
  assert.equal(transport(40).tonnes.toFixed(2), '1.67');
  assert.equal(Math.round(Math.hypot(4.0, 4.61) * 10) / 10, 6.1, 'the two vibration bands add up to the reported overall value');
});
