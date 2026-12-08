const number = new Intl.NumberFormat('en');
const usable = 'Usable subject to other quality checks.';
const stale = 'Stale for this decision. The last known value is still visible.';

export function loadMetrics(powers) {
  const total = powers.reduce((sum, power) => sum + power, 0);
  if (total === 0) return { total, spread: null, shares: [] };
  return {
    total,
    spread: (Math.max(...powers) - Math.min(...powers)) / (total / powers.length) * 100,
    shares: powers.map(power => power / total * 100),
  };
}

export function dataVolume(sensors, rate, bits, hours) {
  const samples = sensors * 3 * rate;
  const bitsPerSecond = samples * bits;
  const gigabytesPerDay = bitsPerSecond / 8 * hours * 3600 / 1e9;
  return { samples, megabitsPerSecond: bitsPerSecond / 1e6, gigabytesPerDay };
}

export function freshness(age, limit) {
  return Number.isFinite(age) && age >= 0 && age <= limit;
}

export function diagnose(powers, mode, age, missing) {
  if (mode !== 'steady_production') return ['NOT_APPLICABLE', 'Operating conditions are not comparable.'];
  if (missing) return ['INSUFFICIENT_EVIDENCE', 'Power observation unavailable.'];
  if (!freshness(age, 5)) return ['INSUFFICIENT_EVIDENCE', 'Observation timestamp unsuitable.'];
  if (powers.some(power => !Number.isFinite(power) || power < 0)) {
    return ['NOT_APPLICABLE', 'Power outside laboratory assumptions.'];
  }
  const metrics = loadMetrics(powers);
  if (metrics.total < 30) return ['NOT_APPLICABLE', 'Total output below evaluation range.'];
  return metrics.spread > 50
    ? ['ABNORMAL', 'Load spread exceeds the configured laboratory threshold.', metrics]
    : ['NO_IMBALANCE_DETECTED', 'Load spread is within the configured laboratory threshold.', metrics];
}

function updateReadouts(form) {
  for (const field of form.querySelectorAll('.iiot-field')) {
    const input = field.querySelector('input');
    const unit = field.dataset.unit;
    field.querySelector('output').value = [input.value, unit].filter(Boolean).join(' ');
  }
}

function describeLoad(metrics) {
  const spread = metrics.spread === null ? 'undefined at zero output' : `${metrics.spread.toFixed(1)}%`;
  return `Total output: ${metrics.total} kW · Load-spread indicator: ${spread}.`;
}

function calculator(lab, form, result) {
  const inputs = form.elements;
  const get = name => Number(inputs[name].value);
  const powers = () => [1, 2, 3].map(drive => get(`drive${drive}`));
  const refresh = {
    loads() {
      const metrics = loadMetrics(powers());
      const shares = metrics.shares.map(share => `${share.toFixed(1)}%`).join(', ');
      return `${describeLoad(metrics)} Drive shares: ${shares || 'undefined at zero output'}.`;
    },
    scenarios() {
      const values = inputs.scenario.value.split(',').map(Number);
      return `${describeLoad(loadMetrics(values))} Drive outputs: ${values.join(', ')} kW.`;
    },
    volume() {
      const volume = dataVolume(get('sensors'), get('rate'), get('bits'), get('hours'));
      return `${volume.megabitsPerSecond.toFixed(2)} Mbps · ${volume.gigabytesPerDay.toFixed(2)} GB/day · ${(volume.gigabytesPerDay * 30).toFixed(1)} GB in 30 days · ${number.format(volume.samples)} scalar samples/s.`;
    },
    freshness() {
      const status = freshness(get('age'), get('limit')) ? `Fresh. ${usable}` : stale;
      return `${get('temperature')} °C · ${get('age')} s old · ${status}`;
    },
    diagnostic() {
      const [status, reason, metrics] = diagnose(powers(), inputs.mode.value, get('age'), inputs.missing.checked);
      return [status, reason, metrics && describeLoad(metrics), 'Root cause: unconfirmed.'].filter(Boolean).join(' · ');
    },
  }[lab];
  const render = () => {
    updateReadouts(form);
    const value = refresh();
    if (result.textContent !== value) result.textContent = value;
  };
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  // The native reset restores defaults after the reset event is dispatched.
  form.addEventListener('reset', () => setTimeout(render, 0));
  form.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-receive')) inputs.age.value = 0;
    else if (button.dataset.preset) {
      button.dataset.preset.split(',').forEach((value, i) => { inputs[`drive${i + 1}`].value = value; });
    } else return;
    render();
  });
  render();
}

function worksheet(form, result) {
  const fallback = form.querySelector('[data-copy-fallback]');
  form.querySelector('[data-copy]').addEventListener('click', async () => {
    const responses = [...form.querySelectorAll('.iiot-prompt')].map(question => {
      const prompt = question.firstChild.textContent.trim();
      return `${prompt}\n${question.querySelector('textarea').value.trim() || '(unanswered)'}`;
    });
    const text = `Industrial system assessment\nSystem: ${form.elements.system.value}\n\n${responses.join('\n\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      fallback.hidden = true;
      result.textContent = 'Assessment copied.';
    } catch {
      fallback.value = text;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      result.textContent = 'Assessment selected. Use your browser’s copy command.';
    }
  });
}

function assessment(form, result) {
  const questions = [...form.querySelectorAll('[data-answer]')];
  const answered = () => questions.filter(q => q.querySelector(':checked')).length;
  const progress = () => {
    for (const q of questions) q.querySelector('[data-feedback]').hidden = true;
    result.textContent = `${answered()} of ${questions.length} answered.`;
  };
  form.addEventListener('change', progress);
  form.addEventListener('reset', () => setTimeout(progress, 0));
  form.querySelector('[data-evaluate]').addEventListener('click', () => {
    let score = 0;
    for (const q of questions) {
      const selected = q.querySelector(':checked')?.value;
      const correct = selected === q.dataset.answer;
      const feedback = q.querySelector('[data-feedback]');
      const answer = q.querySelectorAll('label')[Number(q.dataset.answer)].textContent.trim();
      feedback.textContent = correct ? 'Correct.' : `${selected == null ? 'Unanswered.' : 'Try again.'} Answer: ${answer}`;
      feedback.hidden = false;
      if (correct) score++;
    }
    result.textContent = `${score} of ${questions.length} correct · ${answered()} answered.`;
  });
}

function setup(element) {
  const key = element.dataset.iiotLab;
  if (key === 'chart') {
    element.addEventListener('change', event => {
      const index = event.target.dataset.seriesToggle;
      if (index === undefined) return;
      element.querySelectorAll('[data-series]')[Number(index)].classList.toggle('iiot-series--off', !event.target.checked);
    });
  } else {
    const form = element.querySelector('form');
    const result = element.querySelector('[data-result]');
    form.addEventListener('submit', event => event.preventDefault());
    if (key === 'worksheet') worksheet(form, result);
    else if (key === 'assessment') assessment(form, result);
    else calculator(key, form, result);
  }
  element.querySelector('[data-enhanced]').hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-iiot-lab]').forEach(setup);
}
