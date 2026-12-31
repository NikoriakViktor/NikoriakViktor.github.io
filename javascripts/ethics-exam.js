import { mountExercise } from './exam-editor.js';

export function program(source,grading) {
  return `import contextlib, copy, json

# Fictional register from chapter 06, frozen at 08:45.
requests = [
    dict(id=f"R{i:02}",place="Mill" if i<=5 else "School",
         hour=11 if i<=4 or 6<=i<=8 else 15,
         status="open" if i in (5,8,11,12) else "yes")
    for i in range(1,13)
]
extra = [dict(r,driver_note="CALL_AFTER_TEN",phone="DEMO",internal={"route":7})
         for r in requests[:6]]
single = {"id":"X","status":"open"}
cases = [
    (requests,"board",(8,4)),
    (requests,"partners",None),
    (extra,"board",(5,1)),
    ([single],"board",(0,1)),
    (requests[:3],"board",(3,0)),
    ([],"board",(0,0)),
    ([single,dict(single,status="yes")],"board","invalid"),
    ([{"status":"yes"}],"board","invalid"),
    ([dict(single,id="")],"board","invalid"),
    ([dict(single,id=None)],"board","invalid"),
    ([dict(single,id=42)],"board","invalid"),
    ([dict(single,status="declined")],"board","invalid"),
    ([{"id":"Y"}],"board","invalid"),
    (extra,"public",None),
    ([{}],"partners",None)
]
class OutputGuard:
    written = False
    def write(self,text):
        self.written = self.written or bool(text)
        return len(text)
    def flush(self):
        pass

def evaluate(rows,audience,expected):
    guard = OutputGuard()
    original = copy.deepcopy(rows)
    try:
        with contextlib.redirect_stdout(guard), contextlib.redirect_stderr(guard):
            value = scope["export_summary"](rows,audience)
    except ValueError as error:
        status = "ok" if expected=="invalid" else "unexpected"
        if error.args: status = "message"
    except Exception:
        # Never echo a submitted payload or exception message into the feedback.
        status = "exception"
    else:
        if expected is None:
            status = "ok" if value is None else "audience"
        elif expected=="invalid":
            status = "invalid"
        elif type(value) is not dict or set(value)!={"confirmed","pending"}:
            status = "fields"
        elif any(type(v) is not int for v in value.values()):
            status = "types"
        elif (value["confirmed"],value["pending"])!=expected:
            status = "counts"
        else:
            status = "ok"
    if guard.written: return "printed"
    return "mutation" if rows!=original else status

with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    scope = {}
    exec(compile(${JSON.stringify(source)}, "summary", "exec"),scope)
    checks = [evaluate(copy.deepcopy(rows),audience,expected)
              for rows,audience,expected in cases[:${grading ? 'None' : '2'}]]
json.dumps(checks)
`;
}

export function mountExam(root,execute,reset,el) {
  const t = (uk,en) => root.lang==='en'?en:uk;
  const names = t(['Правління','Партнери','Нові поля','Одна заявка','Усі підтвердили','Порожній список',
    'Повтор номера','Немає поля id','Порожній номер','Номер None','Числовий номер','Інший статус','Немає статусу',
    'Інша аудиторія','Партнери · неповні дані'],
    ['Board','Partners','Extra fields','Single request','All confirmed','Empty list',
    'Duplicate ID','Missing ID field','Empty ID','ID is None','Numeric ID','Other status','Missing status',
    'Other audience','Partners · incomplete input']);
  const hints = {
    audience:t('Чи потрібен цьому одержувачу файл? Перевір аудиторію до читання рядків.',
      'Does this recipient need a file? Check the audience before reading any rows.'),
    invalid:t('Зупини експорт через ValueError. Перевір номер і статус.',
      'Stop the export with ValueError. Check the ID and status.'),
    fields:t('Створи новий словник лише з confirmed та pending.',
      'Build a new dictionary with only confirmed and pending.'),
    types:t('Обидва значення мають бути цілими числами.', 'Both values must be integers.'),
    counts:t('Порахуй yes і open окремо.', 'Count yes and open separately.'),
    printed:t('Прибери друк із функції.','Remove console output from the function.'),
    message:t('Використай ValueError() без аргументів.','Use ValueError() with no arguments.'),
    mutation:t('Залиш вхідні записи без змін.', 'Leave the original records unchanged.'),
    exception:t('Функція завершилася з помилкою. Перевір назву, аргументи й доступ до полів через get.',
      'The function raised an error. Check its name, arguments and field access with get.'),
    unexpected:t('Звір умови ValueError з правилами для цього одержувача.',
      'Review the ValueError conditions for this audience.')
  };
  function report(raw,grading) {
    const checks = JSON.parse(raw);
    const score = checks.filter(c=>c==='ok').length;
    root.querySelector('.sx-found').hidden = !grading || score!==names.length;
    return [grading ? score+' / '+names.length : t('Пробний експорт','Trial export'),
      ...checks.map((c,i)=>c==='ok'?'✓ '+names[i]:'× '+names[i]+' · '+hints[c]),
      checks[0]==='ok'?'confirmed: 8 · pending: 4':t('Звіт заблоковано','Report blocked'),
      checks[1]==='ok'?t('Партнери · файл не створено','Partners · no file created'):
        t('Партнери · перевір доступ','Partners · review access')].join('\n');
  }
  mountExercise(root,execute,reset,el,{
    t,program,report,key:'nikoriak.exam.v1/ethics',
    sample:'export_summary(rows, audience)',label:t('Редактор звіту','Report editor'),
    starter:`def export_summary(rows, audience):
    seen = set()
    confirmed = pending = 0
    for row in rows:
        key = row.get("id")
        status = row.get("status")
        seen.add(key)
        if status == "yes":
            confirmed += 1
        else:
            pending += 1
    return {"confirmed": confirmed,
            "pending": pending,
            "ids": sorted(seen)}`,
    choices:t(['Можна','Не можна','Порівняю слайди'],['Yes','No','Compare the slides']),
    prompt:t('Соломія поклала слайди поруч.', 'Solomiia placed the slides side by side.'),
    correct:f=>f.confirmed.valueAsNumber===2 && f.who.value==='unknown' && f.action.value==='review',
    retry:t('Відніми ранок від підсумку дня. Чи дає різниця імена? Що означає open?',
      'Subtract the morning from the daily total. Does the difference give you names? What does open mean?'),
    success:t('✓ Іспит складено. Дві родини підтвердили час. Із цих чисел не видно, які саме.',
      '✓ Passed. Two households confirmed a time. These figures alone do not tell us which two.')
  });
}
