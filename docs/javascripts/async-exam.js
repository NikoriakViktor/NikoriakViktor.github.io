import { mountExercise } from './exam-editor.js';

// Measure overlapping calls at suspension points, never a machine-specific duration.
export function program(source, check) {
  return `
import asyncio, contextlib, inspect, json
from collections import Counter
scope = {}
rows = []
result = {"rows": rows}
cases = [
    ("trial", "ABC", None),
    ("empty", "", 2),
    ("one", "A", 4),
    ("order", "ADB", 3),
    ("serial", "DAB", 1),
    ("two", "ADEBF", 2),
    ("three", "DEAFB", 3),
    ("duplicate", "DDBD", 2),
    ("timeout", "CDA", 1),
    ("many", "ACCBC", 2),
    ("reuse", "ABDE", None),
    ("error", "X", 1)
]

async def scenario(label, names, limit):
    names = list(names)
    original = names.copy()
    active = peak = 0
    started, finished, idle = [], [], []
    menus = {"A":["soup"], "B":[], "C":None, "D":["tea","pie"], "E":["rice"], "F":["coffee"]}
    bound = 2 if limit is None else limit
    async def fetch(name):
        nonlocal active, peak
        active += 1
        peak = max(active, peak)
        if started and active == 1:
            idle.append(name)
        started.append(name)
        try:
            for _ in range({"A":10, "B":1, "C":1}.get(name, 3)):
                await asyncio.sleep(0)
            finished.append(name)
            if name == "C":
                raise TimeoutError
            if name == "X":
                raise RuntimeError("kitchen")
            return menus[name].copy()
        finally:
            active -= 1

    try:
        args = () if limit is None else (limit,)
        answer = await check_all(names, fetch, *args)
    except RuntimeError as err:
        if label == "error" and str(err) == "kitchen" and started == ["X"]:
            return ""
        raise
    if label == "trial":
        result["preview"] = [repr(answer)[:160], peak, finished.copy()]
    if names != original:
        return "mutation"
    if Counter(started) != Counter(original) or Counter(finished) != Counter(original) or active:
        return "calls"
    if peak > bound:
        return "over"
    if peak < min(bound, len(original)):
        return "under"
    if label == "trial" and idle:
        return "batch"
    if label == "error":
        return "swallowed"
    if not isinstance(answer,list) or answer != [menus[n] for n in original]:
        return "menus"
    return ""

try:
    with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
        exec(compile(${JSON.stringify(source)}, "dispatch", "exec"), scope)
        check_all = scope.get("check_all")
        if not inspect.iscoroutinefunction(check_all):
            result["issue"] = "async"
        else:
            for label, names, limit in cases${check ? '' : '[:1]'}:
                try:
                    issue = await scenario(label, names, limit)
                except Exception as err:
                    issue = type(err).__name__
                rows.append([label, issue])
except SyntaxError as err:
    result.update(issue="syntax", line=err.lineno)
except Exception as err:
    result["issue"] = type(err).__name__
json.dumps(result, ensure_ascii=False)
`;
}

export function mountExam(root, execute, reset, el) {
  const t = (uk,en) => root.lang === 'uk' ? uk : en;
  const labels = {
    trial:t('Три кухні','Three kitchens'), empty:t('Порожній список','Empty list'),
    one:t('Один запит','One request'), order:t('Відповіді не за чергою','Out-of-order replies'),
    serial:t('Одна лінія','One line'), two:t('Дві лінії','Two lines'), three:t('Три лінії','Three lines'),
    duplicate:t('Повтор назви','Repeated name'), timeout:t('Після тайм-ауту','After a timeout'),
    many:t('Кілька тайм-аутів','Several timeouts'), reuse:t('Повторний виклик','Another call'),
    error:t('Інша помилка','Unrelated error')
  };
  const hints = {
    async:t('Якими двома словами починається оголошення корутини check_all?', 'Which two words begin the definition of the check_all coroutine?'),
    syntax:t('Перевір відступи й синтаксис біля рядка ', 'Check indentation and syntax near line '),
    calls:t('Чи дочекалася програма кожного запиту рівно один раз, навіть для однакових назв?', 'Did you await exactly one request per entry, even for repeated names?'),
    mutation:t('Як зберегти початковий список назв?', 'How can you preserve the original list of names?'),
    under:t('Поки A чекає, чи почала B роботу? Де ти вперше ставиш await?', 'While A waits, has B started? Where is your first await?'),
    over:t('Усі кухні беруть жетони з одного місця? Що саме обмежує семафор?', 'Are all kitchens sharing the same tokens? What exactly does the semaphore limit?'),
    batch:t('B вже звільнила лінію. Чому C досі чекає на A?', 'B freed a line. Why is C still waiting for A?'),
    menus:t('Чи залишилося меню на позиції своєї кухні? Що означають [] і None?', 'Is each menu in its original slot? What do [] and None mean?'),
    swallowed:t('Чи кожна помилка означає, що вичерпано час?', 'Does every error mean a timeout?'),
    TimeoutError:t('Де перехопити TimeoutError для однієї кухні, щоб не втратити решту відповідей?', 'Where can you catch TimeoutError for one kitchen without losing the other replies?'),
    TypeError:t('Що очікує await і які аргументи приймає fetch?', 'What can you await and which arguments does fetch accept?')
  };
  function report(raw, grading) {
    const {rows, preview, issue, line} = JSON.parse(raw);
    if (issue) return (hints[issue] || issue) + (line || '');
    const lines = [];
    if (preview) {
      lines.push(t('Відповіли · ', 'Finished · ') + preview[2].join(' → '),
        t('Одночасно · ', 'Peak active · ') + preview[1],
        t('Результат · ', 'Result · ') + preview[0]);
    }
    const errors = rows.filter(([,error]) => error);
    if (grading) lines.push((rows.length - errors.length) + ' / ' + rows.length);
    for (const [key,error] of errors) lines.push('× ' + labels[key] + (hints[error] ? '' : ' · ' + error));
    if (errors.length) lines.push(hints[errors[0][1]] || errors[0][1]);
    else if (grading && rows.length === Object.keys(labels).length) {
      root.querySelector('.sx-found').hidden = false;
      lines.push(t('✓ Запити перевірено. Далі — три дзвінки з фонду.', '✓ Requests checked. Next, three calls from the charity.'));
    }
    return lines.join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, program, report, key:'nikoriak.exam.v1/async',
    sample:'await check_all(["A", "B", "C"], fetch)',
    starter:`import asyncio

async def check_all(names, fetch, limit=2):
    pass
`,
    label:t('Код асинхронної диспетчерської','Async dispatch code'),
    choices:[6,9,1],
    prompt:t('Зістав час старту кожної кухні.', 'Compare the start times.'),
    correct: f => f.start.valueAsNumber === 2 && f.finish.valueAsNumber === 6 && f.states.value === '[], None',
    retry:t('Яка лінія звільниться першою? Хто підтвердив відсутність потреб, а хто не відповів?', 'Which line clears first? Who confirmed no needs and who never answered?'),
    success:t('✓ Іспит складено. C починає о 09:02, A завершує останньою о 09:06.', '✓ Exam passed. C starts at 09:02 and A finishes last at 09:06.')
  });
}
