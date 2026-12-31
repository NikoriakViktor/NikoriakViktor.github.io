import { mountExercise } from './exam-editor.js';

// The lab worker detects the explicit pandas import before executing this program.
export function program(source, check) {
  return `
import pandas as pd
import contextlib, json, math
from numbers import Real
cases = [
    ("story", ["North","South","Station"], [("North",59),("North",61),("South",None)]),
    ("single", ["A"], [("A",59)]),
    ("zero", ["A"], [("A",0),("A",60)]),
    ("null", ["B"], [("B",None),("B",None)]),
    ("empty", ["A","B"], []),
    ("absent", ["C","A"], [("A",55)]),
    ("other", ["A"], [("B",100),("A",52)]),
    ("order", ["Z","A","K"], [("A",57),("K",56),("Z",52)]),
    ("repeats", ["A"], [("A",51),("A",51),("A",60)]),
    ("fraction", ["B"], [("B",50.5),("B",52),("B",None),("B",55)]),
    ("index", ["Львів","Чернівці"], [("Чернівці",0),("Львів",62),("Львів",None)]),
    ("noPlan", [], [("South",61)])
]
scope, rows = {}, []
result = {"rows":rows}
columns = ["market","n_visits","n_prices","mean_price"]

def same(actual, expected):
    return (isinstance(actual, Real) and not isinstance(actual, bool)
            and math.isclose(actual, expected, rel_tol=1e-9, abs_tol=1e-10))

def check_case(label, names, entries):
    markets = pd.DataFrame({"market":pd.Series(names, dtype="object")})
    visits = pd.DataFrame(entries, columns=["market","price"]).astype({"market":"object","price":"float64"})
    if label == "index":
        markets.index = [7,3]
        visits.index = [81,45,21]
    m, v = markets.copy(), visits.copy()
    frame = fn(m, v)
    if not markets.equals(m) or not visits.equals(v):
        return "changed"
    if not isinstance(frame,pd.DataFrame):
        return "frame"
    if frame.columns.tolist() != columns:
        return "columns"
    if label == "story":
        result["preview"] = frame.head(5).to_string(index=False)[:450]
    if frame["market"].tolist() != names:
        return "markets"
    for name, count, known, avg in frame.itertuples(index=False, name=None):
        prices = [price for market,price in entries if market == name]
        observed = [x for x in prices if x is not None]
        if not same(count,len(prices)):
            return "visits"
        if not same(known,len(observed)):
            return "prices"
        if not observed:
            if not pd.api.types.is_scalar(avg) or not pd.isna(avg):
                return "unknown"
        elif not same(avg,sum(observed)/len(observed)):
            return "mean"
    return ""

try:
    with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
        exec(compile(${JSON.stringify(source)}, "report", "exec"), scope)
        fn = scope.get("market_report")
        if not callable(fn):
            result["issue"] = "function"
        else:
            for label, names, entries in cases${check ? '' : '[:1]'}:
                try:
                    issue = check_case(label, names, entries)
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
    story:t('Записка Тараса','Taras’s note'), single:t('Одна ціна','One price'),
    zero:t('Справжній нуль','Genuine zero'), null:t('Усі ціни невідомі','All prices missing'),
    empty:t('Порожній журнал','Empty log'), absent:t('Ринок без візитів','Unvisited market'),
    other:t('Ринок поза планом','Unplanned market'), order:t('Порядок плану','Plan order'),
    repeats:t('Повтор ціни','Repeated prices'), fraction:t('Без округлення','No rounding'),
    index:t('Інші індекси','Non-default indices'), noPlan:t('Порожній план','Empty plan')
  };
  const hints = {
    function:t('Чи збігається назва функції з market_report?', 'Is your function called market_report?'),
    syntax:t('Перевір відступи й синтаксис біля рядка ', 'Check indentation and syntax near line '),
    frame:t('Що отримує Марта Петрівна через return? Потрібна таблиця DataFrame.', 'What does return send to Marta Petrivna? She needs a DataFrame.'),
    changed:t('Як отримати нову таблицю, зберігши обидва оригінали?', 'How can you build a new table while preserving both originals?'),
    columns:t('Перевір назви та порядок стовпців. Чи не залишився market в індексі?', 'Check column names and order. Did market become the index?'),
    markets:t('На якій стороні об’єднання має бути план, щоб зберегти кожен його рядок рівно раз?', 'Which side of the join should hold the plan to preserve each row exactly once?'),
    visits:t('Чи рахуєш візит, коли ціни немає? Скільки їх там, де не було жодного рядка?', 'Does a visit without a price count? What if there were no rows at all?'),
    prices:t('Порівняй заповнену нулем клітинку з порожньою. Яка з них містить ціну?', 'Compare a cell containing zero with an empty cell. Which has a price?'),
    unknown:t('Як відрізнити невідому середню ціну від безкоштовної видачі?', 'How can you tell an unknown average from free bread?'),
    mean:t('Які числа потрапили в знаменник? Чи збережено повтори та дробову частину?', 'Which entries count towards the denominator? Did you preserve repeats and decimals?'),
    KeyError:t('Перевір назви market та price до й після групування.', 'Check market and price before and after grouping.')
  };
  function report(raw, grading) {
    const {rows, preview, issue, line} = JSON.parse(raw);
    if (issue) return (hints[issue] || issue) + (line || '');
    const lines = preview ? [preview] : [];
    const failures = rows.filter(([,error]) => error);
    if (grading) lines.push((rows.length - failures.length) + ' / ' + rows.length);
    for (const [key,error] of failures) lines.push('× ' + labels[key] + (hints[error] ? '' : ' · ' + error));
    if (failures.length) lines.push(hints[failures[0][1]] || failures[0][1]);
    else if (grading && rows.length === Object.keys(labels).length) {
      root.querySelector('.sx-found').hidden = false;
      lines.push(t('✓ Звіт готовий. Тепер перевір дзвінки з громад.', '✓ Report ready. Now check the community calls.'));
    }
    return lines.join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, program, report, key:'nikoriak.exam.v1/pandas',
    sample:'market_report(markets, visits)',
    starter:`import pandas as pd

def market_report(markets, visits):
    pass
`,
    label:t('Код звіту в pandas','Pandas report code'),
    choices:[1,2,3],
    prompt:t('Порівняй візити й відомі ціни.', 'Compare visits and known prices.'),
    correct: f => f.mean.valueAsNumber === 3 && f.attempts.valueAsNumber === 1 && f.unknown.value === 'na',
    retry:t('Чи відповіла A обидва рази? Чим відрізняється спроба без відповіді від відсутності дзвінка?', 'Did A reply twice? How does an unanswered call differ from no call?'),
    success:t('✓ Іспит складено. Середнє для A — 3. До B телефонували раз, а про потреби C даних немає.', '✓ Exam passed. A averaged 3. B was called once. C’s needs are unknown.')
  });
}
