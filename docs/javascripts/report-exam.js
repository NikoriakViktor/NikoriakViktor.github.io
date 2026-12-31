import { mountExercise } from './exam-editor.js';

// Files are generated in the isolated Pyodide filesystem and removed after each run.
export function program(source, check) {
  return `
import ast, contextlib, json, tempfile
from pathlib import Path
source = ${JSON.stringify(source)}
cases = [
    ('{"total": 350}', ("ok", 350)),
    ('{"total": 0}', ("ok", 0)),
    (None, ("missing", None)),
    ('{"total":', ("invalid", None)),
    ('', ("invalid", None)),
    ('{"date": "Friday"}', ("invalid", None)),
    ('[{"total": 90}]', ("invalid", None)),
    ('{"total": "90"}', ("invalid", None)),
    ('{"total": null}', ("invalid", None)),
    ('{"total": true}', ("invalid", None)),
    ('{"total": -3}', ("invalid", None)),
    ('{"каса": "Смачно", "total": 87.5}', ("ok", 87.5)),
]
rows = []
scope = {}
try:
    tree = ast.parse(source, filename="report")
    if any(isinstance(n, ast.ExceptHandler) and
           (n.type is None or any(isinstance(k, ast.Name) and k.id in ("Exception","BaseException")
                                  for k in ast.walk(n.type))) for n in ast.walk(tree)):
        rows.append({"issue":"broad"})
    else:
        with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None), tempfile.TemporaryDirectory() as tmp:
            exec(compile(tree, "report", "exec"), scope)
            fn = scope.get("load_report")
            if not callable(fn):
                rows.append({"issue":"missingFunction"})
            else:
                for i, (content, expected) in enumerate(cases${check ? '' : '[:1]'}):
                    path = Path(tmp) / f"зміна {i}.json"
                    if content is not None:
                        path.write_bytes(content.encode("utf-8"))
                    row = {}
                    try:
                        result = fn(str(path))
                        row["actual"] = repr(result)[:100]
                        if type(result) is not tuple or len(result) != 2:
                            row["error"] = "pair"
                        elif result[0] != expected[0]:
                            row["error"] = expected[0]
                        elif expected[1] is None and result[1] is not None:
                            row["error"] = "unknown"
                        elif expected[1] is not None and (type(result[1]) not in (int, float) or result[1] != expected[1]):
                            row["error"] = "amount"
                    except Exception as err:
                        row["error"] = type(err).__name__
                    if (path.exists() if content is None else
                            not path.is_file() or path.read_bytes() != content.encode("utf-8")):
                        row["error"] = "changed"
                    rows.append(row)
except SyntaxError as err:
    rows = [{"issue":"syntax","line":err.lineno}]
except Exception as err:
    rows = [{"issue":type(err).__name__}]
json.dumps(rows, ensure_ascii=False)
`;
}

export function mountExam(root, execute, reset, el) {
  const t = (uk,en) => root.lang === 'uk' ? uk : en;
  const cases = [
    t('Звичайний звіт','Regular report'), t('Виторг 0','Zero revenue'),
    t('Немає файла','Missing file'), t('Обірваний JSON','Truncated JSON'),
    t('Порожній файл','Empty file'), t('Немає поля total','Missing total field'),
    t('Список замість словника','List instead of dictionary'), t('Сума як текст','Amount as text'),
    t('Значення null','Null value'), t('Логічне значення','Boolean value'),
    t('Від’ємна сума','Negative amount'), t('Копійки й додаткове поле','Fractional amount and extra field')
  ];
  const hints = {
    syntax:t('Перевір синтаксис і відступи біля рядка ', 'Check syntax and indentation near line '),
    missingFunction:t('Як називається функція, яку викликає каса?', 'What is the name of the function the till calls?'),
    broad:t('Які два конкретні винятки ти очікуєш? Чи треба приховувати й помилку в назві змінної?', 'Which two exceptions do you expect? Should a mistyped variable name be hidden too?'),
    pair:t('Що мають означати два елементи кортежу? Чи повертаєш обидва на кожному шляху?', 'What do the two tuple items mean? Do all paths return both?'),
    ok:t('Чи може справжня сума дорівнювати нулю? Перевір, за яким шляхом відкриваєш файл.', 'Can real revenue be zero? Check which path you open.'),
    missing:t('Чи вдалося відкрити файл до спроби читати JSON?', 'Did the file open before you tried to read JSON?'),
    invalid:t('Файл є. Чи вдалося прочитати документ, знайти total і перевірити тип та знак числа?', 'The file exists. Did it parse, contain total and pass both type and sign checks?'),
    unknown:t('Чи маєш підстави повертати суму, коли даних бракує?', 'Can you report an amount when the data is unavailable?'),
    amount:t('Чи збереглася точна сума з документа?', 'Did you preserve the exact amount in the document?'),
    changed:t('Звіт змінився. Який режим open дозволяє тільки читати?', 'The report changed. Which open mode only reads?'),
    FileNotFoundError:t('Який виняток виникає ще до читання документа?', 'Which exception occurs before the document is read?'),
    JSONDecodeError:t('Файл відкрився. Чи означає це, що всередині правильний JSON?', 'The file opened. Does that guarantee valid JSON?'),
    KeyError:t('Чи кожен словник містить ключ total?', 'Does every dictionary have a total key?'),
    TypeError:t('Який тип має документ? А яке значення ти порівнюєш із нулем?', 'What type is the document? Which value are you comparing with zero?')
  };
  function report(raw, grading) {
    const rows = JSON.parse(raw);
    const first = rows[0];
    if (first.issue) return (hints[first.issue] || first.issue) + (first.line || '');
    const lines = ['load_report(path) → ' + (first.actual || first.error)];
    const problem = rows.find(row => row.error);
    if (grading) {
      rows.forEach((row,i) => lines.push((row.error ? '× ' : '✓ ') + cases[i]));
      lines.push(rows.filter(row => !row.error).length + ' / ' + cases.length);
      if (!problem && rows.length === cases.length) {
        root.querySelector('.sx-found').hidden = false;
        lines.push(t('Звіти перевірено. Тепер спробуй завдання з опадомірами.', 'Reports checked. Now try the rain gauges below.'));
      }
    }
    if (problem) lines.push(hints[problem.error] || problem.error);
    return lines.join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, program, report, key:'nikoriak.exam.v1/report',
    sample:'{"total": 350} → load_report(path)',
    starter:'import json\n\ndef load_report(path):\n    pass\n',
    label:t('Код читання звіту','Report reader code'),
    choices:[t('Файл є','File exists'), t('Файла немає','File missing'), t('Не визначити','Cannot tell')],
    prompt:t('Зістав два звіти.', 'Compare the two reports.'),
    correct: fields => fields.zero.value === 'ok' && fields.empty.value === 'invalid' && fields.absent.value === 'missing',
    retry:t('Який прилад надіслав числове спостереження? Від якого є лише файл?', 'Which gauge sent a numeric observation? Which sent only a file?'),
    success:t('✓ Іспит складено. Лише станція А підтвердила нуль опадів.', '✓ Exam passed. Only station A confirmed zero rainfall.')
  });
}
