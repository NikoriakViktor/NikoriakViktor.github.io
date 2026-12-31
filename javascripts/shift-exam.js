// Each case gets the same learner program, a fresh namespace and a new input list.
// This is local formative feedback, not a tamper-proof credential.
export function program(source, check) {
  return `
import ast, contextlib, json, math
source = ${JSON.stringify(source)}
cases = [[120, 80, None, 150, 0], [25, 15, 10], [None, 70, None], [0], [], [None, None], [12.5, 0, None, 20, 0]]
results = []
try:
    tree = ast.parse(source, filename="shift")
    if any(isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)) for n in ast.walk(tree)):
        results.append({"issue":"functions"})
    elif not any(isinstance(n, (ast.For, ast.While)) for n in ast.walk(tree)):
        results.append({"issue":"loop"})
    else:
        script = compile(tree, "shift", "exec")
        for items in cases${check ? "" : "[:1]"}:
            inputs = items.copy()
            scope = {"orders": inputs}
            try:
                with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
                    exec(script, scope)
                if scope.get("orders") is not inputs or inputs != items:
                    results.append({"issue":"orders"})
                    break
                served = [x for x in items if x is not None]
                expected = [sum(served), len(served), sum(served)/len(served) if served else 0]
                values = [scope.get(k) for k in ("total","count","average")]
                valid = [type(v) in (int, float) and math.isfinite(v) for v in values]
                wrong = [k for k,v,ok,ref in zip(("total","count","average"),values,valid,expected)
                         if not ok or not math.isclose(v,ref,abs_tol=1e-9)]
                results.append({"values":[v if ok else "?" for v,ok in zip(values,valid)],"wrong":wrong})
            except Exception as err:
                results.append({"error":type(err).__name__})
except SyntaxError as err:
    results.append({"issue":"syntax","line":err.lineno})
json.dumps(results)
`;
}

export function mountExam(root, execute, reset, el) {
  const t = (uk,en) => root.lang === 'uk' ? uk : en;
  const find = cls => root.querySelector('.sx-' + cls);
  const key = 'nikoriak.exam.v1/shift';
  const sample = 'orders = [120, 80, None, 150, 0]';
  const cases = [
    t('Вечірня зміна','Evening shift'), t('Звичайні чеки','Regular receipts'),
    t('Два скасування','Two cancellations'), t('Тільки купон','Voucher only'),
    t('Порожня зміна','Empty shift'), t('Усе скасовано','All cancelled'),
    t('Копійки й купони','Fractional prices and vouchers')
  ];
  const starter = 'total = 0\ncount = 0\naverage = 0\n\n' +
    t('# Допиши свій цикл нижче\n','# Write your loop below\n');
  const vote = find('vote');
  const area = el('textarea');
  area.rows = 11;
  area.spellcheck = false;
  area.autocapitalize = 'off';
  area.value = starter;
  area.setAttribute('aria-label',t('Код зміни','Shift code'));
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
  for (const number of [5,3,4]) {
    const button = el('button',String(number));
    button.setAttribute('aria-pressed','false');
    button.onclick = () => {
      for (const other of vote.children) other.setAttribute('aria-pressed',String(button === other));
      find('conflict').hidden = false;
      find('response').textContent = t('Твій прогноз — ','Your prediction was ') + number +
        t('. Перевір обидва правила Анни.', '. Test both of Anna’s rules.');
    };
    vote.append(button);
  }
  function clearAttempt() {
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
  const hints = {
    functions:t('Спробуй розв’язати задачу без def і lambda. Що змінюється на кожному кроці циклу?', 'Try without def or lambda. What changes on each loop iteration?'),
    loop:t('Скористайся циклом for або while. Що має відбутися для кожного чека?', 'Use a for or while loop. What should happen for each receipt?'),
    orders:t('Список orders уже є. Як прочитати чеки, не змінюючи список?', 'You already have orders. How can you read it without changing the list?'),
    syntax:t('Перевір відступи й синтаксис біля рядка ', 'Check indentation and syntax near line '),
    total:t('Чи кожна сума потрапляє до виторгу рівно раз?', 'Does each amount reach revenue exactly once?'),
    count:t('Чим відрізняються скасування й виданий чай за купоном?', 'How does a cancellation differ from a tea served with a voucher?'),
    average:t('На що ділиш виторг? Що робиш, коли не видали жодного замовлення?', 'What divides the revenue? What happens when nothing was served?'),
    ZeroDivisionError:t('Чи завжди є на що ділити?', 'Is there always a nonzero divisor?'),
    TypeError:t('Який запис у списку не є числом?', 'Which entry is not a number?'),
    NameError:t('Звір назви змінних із завданням.', 'Check variable names against the task.')
  };
  function report(raw, grading) {
    const rows = JSON.parse(raw);
    const issue = rows.find(row => row.issue);
    if (issue) return hints[issue.issue] + (issue.line || '');
    const first = rows[0];
    const preview = first.error || ['total','count','average'].map((k,i) => k + ' = ' + first.values[i]).join(' · ');
    if (!grading) return preview + (hints[first.error] ? '\n' + hints[first.error] : '');
    const lines = [preview];
    let score = 0, hint;
    rows.forEach((row,i) => {
      const ok = !row.error && !row.wrong.length;
      if (ok) score++;
      else hint ||= hints[row.error || row.wrong[0]] || t('Перевір тіло циклу.', 'Check the loop body.');
      lines.push((ok ? '✓ ' : '× ') + cases[i] + (ok ? '' : ' · ' + (row.error || row.wrong.join(', '))));
    });
    lines.push(score + ' / ' + cases.length);
    if (score === cases.length) {
      find('found').hidden = false;
      lines.push(t('Чеки зійшлися! Залишилося перевірити квитки нижче.', 'Receipts match! Check the cinema tickets below.'));
    } else lines.push(hint);
    return lines.join('\n');
  }
  function attempt(grading) {
    clearAttempt();
    output.hidden = false;
    area.readOnly = check.disabled = true;
    execute({run,stop,output,complete(raw) {
      area.readOnly = check.disabled = false;
      if (raw === undefined) return;
      try { output.textContent = report(raw,grading); }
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
    const ok = form.elements.people.valueAsNumber === 3 && form.elements.mean.valueAsNumber === 50;
    find('final').hidden = !ok;
    if (!ok) {
      find('ticket').textContent = t('Скільки крісел зайнято? Чи займає місце глядач із запрошенням?', 'How many seats are occupied? Does a guest with an invitation take a seat?');
      return;
    }
    find('ticket').textContent = t('✓ Іспит складено. Троє глядачів, у середньому 50 грн.', '✓ Exam passed. Three viewers paid an average of 50 UAH.');
    try { localStorage.setItem(key,'1'); }
    catch { find('ticket').textContent += t(' Браузер не зберіг результат.', ' Your browser could not save this result.'); }
  };
}
