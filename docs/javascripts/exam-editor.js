// Shared controls for locally graded story exams.
export function mountExercise(root, execute, reset, el, config) {
  const {t, key, sample, starter, program, report, choices, label, prompt, correct, retry, success} = config;
  const find = cls => root.querySelector('.sx-' + cls);
  const vote = find('vote');
  const area = el('textarea');
  area.rows = 11;
  area.spellcheck = false;
  area.autocapitalize = 'off';
  area.value = starter;
  area.setAttribute('aria-label',label);
  const run = el('button', t('Запустити','Run'));
  const check = el('button', t('Перевірити','Check'), 'lab-run');
  const stop = el('button', t('Зупинити','Stop'));
  const restore = el('button', t('Почати спочатку','Start over'));
  const output = el('pre');
  const tools = el('div','','lab-tools');
  output.setAttribute('role','status');
  stop.hidden = output.hidden = true;
  tools.append(run,check,stop,restore);
  find('editor').append(el('code',sample), area, tools, output);
  find('load').remove();
  vote.hidden = false;
  try {
    if (localStorage.getItem(key) === '1') find('history').textContent = t('✓ Іспит уже складено. Можеш повторити.', '✓ Already passed. Try again for practice.');
  } catch { /* The exam works without storage. */ }
  for (const number of choices) {
    const button = el('button',String(number));
    button.setAttribute('aria-pressed','false');
    button.onclick = () => {
      for (const other of vote.children) other.setAttribute('aria-pressed',String(button === other));
      find('conflict').hidden = false;
      find('response').textContent = t('Твій прогноз — ','Your prediction was ') + number +
        '. ' + prompt;
    };
    vote.append(button);
  }
  function clearAttempt() {
    config.clearPreview?.();
    output.hidden = find('found').hidden = find('final').hidden = true;
    find('ticket').textContent = '';
    find('transfer').reset();
  }
  area.oninput = clearAttempt;
  stop.onclick = () => reset();
  restore.onclick = () => {
    if (!window.confirm(t('Прибрати написаний код? Складений іспит залишиться на карті.', 'Discard your code? A previous pass stays on the map.'))) return;
    reset();
    clearAttempt();
    area.value = starter;
    find('conflict').hidden = true;
    for (const item of root.querySelectorAll('details')) item.open = false;
    for (const b of vote.children) b.setAttribute('aria-pressed','false');
    vote.firstChild.focus();
  };
  function attempt(grading) {
    clearAttempt();
    output.hidden = false;
    area.readOnly = check.disabled = true;
    execute({run,stop,output,complete(raw, chart) {
      area.readOnly = check.disabled = false;
      if (raw === undefined) return;
      try { output.textContent = report(raw,grading,chart); }
      catch { output.textContent = t('Не вдалося прочитати результат. Повтори запуск.', 'Could not read results. Try again.'); }
    }},program(area.value,grading),'');
  }
  run.onclick = () => attempt(false);
  check.onclick = () => attempt(true);
  const form = find('transfer');
  form.oninput = () => {
    find('ticket').textContent = '';
    find('final').hidden = true;
  };
  form.onsubmit = event => {
    event.preventDefault();
    if (find('found').hidden) return;
    const ok = correct(form.elements);
    find('final').hidden = !ok;
    if (!ok) {
      find('ticket').textContent = retry;
      return;
    }
    find('ticket').textContent = success;
    window.dispatchEvent(new CustomEvent('nk:passed',{detail:key.split('/').pop()}));
    try { localStorage.setItem(key,'1'); }
    catch { find('ticket').textContent += t(' Браузер не зберіг результат.', ' Your browser could not save this result.'); }
  };
}
