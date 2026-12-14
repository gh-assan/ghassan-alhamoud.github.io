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
      ? `<b>${ratio.toFixed(1)}× the nominal load per metre.</b> The arithmetic is consistent; whether the belt can carry it depends on width, density and allowable loading.`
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

const SETUP = { loadshare, freshness, bottleneck: bottleneckFig, warning, buffer, gearbox, thermal: thermalFig, resonance: resonanceFig, beltload, drivemargin };

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-ix-anim]').forEach(animated);
  document.querySelectorAll('[data-ix]').forEach(fig => SETUP[fig.dataset.ix]?.(fig));
}
