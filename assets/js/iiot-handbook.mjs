// Interactive figures for the IIoT handbook.
// Pure functions are exported for tests; DOM wiring runs only in a browser.

export const MORNING = {
  times: ['08:00', '08:30', '09:00', '09:30', '10:00'],
  drives: [[20, 21, 22, 25, 28], [20, 19, 16, 10, 5], [20, 20, 22, 25, 27]],
  temperature: [58, 61, 66, 72, 78],
  vibration: [2.0, 2.4, 3.2, 4.7, 6.1],
  rated: 30,
};

export function loadShare(powers) {
  const total = powers.reduce((sum, p) => sum + p, 0);
  return { total, shares: powers.map(p => (total ? p / total * 100 : 0)) };
}

export function freshnessState(ageSeconds, limitSeconds) {
  if (!Number.isFinite(ageSeconds) || ageSeconds < 0) return 'unknown';
  return ageSeconds <= limitSeconds ? 'fresh' : 'stale';
}

export function bottleneck(stages) {
  const output = Math.min(...stages.map(s => s.capacity));
  const constraint = stages.findIndex(s => s.capacity === output);
  return { output, constraint, idle: stages.map(s => s.capacity - output) };
}

export function responseWindow(warningHours, steps) {
  const needed = steps.reduce((sum, s) => sum + (s.removed ? 0 : s.hours), 0);
  return { needed, margin: warningHours - needed, fits: needed <= warningHours };
}

export function bufferOutcome(bufferTonnes, rateTph, stopHours) {
  const cover = bufferTonnes / rateTph;
  const starved = Math.max(0, stopHours - cover);
  return { cover, starved, lostTonnes: Math.round(starved * rateTph) };
}

// ----- Chapter 3: physical models (educational, deliberately simple) -----

export function mechanicalPower(torqueNm, rpm) {
  return torqueNm * rpm * 2 * Math.PI / 60; // watts
}

export function gearTrain(inRpm, inNm, ratio, efficiency = 1) {
  const powerIn = mechanicalPower(inNm, inRpm);
  return { rpm: inRpm / ratio, torque: inNm * ratio * efficiency, powerIn, powerOut: powerIn * efficiency, loss: powerIn * (1 - efficiency) };
}

// Lumped thermal model: one heat source, one cooling path, one thermal mass.
export const THERMAL = { ambient: 25, start: 25, capacity: 60000 }; // J/°C
export function thermalResponse(heatW, coolingWperC, seconds, { ambient, start, capacity } = THERMAL) {
  const equilibrium = ambient + heatW / coolingWperC;
  const tau = capacity / coolingWperC;
  return { equilibrium, tau, temperature: equilibrium + (start - equilibrium) * Math.exp(-seconds / tau) };
}

export function resonance(freqHz, naturalHz = 30, damping = 0.1) {
  const r = freqHz / naturalHz;
  return 1 / Math.sqrt((1 - r * r) ** 2 + (2 * damping * r) ** 2);
}

export function beltInventory(lengthM, speedMs, feedTph) {
  const travel = lengthM / speedMs;
  const flow = feedTph * 1000 / 3600; // kg/s
  return { travel, flow, perMetre: flow / speedMs, tonnes: flow * travel / 1000 };
}

export function driveShare(demandKw, drive2Kw, ratedKw = 30) {
  const each = Math.max(0, demandKw - drive2Kw) / 2;
  return { each, margin: ratedKw - each, within: each <= ratedKw };
}

// ----- Chapter 4: measurement, acquisition and actuation (educational) -----

// 4–20 mA transmitter scaled 0–100 °C.
export function loopCurrent(value, lo = 0, hi = 100) {
  return 4 + 16 * (value - lo) / (hi - lo);
}

// Voltage budget of a loop: receiver and cable drop plus a fixed allowance for transmitter and barrier.
export const LOOP = { receiverOhm: 250, cableOhm: 40, deviceV: 16 };
export function loopBudget(supplyV, mA, { receiverOhm, cableOhm, deviceV } = LOOP) {
  const required = (receiverOhm + cableOhm) * mA / 1000 + deviceV;
  return { receiverV: receiverOhm * mA / 1000, required, margin: supplyV - required, ok: supplyV >= required };
}

// What the loop really delivers when the supply is too low, and what a 1–5 V receiver that clips at 5 V then reports.
export function loopReading(supplyV, wantedmA, { receiverOhm, cableOhm, deviceV } = LOOP) {
  const limit = Math.max(0, (supplyV - deviceV) / (receiverOhm + cableOhm) * 1000);
  const mA = Math.min(wantedmA, limit);
  const volts = Math.min(receiverOhm * mA / 1000, 5);
  return { mA, limited: wantedmA > limit, clipped: receiverOhm * mA / 1000 > 5, reading: (volts - 1) / 4 * 100 };
}

// Frequency that a sampled cosine appears to have.
export function aliasFrequency(f, fs) {
  return Math.abs(f - fs * Math.round(f / fs));
}

// Fixed-gate counting versus timing between edges.
export function encoderSpeed(rpm, countsPerRev = 240, gateS = 0.01) {
  const expected = rpm / 60 * countsPerRev * gateS;
  const rpmPerCount = 60 / (countsPerRev * gateS);
  return {
    expected,
    rpmPerCount,
    readings: [...new Set([Math.floor(expected + 1e-9), Math.ceil(expected - 1e-9)])].map(c => c * rpmPerCount),
    intervalMs: rpm > 0 ? 60000 / (rpm * countsPerRev) : Infinity,
  };
}

export function velocityFromAcceleration(accelRms, freqHz) {
  return accelRms / (2 * Math.PI * freqHz) * 1000; // m/s² → mm/s
}

// Backlog after storage stops accepting writes for a while, with a fixed queue.
export const ACQ = { rate: 38400, write: 57600, queue: 128000 }; // bytes/s, bytes/s, bytes
export function storageStall(stallS, { rate, write, queue } = ACQ) {
  const backlog = rate * stallS;
  const kept = Math.min(backlog, queue);
  return { backlog, lost: Math.max(0, backlog - queue), recovery: kept / (write - rate) };
}

// Feed reduced at t = 0 on a uniformly loaded belt at constant speed.
export function transport(t, { length = 60, speed = 2, before = 300, after = 200 } = {}) {
  const front = Math.min(Math.max(speed * t, 0), length);
  const kgPerM = tph => tph * 1000 / 3600 / speed;
  return {
    front,
    tonnes: (front * kgPerM(after) + (length - front) * kgPerM(before)) / 1000,
    inlet: after,
    discharge: front >= length ? after : before,
  };
}

// Control valve: positions in percent open. A sticking stem waits for a large enough gap, then jumps too far.
// A loose plug stays where it was while the stem keeps following the command.
export const VALVE = { band: 12, overshoot: 4 };
export function valveMove({ stem, plug }, command, fault = 'healthy') {
  let next = command;
  if (fault === 'sticking') {
    const gap = command - stem;
    next = Math.abs(gap) < VALVE.band ? stem : Math.min(100, Math.max(0, command + Math.sign(gap) * VALVE.overshoot));
  }
  return { stem: next, plug: fault === 'loose' ? plug : next };
}
export function valveFlow(plug) {
  return Math.round(100 * (plug / 100) ** 1.6); // illustrative: flow is not proportional to opening
}

const fmtAge = s => (s < 60 ? `${Math.floor(s)} s` : s < 3600 ? `${Math.floor(s / 60)} min` : `${(s / 3600).toFixed(1)} h`);
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveal = fig => fig.querySelectorAll('.ix-live').forEach(el => { el.hidden = false; });

function whenVisible(el, onChange) {
  if (!('IntersectionObserver' in globalThis)) { onChange(true); return; }
  new IntersectionObserver(entries => entries.forEach(e => onChange(e.isIntersecting)), { threshold: 0.15 }).observe(el);
}

// Animated figures: pause button, and pause while off-screen.
function animated(fig) {
  if (reduced()) return;
  let userPaused = false;
  let offscreen = false;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'ix-pause';
  const sync = () => {
    fig.classList.toggle('ix-paused', userPaused || offscreen);
    button.setAttribute('aria-pressed', String(userPaused));
    button.setAttribute('aria-label', userPaused ? 'Play animation' : 'Pause animation');
    button.textContent = userPaused ? 'Play' : 'Pause';
  };
  button.addEventListener('click', () => { userPaused = !userPaused; sync(); });
  fig.prepend(button);
  whenVisible(fig, visible => { offscreen = !visible; sync(); });
  sync();
}

function loadshare(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const out = fig.querySelector('[data-ix-out]');
  const play = fig.querySelector('[data-ix-play]');
  const q = sel => fig.querySelector(sel);
  let timer = null;
  const render = i => {
    const powers = MORNING.drives.map(d => d[i]);
    const { total, shares } = loadShare(powers);
    powers.forEach((p, d) => {
      q(`[data-ix-bar="${d}"]`).style.setProperty('--h', `${p / 40 * 100}%`);
      q(`[data-ix-val="${d}"]`).textContent = `${p} kW`;
    });
    const t = MORNING.times[i];
    q('[data-ix-time]').textContent = t;
    out.value = t;
    q('[data-ix-total]').textContent = `${total} kW`;
    q('[data-ix-share]').textContent = `${Math.round(shares[1])}%`;
    q('[data-ix-temp]').textContent = `${MORNING.temperature[i]} °C`;
    q('[data-ix-vib]').textContent = `${MORNING.vibration[i].toFixed(1)} mm/s`;
  };
  const stop = () => { clearInterval(timer); timer = null; play.setAttribute('aria-pressed', 'false'); play.textContent = 'Play 08:00 → 10:00'; };
  slider.addEventListener('input', () => { stop(); render(Number(slider.value)); });
  play.addEventListener('click', () => {
    if (timer) return stop();
    let i = 0;
    slider.value = 0; render(0);
    play.setAttribute('aria-pressed', 'true'); play.textContent = 'Stop';
    timer = setInterval(() => {
      i += 1;
      if (i > 4) return stop();
      slider.value = i; render(i);
    }, reduced() ? 400 : 1100);
  });
  render(Number(slider.value));
  reveal(fig);
}

function freshness(fig) {
  const limit = 5;
  const card = fig.querySelector('[data-ix-card]');
  const state = fig.querySelector('[data-ix-state]');
  const msg = fig.querySelector('[data-ix-msg]');
  const gauge = fig.querySelector('[data-ix-gauge]');
  const value = card.querySelector('.ix-v');
  let observedAt = null;
  let reading = 65.0;
  const tick = () => {
    if (observedAt === null) return;
    const age = (Date.now() - observedAt) / 1000;
    const s = freshnessState(age, limit);
    const color = s === 'fresh' ? 'var(--ix-teal)' : 'var(--ix-amber)';
    card.style.setProperty('--ix-c', color);
    gauge.style.setProperty('--ix-c', color);
    gauge.style.setProperty('--w', `${Math.min(age / (limit * 4), 1) * 100}%`);
    state.textContent = s === 'fresh' ? `Fresh — ${fmtAge(age)} old` : `Stale — ${fmtAge(age)} old`;
    state.style.color = color;
    msg.textContent = s === 'fresh'
      ? 'Usable for this decision, subject to other quality checks.'
      : 'Current temperature is unknown. The last known value is still shown.';
  };
  fig.querySelector('[data-ix-receive]').addEventListener('click', () => {
    reading = Math.round((reading + 0.4 + Math.random() * 0.8) * 10) / 10;
    value.textContent = `${reading.toFixed(1)} °C`;
    observedAt = Date.now();
    tick();
  });
  whenVisible(fig, visible => { if (visible && observedAt === null) { observedAt = Date.now(); tick(); } });
  setInterval(tick, 500);
  reveal(fig);
}

function bottleneckFig(fig) {
  const sliders = [...fig.querySelectorAll('[data-ix-stage]')];
  const render = () => {
    const stages = sliders.map(s => ({ capacity: Number(s.value) }));
    const { output, constraint } = bottleneck(stages);
    sliders.forEach((s, i) => {
      const bar = fig.querySelector(`[data-ix-bar="${i}"]`);
      bar.style.setProperty('--h', `${s.value / 400 * 100}%`);
      bar.style.setProperty('--ix-c', i === constraint ? 'var(--ix-amber)' : 'var(--ix-teal)');
      fig.querySelector(`[data-ix-val="${i}"]`).textContent = `${s.value} t/h`;
      s.closest('label').querySelector('output').value = `${s.value} t/h`;
    });
    fig.querySelector('[data-ix-output]').textContent = `${output} t/h`;
    fig.querySelector('[data-ix-constraint]').textContent = fig.querySelectorAll('.ix-bars-labels span')[constraint].textContent;
    fig.querySelector('[data-ix-limit]').style.setProperty('--at', `${output / 400 * 100}%`);
  };
  sliders.forEach(s => s.addEventListener('input', render));
  fig.querySelectorAll('[data-ix-preset]').forEach(b => b.addEventListener('click', () => {
    b.dataset.ixPreset.split(',').forEach((v, i) => { sliders[i].value = v; });
    render();
  }));
  render();
  reveal(fig);
}

function warning(fig) {
  const warningHours = Number(fig.dataset.ixWarning);
  const segs = [...fig.querySelectorAll('[data-ix-step]')];
  const toggles = [...fig.querySelectorAll('[data-ix-remove]')];
  const status = fig.querySelector('.ix-status');
  const scale = Number(fig.dataset.ixScale);
  const render = () => {
    const removed = new Set(toggles.filter(t => t.getAttribute('aria-pressed') === 'true').map(t => t.dataset.ixRemove));
    const steps = segs.map(s => ({ hours: Number(s.dataset.ixHours), removed: removed.has(s.dataset.ixStep) }));
    steps.forEach((st, i) => {
      segs[i].style.setProperty('--w', `${(st.removed ? 0 : st.hours) / scale * 100}%`);
      segs[i].classList.toggle('ix-gone', st.removed);
    });
    const r = responseWindow(warningHours, steps);
    fig.querySelector('[data-ix-needed]').textContent = `${r.needed} h`;
    status.style.setProperty('--ix-c', r.fits ? 'var(--ix-teal)' : 'var(--ix-amber)');
    status.innerHTML = r.fits
      ? `<b>The response fits.</b> It completes ${r.margin} h before the expected functional failure.`
      : `<b>The warning is too late.</b> Failure is expected ${-r.margin} h before the response can be completed.`;
  };
  toggles.forEach(t => t.addEventListener('click', () => {
    t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true'));
    render();
  }));
  render();
  reveal(fig);
}

function buffer(fig) {
  const tonnes = Number(fig.dataset.ixBuffer);
  const rate = Number(fig.dataset.ixRate);
  const buttons = [...fig.querySelectorAll('[data-ix-stop]')];
  const level = fig.querySelector('[data-ix-level]');
  const status = fig.querySelector('.ix-status');
  const select = b => {
    buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const stop = Number(b.dataset.ixStop);
    const r = bufferOutcome(tonnes, rate, stop);
    const remaining = Math.max(0, 1 - stop / r.cover);
    level.style.setProperty('--h', `${remaining * 100}%`);
    fig.querySelector('[data-ix-left]').textContent = `${Math.round(remaining * tonnes)} t`;
    status.style.setProperty('--ix-c', r.starved ? 'var(--ix-amber)' : 'var(--ix-teal)');
    status.innerHTML = r.starved
      ? `<b>Processing stops.</b> The buffer covers ${r.cover} h; the remaining ${r.starved} h starve the next stage, about ${r.lostTonnes.toLocaleString('en')} t of lost production.`
      : `<b>No production loss.</b> The ${stop} h stoppage fits within the ${r.cover} h the buffer can cover.`;
  };
  buttons.forEach(b => b.addEventListener('click', () => select(b)));
  select(buttons.find(b => b.getAttribute('aria-pressed') === 'true') || buttons[0]);
  reveal(fig);
}

const num = (v, d = 0) => Number(v).toLocaleString('en', { minimumFractionDigits: d, maximumFractionDigits: d });
const setOut = (input, text) => { input.closest('label').querySelector('output').value = text; };

function gearbox(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const real = fig.querySelector('[data-ix-real]');
  const q = sel => fig.querySelector(sel);
  const render = () => {
    const ratio = Number(slider.value);
    const eff = real.getAttribute('aria-pressed') === 'true' ? 0.95 : 1;
    const g = gearTrain(1500, 100, ratio, eff);
    setOut(slider, `${ratio} : 1`);
    q('[data-ix-ratio]').textContent = `${ratio} : 1`;
    q('[data-ix-rpm]').textContent = `${num(g.rpm, g.rpm % 1 ? 1 : 0)} rpm`;
    q('[data-ix-torque]').textContent = `${num(g.torque)} Nm`;
    q('[data-ix-power]').textContent = `${num(g.powerIn / 1000, 1)} → ${num(g.powerOut / 1000, 1)} kW`;
    q('[data-ix-loss]').textContent = eff < 1 ? `${num(g.loss / 1000, 1)} kW becomes heat` : 'Ideal: no losses';
    q('[data-ix-gear="out"]').style.animationDuration = `${0.8 * ratio}s`;
  };
  slider.addEventListener('input', render);
  real.addEventListener('click', () => { real.setAttribute('aria-pressed', String(real.getAttribute('aria-pressed') !== 'true')); render(); });
  render();
  reveal(fig);
}

function curvePoints(fn, x0, x1, samples, toX, toY) {
  return Array.from({ length: samples + 1 }, (_, i) => {
    const x = x0 + (x1 - x0) * i / samples;
    return `${toX(x).toFixed(1)},${toY(fn(x)).toFixed(1)}`;
  }).join(' ');
}

function thermalFig(fig) {
  const heat = fig.querySelector('[data-ix-heat]');
  const cool = fig.querySelector('[data-ix-cool]');
  const curve = fig.querySelector('[data-ix-curve]');
  const toX = s => 60 + s / 10800 * 520;
  const toY = t => 220 - (Math.min(Math.max(t, 20), 90) - 20) * 200 / 70;
  const render = () => {
    const h = Number(heat.value);
    const c = Number(cool.value);
    setOut(heat, `${num(h)} W`);
    setOut(cool, `${c} W/°C`);
    curve.setAttribute('points', curvePoints(s => thermalResponse(h, c, s).temperature, 0, 10800, 36, toX, toY));
    const r = thermalResponse(h, c, 10800);
    fig.querySelector('[data-ix-t3]').textContent = `${r.temperature.toFixed(1)} °C`;
    fig.querySelector('[data-ix-eq]').textContent = `${r.equilibrium.toFixed(1)} °C`;
    fig.querySelector('[data-ix-tau]').textContent = `${Math.round(r.tau / 60)} min`;
  };
  [heat, cool].forEach(s => s.addEventListener('input', render));
  fig.querySelectorAll('[data-ix-preset]').forEach(b => b.addEventListener('click', () => {
    [heat.value, cool.value] = b.dataset.ixPreset.split(',');
    render();
  }));
  render();
  reveal(fig);
}

function resonanceFig(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const toX = f => 60 + f / 60 * 520;
  const toY = a => 220 - Math.min(a, 6) * 200 / 6;
  fig.querySelector('[data-ix-curve]').setAttribute('points', curvePoints(f => resonance(f), 0, 60, 120, toX, toY));
  const render = () => {
    const f = Number(slider.value);
    const a = resonance(f);
    const x = toX(f).toFixed(1);
    const y = toY(a).toFixed(1);
    setOut(slider, `${f} Hz`);
    fig.querySelector('[data-ix-mark]').setAttribute('d', `M${x} ${y}V220`);
    const dot = fig.querySelector('[data-ix-dot]');
    dot.setAttribute('cx', x); dot.setAttribute('cy', y);
    fig.querySelector('[data-ix-f]').textContent = `${f} Hz`;
    fig.querySelector('[data-ix-rpm]').textContent = `A shaft turning at ${num(f * 60)} rpm`;
    fig.querySelector('[data-ix-amp]').textContent = `${a.toFixed(1)}×`;
  };
  slider.addEventListener('input', render);
  render();
  reveal(fig);
}

function beltload(fig) {
  const speed = fig.querySelector('[data-ix-speed]');
  const feed = fig.querySelector('[data-ix-feed]');
  const status = fig.querySelector('[data-ix-status]');
  const q = sel => fig.querySelector(sel);
  const render = () => {
    const v = Number(speed.value);
    const f = Number(feed.value);
    const b = beltInventory(60, v, f);
    setOut(speed, `${v.toFixed(1)} m/s`);
    setOut(feed, `${f} t/h`);
    q('[data-ix-travel]').textContent = `${b.travel.toFixed(1)} s`;
    q('[data-ix-flow]').textContent = `${b.flow.toFixed(1)} kg/s`;
    q('[data-ix-perm]').textContent = `${b.perMetre.toFixed(1)} kg/m`;
    q('[data-ix-tonnes]').textContent = `${b.tonnes.toFixed(2)} t`;
    q('[data-ix-gauge]').style.setProperty('--w', `${Math.min(b.perMetre / 250, 1) * 100}%`);
    const ratio = b.perMetre / beltInventory(60, 2, 300).perMetre;
    const heavier = ratio > 1.05;
    status.style.setProperty('--ix-c', heavier ? 'var(--ix-amber)' : 'var(--ix-teal)');
    status.innerHTML = heavier
      ? `<b>${ratio.toFixed(1)}× the nominal load per meter.</b> The arithmetic is consistent; whether the belt can carry it depends on width, density and allowable loading.`
      : '<b>At or below nominal loading.</b> The arithmetic is consistent; whether the belt can carry this load is a separate question.';
  };
  [speed, feed].forEach(s => s.addEventListener('input', render));
  render();
  reveal(fig);
}

function drivemargin(fig) {
  const demand = fig.querySelector('[data-ix-demand]');
  const d2 = fig.querySelector('[data-ix-d2]');
  const status = fig.querySelector('[data-ix-status]');
  const render = () => {
    const total = Number(demand.value);
    const two = Math.min(Number(d2.value), total);
    const s = driveShare(total, two);
    setOut(demand, `${total} kW`);
    setOut(d2, `${two} kW`);
    [s.each, two, s.each].forEach((p, i) => {
      const bar = fig.querySelector(`[data-ix-bar="${i}"]`);
      bar.style.setProperty('--h', `${Math.min(p / 40, 1) * 100}%`);
      if (i !== 1) bar.style.setProperty('--ix-c', p > 30 ? 'var(--ix-red)' : p > 27 ? 'var(--ix-amber)' : 'var(--ix-teal)');
      fig.querySelector(`[data-ix-val="${i}"]`).textContent = `${num(p, p % 1 ? 1 : 0)} kW`;
    });
    const each = num(s.each, s.each % 1 ? 1 : 0);
    const margin = num(Math.abs(s.margin), s.margin % 1 ? 1 : 0);
    let tone = 'var(--ix-teal)';
    let text = `<b>Comfortable nameplate margin.</b> Drives 1 and 3 each carry ${each} kW, leaving ${margin} kW below their rating.`;
    if (!s.within) { tone = 'var(--ix-red)'; text = `<b>Beyond nameplate.</b> Drives 1 and 3 would each need ${each} kW, ${margin} kW above their rating.`; }
    else if (s.margin === 0) { tone = 'var(--ix-amber)'; text = `<b>No nominal margin left.</b> Drives 1 and 3 each carry exactly ${each} kW, their full rating.`; }
    else if (s.margin < 3) { tone = 'var(--ix-amber)'; text = `<b>Within nameplate, barely.</b> Drives 1 and 3 each carry ${each} kW, leaving ${margin} kW of nominal margin.`; }
    status.style.setProperty('--ix-c', tone);
    status.innerHTML = `${text} That is not a statement that operation is permitted.`;
  };
  [demand, d2].forEach(s => s.addEventListener('input', render));
  fig.querySelectorAll('[data-ix-preset]').forEach(b => b.addEventListener('click', () => {
    [demand.value, d2.value] = b.dataset.ixPreset.split(',');
    render();
  }));
  render();
  reveal(fig);
}

// ----- Chapter 4 explorers -----

function loop(fig) {
  const temp = fig.querySelector('[data-ix-temp-in]');
  const supply = fig.querySelector('[data-ix-supply-in]');
  const diag = fig.querySelector('[data-ix-diag]');
  const status = fig.querySelector('[data-ix-status]');
  const q = sel => fig.querySelector(sel);
  const render = () => {
    const t = Number(temp.value);
    const v = Number(supply.value);
    const fault = diag.getAttribute('aria-pressed') === 'true';
    const wanted = fault ? 22 : loopCurrent(t);
    const b = loopBudget(v, wanted);
    const got = loopReading(v, wanted);
    const shown = Math.round(got.reading);
    setOut(temp, `${t} °C`);
    setOut(supply, `${v.toFixed(1)} V`);
    temp.disabled = fault;
    q('[data-ix-temp]').textContent = fault ? 'Sensor fault' : `${t} °C`;
    q('[data-ix-ma]').textContent = `${got.mA.toFixed(1)} mA`;
    q('[data-ix-reads]').textContent = `${shown} °C`;
    q('[data-ix-margin]').textContent = got.limited ? `${Math.abs(b.margin).toFixed(1)} V short` : `${b.margin.toFixed(1)} V`;
    const tone = got.limited ? 'var(--ix-red)' : got.clipped ? 'var(--ix-amber)' : 'var(--ix-teal)';
    ['reads', 'margin'].forEach(k => q(`[data-ix-${k}]`).closest('.ix-readout').style.setProperty('--ix-c', tone));
    q('[data-ix-drop]').style.setProperty('--w', `${(b.required - LOOP.deviceV) / 26 * 100}%`);
    q('[data-ix-supply]').style.setProperty('--at', `${v / 26 * 100}%`);
    status.style.setProperty('--ix-c', tone);
    if (fault) {
      status.innerHTML = got.limited
        ? `<b>The fault is hidden.</b> The transmitter asks for 22 mA, but this supply can only push ${got.mA.toFixed(1)} mA. The dashboard shows a believable ${shown} °C.`
        : `<b>The fault is hidden another way.</b> The loop delivers 22 mA, but the receiver input stops at its upper limit. The dashboard shows ${shown} °C instead of a fault.`;
    } else {
      status.innerHTML = got.limited
        ? `<b>The reading is too low.</b> The bearing is at ${t} °C, but the supply can only push ${got.mA.toFixed(1)} mA of the ${wanted.toFixed(1)} mA needed. The dashboard stops at ${shown} °C.`
        : `<b>Enough voltage.</b> The loop delivers the full ${wanted.toFixed(1)} mA, so the dashboard matches the bearing.`;
    }
  };
  [temp, supply].forEach(el => el.addEventListener('input', render));
  diag.addEventListener('click', () => { diag.setAttribute('aria-pressed', String(diag.getAttribute('aria-pressed') !== 'true')); render(); });
  render();
  reveal(fig);
}

// Points for the sampling explorer; shared with the static figure in the page.
export const ALIAS_VIEW = { x0: 40, x1: 580, mid: 100, amp: 70, windowS: 0.01 };
export function aliasPlot(f, fs, { x0, x1, mid, amp, windowS } = ALIAS_VIEW) {
  const toX = t => x0 + t / windowS * (x1 - x0);
  const wave = (freq, n) => Array.from({ length: n + 1 }, (_, i) => {
    const t = windowS * i / n;
    return `${toX(t).toFixed(1)},${(mid - amp * Math.cos(2 * Math.PI * freq * t)).toFixed(1)}`;
  }).join(' ');
  const fa = aliasFrequency(f, fs);
  const samples = Array.from({ length: Math.floor(windowS * fs + 1e-9) + 1 }, (_, i) => {
    const t = i / fs;
    return [toX(t).toFixed(1), (mid - amp * Math.cos(2 * Math.PI * f * t)).toFixed(1)];
  });
  return { fa, truth: wave(f, Math.min(1400, Math.max(300, Math.round(f * windowS * 24)))), alias: wave(fa, 300), samples };
}

function alias(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const rates = [...fig.querySelectorAll('[data-ix-fs]')];
  const status = fig.querySelector('[data-ix-status]');
  const dots = fig.querySelector('[data-ix-dots]');
  const q = sel => fig.querySelector(sel);
  let fs = Number(rates.find(b => b.getAttribute('aria-pressed') === 'true').dataset.ixFs);
  const render = () => {
    const f = Number(slider.value);
    const p = aliasPlot(f, fs);
    setOut(slider, `${num(f)} Hz`);
    q('[data-ix-true]').setAttribute('points', p.truth);
    q('[data-ix-alias]').setAttribute('points', p.alias);
    dots.innerHTML = p.samples.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${fs > 2000 ? 3 : 5}"/>`).join('');
    q('[data-ix-f]').textContent = `${num(f)} Hz`;
    q('[data-ix-rate]').textContent = `${num(fs)} /s`;
    q('[data-ix-fa]').textContent = `${num(p.fa)} Hz`;
    const faithful = f < fs / 2;
    status.style.setProperty('--ix-c', faithful ? 'var(--ix-teal)' : 'var(--ix-amber)');
    status.innerHTML = faithful
      ? `<b>Faithful.</b> Below half the sample rate (${num(fs / 2)} Hz), the samples identify the signal.`
      : p.fa === 0
        ? `<b>Aliased.</b> Every sample lands on the same point of the wave: the ${num(f)} Hz signal looks like a constant.`
        : `<b>Aliased.</b> The ${num(f)} Hz signal gives exactly the same samples as a ${num(p.fa)} Hz signal. Nothing done later can tell them apart.`;
  };
  slider.addEventListener('input', render);
  rates.forEach(b => b.addEventListener('click', () => {
    rates.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    fs = Number(b.dataset.ixFs);
    render();
  }));
  render();
  reveal(fig);
}

function encoder(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const status = fig.querySelector('[data-ix-status]');
  const q = sel => fig.querySelector(sel);
  const render = () => {
    const rpm = Number(slider.value);
    const e = encoderSpeed(rpm);
    setOut(slider, `${num(rpm)} rpm`);
    q('[data-ix-rpm]').textContent = `${num(rpm)} rpm`;
    q('[data-ix-counts]').textContent = num(e.expected, e.expected % 1 ? 1 : 0);
    q('[data-ix-gate]').textContent = e.readings.map(r => num(r)).join(' or ') + ' rpm';
    q('[data-ix-interval]').textContent = `${num(e.intervalMs, e.intervalMs < 10 ? 2 : 1)} ms`;
    const fine = e.expected >= 10;
    status.style.setProperty('--ix-c', fine ? 'var(--ix-teal)' : 'var(--ix-amber)');
    status.innerHTML = fine
      ? `<b>Counting works.</b> One count is ${num(e.rpmPerCount)} rpm, small next to ${num(rpm)} rpm.`
      : `<b>Too few counts.</b> Each 10 ms gate sees ${num(e.expected, 1)} counts on average, so readings jump between ${e.readings.map(r => num(r)).join(' and ')} rpm. Timing the ${num(e.intervalMs, 1)} ms between edges gives a usable estimate.`;
  };
  slider.addEventListener('input', render);
  fig.querySelectorAll('[data-ix-preset]').forEach(b => b.addEventListener('click', () => { slider.value = b.dataset.ixPreset; render(); }));
  render();
  reveal(fig);
}

function transportFig(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const status = fig.querySelector('[data-ix-status]');
  const q = sel => fig.querySelector(sel);
  const pxPerM = 300 / 60;
  const render = () => {
    const t = Number(slider.value);
    const s = transport(t);
    const x = 20 + s.front * pxPerM;
    setOut(slider, `${t} s`);
    q('[data-ix-new]').setAttribute('width', (s.front * pxPerM).toFixed(1));
    q('[data-ix-old]').setAttribute('x', x.toFixed(1));
    q('[data-ix-old]').setAttribute('width', (320 - x).toFixed(1));
    q('[data-ix-front]').setAttribute('d', `M${x.toFixed(1)} 8V72`);
    q('[data-ix-t]').textContent = `${t} s`;
    q('[data-ix-dis]').textContent = `${s.discharge} t/h`;
    q('[data-ix-tonnes]').textContent = `${s.tonnes.toFixed(2)} t`;
    const arrived = s.discharge === s.inlet;
    status.style.setProperty('--ix-c', arrived ? 'var(--ix-teal)' : 'var(--ix-amber)');
    status.innerHTML = t === 0
      ? '<b>Command just accepted.</b> The inlet has changed; nothing downstream has yet.'
      : arrived
        ? `<b>The change has reached the discharge.</b> A downstream check is meaningful from 30 s onward (plus any scale averaging).`
        : `<b>The discharge still sees the old loading.</b> The new material is ${num(s.front)} m along. A discharge check now would wrongly report that the action failed.`;
  };
  slider.addEventListener('input', render);
  render();
  reveal(fig);
}

function stall(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const status = fig.querySelector('[data-ix-status]');
  const q = sel => fig.querySelector(sel);
  const render = () => {
    const sec = Number(slider.value);
    const s = storageStall(sec);
    setOut(slider, `${sec.toFixed(1)} s`);
    q('[data-ix-backlog]').textContent = `${num(s.backlog / 1000, 1)} kB`;
    q('[data-ix-recovery]').textContent = `${num(s.recovery, 1)} s`;
    q('[data-ix-lost]').textContent = `${num(s.lost / 1000, 1)} kB`;
    q('[data-ix-lost]').closest('.ix-readout').style.setProperty('--ix-c', s.lost ? 'var(--ix-red)' : 'var(--ix-teal)');
    const fill = Math.min(s.backlog / ACQ.queue, 1);
    const gauge = q('[data-ix-gauge]');
    gauge.style.setProperty('--w', `${fill * 100}%`);
    gauge.style.setProperty('--ix-c', s.lost ? 'var(--ix-red)' : fill > 0.75 ? 'var(--ix-amber)' : 'var(--ix-teal)');
    status.style.setProperty('--ix-c', s.lost ? 'var(--ix-red)' : 'var(--ix-teal)');
    status.innerHTML = s.lost
      ? `<b>Samples lost.</b> The queue overflows and ${num(s.lost / 1000, 1)} kB of vibration data are gone. The window must be marked incomplete, not analyzed.`
      : sec === 0
        ? '<b>No stall.</b> Writes keep up with acquisition.'
        : `<b>Nothing lost, yet.</b> The queue holds the backlog and needs ${num(s.recovery, 1)} s to drain. Another stall in that time could still overflow it.`;
  };
  slider.addEventListener('input', render);
  render();
  reveal(fig);
}

function valve(fig) {
  const slider = fig.querySelector('[data-ix-slider]');
  const faults = [...fig.querySelectorAll('[data-ix-fault]')];
  const status = fig.querySelector('[data-ix-status]');
  const q = sel => fig.querySelector(sel);
  let fault = 'healthy';
  let pos = { stem: Number(slider.value), plug: Number(slider.value) };
  const render = () => {
    const cmd = Number(slider.value);
    pos = valveMove(pos, cmd, fault);
    const flow = valveFlow(pos.plug);
    setOut(slider, `${cmd}%`);
    q('[data-ix-cmd]').textContent = `${cmd}%`;
    q('[data-ix-stem]').textContent = `${pos.stem}%`;
    q('[data-ix-flow]').textContent = `${flow}%`;
    q('[data-ix-stem-g]').setAttribute('transform', `translate(0 ${(-pos.stem * 0.24).toFixed(1)})`);
    q('[data-ix-plug-g]').setAttribute('transform', `translate(0 ${(-pos.plug * 0.24).toFixed(1)})`);
    const stream = q('[data-ix-stream]');
    stream.style.strokeWidth = `${(flow ? 2 + flow * 0.08 : 0).toFixed(1)}px`;
    stream.style.opacity = flow ? 1 : 0;
    const stemOff = Math.abs(pos.stem - cmd);
    const plugOff = Math.abs(pos.plug - pos.stem);
    q('[data-ix-stem]').closest('.ix-readout').style.setProperty('--ix-c', stemOff ? 'var(--ix-amber)' : 'var(--ix-teal)');
    q('[data-ix-flow]').closest('.ix-readout').style.setProperty('--ix-c', plugOff ? 'var(--ix-red)' : 'var(--ix-teal)');
    status.style.setProperty('--ix-c', plugOff ? 'var(--ix-red)' : stemOff ? 'var(--ix-amber)' : 'var(--ix-teal)');
    if (fault === 'loose') {
      status.innerHTML = plugOff
        ? `<b>Position feedback says all is well.</b> The stem followed the command to ${pos.stem}%, but the plug stayed behind at ${pos.plug}%. Only the flow reveals it.`
        : '<b>The plug has come loose from the stem.</b> Nothing looks wrong yet. Move the command and watch the flow.';
    } else if (fault === 'sticking') {
      status.innerHTML = stemOff
        ? `<b>The stem does not match.</b> It was told ${cmd}% and sits at ${pos.stem}%. Small changes do nothing; a larger one makes it jump too far.`
        : '<b>The stem now sticks.</b> Move the command in small steps and watch it wait, then jump.';
    } else {
      status.innerHTML = `<b>The valve follows the command.</b> Even so, ${cmd}% open gives ${flow}% flow here: position and flow are different quantities.`;
    }
  };
  slider.addEventListener('input', render);
  faults.forEach(b => b.addEventListener('click', () => {
    fault = b.dataset.ixFault;
    faults.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    render();
  }));
  render();
  reveal(fig);
}

// Wide drawings shrink until their labels are unreadable on a phone.
// Keep them near full size there and let the reader swipe sideways instead.
function pannable(svg) {
  const width = svg.viewBox.baseVal.width;
  if (!width) return;
  const pan = document.createElement('div');
  pan.className = 'ix-pan';
  const hint = document.createElement('p');
  hint.className = 'ix-pan-hint';
  hint.textContent = 'Swipe sideways to see the whole drawing';
  hint.hidden = true;
  const frame = document.createElement('div'); // one box, so it stays a single grid item
  frame.style.minWidth = '0';
  svg.replaceWith(frame);
  pan.append(svg);
  frame.append(pan, hint);
  svg.style.minWidth = `${Math.round(width * 0.8)}px`;
  const sync = () => {
    const wide = svg.getBoundingClientRect().width > pan.clientWidth + 1;
    pan.classList.toggle('ix-wide', wide); // only then clip: labels may sit slightly outside the frame
    hint.hidden = !wide;
    if (wide) { pan.tabIndex = 0; pan.setAttribute('role', 'group'); pan.setAttribute('aria-label', 'Drawing, scrolls sideways'); }
    else { pan.removeAttribute('tabindex'); pan.removeAttribute('role'); pan.removeAttribute('aria-label'); }
  };
  if ('ResizeObserver' in globalThis) new ResizeObserver(sync).observe(pan);
  sync();
}

const SETUP = { loadshare, freshness, bottleneck: bottleneckFig, warning, buffer, gearbox, thermal: thermalFig, resonance: resonanceFig, beltload, drivemargin, loop, alias, encoder, transport: transportFig, stall, valve };

if (typeof document !== 'undefined') {
  document.querySelectorAll('.ix-fig:not([data-ix]) .ix-svg').forEach(pannable);
  document.querySelectorAll('[data-ix-anim]').forEach(animated);
  document.querySelectorAll('[data-ix]').forEach(fig => SETUP[fig.dataset.ix]?.(fig));
}
