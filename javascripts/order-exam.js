import { mountExercise } from './exam-editor.js';

// Check observable behaviour. Students choose their own internal representation.
export function program(source, check) {
  return `
import contextlib, json
source = ${JSON.stringify(source)}
grading = ${check ? 'True' : 'False'}
scope, rows = {}, []
preview = ""
actions = {"cook":"cooking", "send":"on_the_way", "deliver":"delivered", "cancel":"cancelled"}
routes = {
    "new": ([], {"cook", "cancel"}),
    "cooking": (["cook"], {"send", "cancel"}),
    "on_the_way": (["cook", "send"], {"deliver"}),
    "delivered": (["cook", "send", "deliver"], set()),
    "cancelled": (["cancel"], set())
}

def snapshot(order):
    return order.id, order.bill, order.status, order.history

def expected(number, bill, steps):
    history = ("new",) + tuple(actions[s] for s in steps)
    return number, bill, history[-1], history

def record(label, test, *args):
    try:
        outcome = test(*args)
        rows.append([label, "" if outcome is True else "mismatch"])
    except Exception as error:
        rows.append([label, type(error).__name__])

def pair():
    global preview
    a, b = Order(41, 140), Order(42, 140)
    a.cancel()
    preview = f"41 → {a.status} {a.history!r}\\n42 → {b.status} {b.history!r}"[:320]
    return snapshot(a) == expected(41, 140, ["cancel"]) and snapshot(b) == expected(42, 140, [])

def invalid_bill(amount):
    try:
        Order(50, amount)
    except ValueError:
        return True
    return False

def readonly(field, value):
    obj = Order(72, 159.5)
    try:
        setattr(obj, field, value)
    except AttributeError:
        return snapshot(obj) == expected(72, 159.5, [])
    return False

def transition(steps, method, allowed):
    obj = Order(63, 75.5)
    for step in steps:
        getattr(obj, step)()
    if snapshot(obj) != expected(63, 75.5, steps):
        return False
    action = getattr(obj, method)
    try:
        action()
    except ValueError:
        return not allowed and snapshot(obj) == expected(63, 75.5, steps)
    return allowed and snapshot(obj) == expected(63, 75.5, steps + [method])

def interleaved():
    a, b = Order(81, 170), Order(82, 170)
    a.cook()
    b.cook()
    saved = b.history
    a.cancel()
    b.send()
    b.deliver()
    c = Order(83, 170)
    return (saved == ("new","cooking") and
            snapshot(a) == expected(81, 170, ["cook","cancel"]) and
            snapshot(b) == expected(82, 170, ["cook","send","deliver"]) and
            snapshot(c) == expected(83, 170, []))

result = {"rows":rows}
try:
    with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
        exec(compile(source, "orders", "exec"), scope)
        Order = scope.get("Order")
        if not isinstance(Order, type):
            result["issue"] = "class"
        else:
            record("pair", pair)
            if grading:
                record("initial", lambda: snapshot(Order(58, 90.5)) == expected(58, 90.5, []))
                record("zero", invalid_bill, 0)
                record("negative", invalid_bill, -10)
                for field, value in [("bill", 1), ("status", "delivered"), ("history", ())]:
                    record(field, readonly, field, value)
                for state, (steps, allowed) in routes.items():
                    for method in actions:
                        record(state+" → "+method+"()", transition, steps, method, method in allowed)
                record("mixed", interleaved)
except SyntaxError as err:
    result.update(issue="syntax", line=err.lineno)
except Exception as err:
    result["issue"] = type(err).__name__
result["preview"] = preview
json.dumps(result, ensure_ascii=False)
`;
}

export function mountExam(root, execute, reset, el) {
  const t = (uk,en) => root.lang === 'uk' ? uk : en;
  const names = {
    pair:t('Скасування лише №41','Cancel only 41'),
    initial:t('Новий екземпляр','New instance'),
    zero:t('Нульовий чек','Zero bill'),
    negative:t('Від’ємний чек','Negative bill'),
    mixed:t('Дві одночасні історії й нова картка','Interleaved histories and a fresh order')
  };
  const hints = {
    class:t('Яку назву класу очікує каса?', 'Which class name does the till expect?'),
    syntax:t('Перевір синтаксис і відступи біля рядка ', 'Check syntax and indentation near line '),
    pair:t('Коли створюється список історії? Хто ще бачить зміни в ньому?', 'When is the history list created? Who else sees its changes?'),
    initial:t('Що має побачити кур’єр одразу після створення картки?', 'What should the courier see as soon as a card is created?'),
    mixed:t('Чи змінився старий знімок історії або журнал іншого замовлення?', 'Did an earlier snapshot or the other order’s log change?'),
    AttributeError:t('Чи всі методи й властивості існують? Де зберігається значення, яке читає властивість?', 'Are all methods and properties present? Where is the value a property reads stored?'),
    TypeError:t('Які аргументи отримає метод разом із self?', 'Which arguments will the method receive alongside self?')
  };
  function hint([name, error]) {
    if (hints[error]) return hints[error];
    if (hints[name]) return hints[name];
    if (['zero','negative'].includes(name)) return t('Чи має з’явитися картка з такою сумою?', 'Should an order with this amount exist?');
    if (['bill','status','history'].includes(name)) return t('Чи може хтось переписати властивість в обхід методів?', 'Can someone overwrite this property without using a method?');
    return t('Зістав дію зі станом у таблиці. Що має залишитися незмінним після відмови?', 'Compare the action and state with the table. What must stay unchanged after rejection?');
  }
  function report(raw, grading) {
    const {issue, line, rows, preview} = JSON.parse(raw);
    if (issue) return (hints[issue] || issue) + (line || '');
    const lines = preview ? [preview] : [];
    const failures = rows.filter(([,error]) => error);
    if (grading) lines.push((rows.length - failures.length) + ' / ' + rows.length);
    for (const [name,error] of failures) {
      lines.push('× ' + (names[name] || name) + (error === 'mismatch' ? '' : ' · ' + error));
    }
    if (failures.length) lines.push(hint(failures[0]));
    else if (grading && rows.length === 28) {
      root.querySelector('.sx-found').hidden = false;
      lines.push(t('✓ Замовлення перевірено. Спробуй завдання про бібліотеку.', '✓ Orders checked. Try the library task below.'));
    }
    return lines.join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, program, report, key:'nikoriak.exam.v1/order',
    sample:'a = Order(41, 140)\nb = Order(42, 140)\na.cancel()',
    starter:`class Order:
    def __init__(self, order_id, bill):
        pass

    @property
    def bill(self):
        pass

    @property
    def status(self):
        pass

    @property
    def history(self):
        pass

    def cook(self):
        pass

    def send(self):
        pass

    def deliver(self):
        pass

    def cancel(self):
        pass
`,
    label:t('Клас Order','Order class'),
    choices:['new / new','cancelled / cancelled','new / cancelled'],
    prompt:t('Порівняй стан з останнім записом.', 'Compare the status with the last entry.'),
    correct: fields => fields.first.valueAsNumber === 0 && fields.second.valueAsNumber === 2 && fields.desk.valueAsNumber === 2,
    retry:t('Скільки разів викликали Copy()? На який примірник вказує desk?', 'How many times was Copy() called? Which copy does desk refer to?'),
    success:t('✓ Іспит складено. Другий примірник має два записи. Через desk видно той самий журнал.', '✓ Exam passed. The second copy has two entries. The same log is visible through desk.')
  });
}
