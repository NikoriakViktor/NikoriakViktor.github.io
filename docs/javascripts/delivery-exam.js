import { mountExercise } from './exam-editor.js';

// Use one function instance across calls so a custom rate cannot leak into later orders.
export function program(source, check) {
  return `
import ast, contextlib, json, math
source = ${JSON.stringify(source)}
calls = [
    ((3.5, 300), {}, 42),
    ((0.5, 100), {}, 30),
    ((2, 599.99), {}, 30),
    ((2.125, 400), {}, 31),
    ((5, 600), {}, 0),
    ((1, 780), {}, 0),
    ((4, 100, 12), {}, 54),
    ((), {"subtotal": 210, "rate": 0, "km": 8}, 30),
    ((3.25, 250), {"rate": 7.5}, 39.375),
    ((3.5, 300), {}, 42),
]
rows = []
printed = []
scope = {"print": lambda *args, **kwargs: printed.append(True) if not printed else None}
try:
    tree = ast.parse(source, filename="delivery")
    if not any(isinstance(node, ast.FunctionDef) and node.name == "delivery_cost" for node in tree.body):
        rows.append({"issue":"missing"})
    else:
        with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
            exec(compile(tree, "delivery", "exec"), scope)
            fn = scope.get("delivery_cost")
            if not callable(fn):
                rows.append({"issue":"missing"})
            else:
                initial_print = bool(printed)
                for args, kwargs, expected in calls${check ? '' : '[:1]'}:
                    printed.clear()
                    try:
                        value = fn(*args, **kwargs)
                        valid = type(value) in (int, float) and math.isfinite(value)
                        error = None
                        if value is None:
                            error = "none"
                        elif not valid:
                            error = "number"
                        elif printed or initial_print:
                            error = "print"
                        elif not math.isclose(value, expected, abs_tol=1e-9):
                            error = "fee"
                        rows.append({"value":value if valid else None,"error":error})
                    except Exception as err:
                        rows.append({"error":type(err).__name__})
except SyntaxError as err:
    rows = [{"issue":"syntax","line":err.lineno}]
except Exception as err:
    rows = [{"issue":type(err).__name__}]
json.dumps(rows)
`;
}

export function mountExam(root, execute, reset, el) {
  const t = (uk,en) => root.lang === 'uk' ? uk : en;
  const labels = [
    t('Перше замовлення','First order'),
    t('Ближче ніж 2 км','Under 2 km'),
    t('Рівно 2 км','Exactly 2 km'),
    t('Частина кілометра','Fractional distance'),
    t('Рівно 600 грн','Exactly 600 UAH'),
    t('Великий чек поруч','Large order nearby'),
    t('Третій аргумент','Third argument'),
    t('Нульовий тариф за назвою','Zero rate by keyword'),
    t('Дробовий тариф','Fractional rate'),
    t('Знову звичайний тариф','Default rate again')
  ];
  const hints = {
    missing:t('Як має називатися функція після def?', 'Which name should follow def?'),
    syntax:t('Перевір синтаксис і відступи біля рядка ', 'Check syntax and indentation near line '),
    none:t('Каса отримала None. Яке значення виходить із функції саме на цьому шляху?', 'The till received None. What value leaves the function on this path?'),
    number:t('Чи може каса додати твій результат до ціни страв як число?', 'Can the till add your result to the food subtotal as a number?'),
    print:t('Каса вже отримала значення. Хто має показати його гостеві?', 'The till received a value. Who should display it to the customer?'),
    TypeError:t('Чи приймає функція km, subtotal і необов’язковий rate за назвою й позицією? Перевір також типи у формулі.', 'Can the function accept km, subtotal and optional rate by keyword and position? Check the types in your formula too.'),
    NameError:t('Звір назви параметрів із назвами у формулі.', 'Compare the parameter names with those in the formula.')
  };
  function guide(index) {
    if (index === 4 || index === 5) return t('Чи змінює відстань право на безкоштовну доставку?', 'Does distance affect eligibility for free delivery?');
    if (index >= 6) return t('Який тариф діє лише для цього виклику? Чи може він дорівнювати нулю?', 'Which rate applies to this call alone? Can it be zero?');
    return t('Скільки кілометрів уже оплачено базовими 30 гривнями?', 'How much distance is already covered by the base fee of 30 UAH?');
  }
  function report(raw, grading) {
    const rows = JSON.parse(raw);
    const first = rows[0];
    if (first.issue) return (hints[first.issue] || first.issue) + (first.line || '');
    const lines = [];
    if (first.value != null) lines.push('fee = ' + first.value + ' · 300 + fee = ' + (300 + first.value));
    const index = rows.findIndex(row => row.error);
    if (grading) {
      rows.forEach((row,i) => lines.push((row.error ? '× ' : '✓ ') + labels[i]));
      lines.push(rows.filter(row => !row.error).length + ' / ' + labels.length);
      if (index < 0 && rows.length === labels.length) {
        root.querySelector('.sx-found').hidden = false;
        lines.push(t('Доставка працює. Перевір замовлення світлин нижче.', 'Delivery works. Check the photo order below.'));
      }
    }
    if (index >= 0) {
      const problem = rows[index].error;
      lines.push(problem === 'fee' ? guide(index) : hints[problem] || problem);
    }
    return lines.join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, program, report, key:'nikoriak.exam.v1/delivery',
    sample:'fee = delivery_cost(3.5, 300)',
    starter:'def delivery_cost(km, subtotal, rate=8):\n    pass\n',
    label:t('Код функції доставки','Delivery function code'),
    choices:['42.0 → 342.0', '42.0 → TypeError', '342.0'],
    prompt:t('Поглянь на два рядки виводу.', 'Look at the two lines of output.'),
    correct: fields => fields.small.valueAsNumber === 24 && fields.total.valueAsNumber === 54,
    retry:t('У якому виклику ціна задана явно? Скільки копій друкують за звичайною ціною?', 'Which call supplies a price explicitly? How many copies use the usual price?'),
    success:t('✓ Іспит складено. Два малі відбитки коштують 24 грн, разом із великим — 54 грн.', '✓ Exam passed. Two small prints cost 24 UAH. With the large one the total is 54 UAH.')
  });
}
