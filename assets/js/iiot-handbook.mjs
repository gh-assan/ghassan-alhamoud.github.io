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

const SETUP = { loadshare, freshness, bottleneck: bottleneckFig, warning, buffer };

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-ix-anim]').forEach(animated);
  document.querySelectorAll('[data-ix]').forEach(fig => SETUP[fig.dataset.ix]?.(fig));
}
