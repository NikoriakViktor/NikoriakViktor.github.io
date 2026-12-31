import { mountExercise } from './exam-editor.js';

export function program(source, grading) {
  return `import contextlib, json

def check(fn, args, expected):
    try:
        actual = fn(*args)
    except ValueError:
        return "ok" if expected is None else "valid"
    except Exception as exc:
        return type(exc).__name__
    if expected is None:
        return "invalid"
    if type(actual) is not tuple or len(actual)!=2:
        return "pair"
    if actual[0]!=expected[0]:
        return "action"
    if type(actual[1]) is not int or actual[1]!=expected[1]:
        return "shortage"
    return "ok"

def examples():
    yield (9,2,1,10), ("book: reserve places",1)
    yield (9,1,2,10), ("release",0)
    yield (11,0,1,10), ("book: confirmed",1)
    if not ${grading ? 'True' : 'False'}:
        return
    # Enumerate all 91 partitions of 12 at five possible capacities.
    for capacity in range(8,13):
        for yes in range(13):
            for unresolved in range(13-yes):
                deferred = 12-yes-unresolved
                shortage = max(0,12-deferred-capacity)
                action = "release"
                if shortage:
                    action = "book: confirmed" if yes>capacity else "book: reserve places"
                yield (yes,unresolved,deferred,capacity),(action,shortage)
    for args in [(9,1,1,10),(10,2,1,10),(-1,10,3,10),(11,-1,2,10),(11,2,-1,10),
                 (True,10,1,10),(11,False,1,10),(11,0,True,10),(9.0,2,1,10),
                 (9,2.0,1,10),(9,2,1.0,10),(9,2,1,10.0),(9,2,1,7),(9,2,1,13),
                 ("9",2,1,10),(9,None,1,10),(9,2,None,10),(9,2,1,None)]:
        yield args,None

with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    scope = {}
    exec(compile(${JSON.stringify(source)}, "briefing", "exec"),scope)
    passed = total = 0
    failures = {}
    preview = []
    for args,expected in examples():
        result = check(scope["decision"],args,expected)
        total += 1
        passed += result=="ok"
        if result!="ok":
            failures.setdefault(result,args)
        if total<=3:
            preview.append([args,expected if result=="ok" else None])
json.dumps([passed,total,failures,preview])
`;
}

export function mountExam(root,execute,reset,el) {
  const t = (uk,en) => root.lang==='en'?en:uk;
  const hints = {
    valid:t('Ці дані коректні. Перевір межі й суму.', 'These data are valid. Check bounds and sum.'),
    invalid:t('Перевір тип кожного значення, межі й суму. Потрібен ValueError.', 'Check every type, bound and sum. Raise ValueError.'),
    pair:t('Поверни кортеж із рішення та нестачі місць.', 'Return a tuple of action and shortage.'),
    action:t('Чи вистачить місць для підтверджених? А для всіх, хто ще може поїхати?',
      'Can the van take all confirmed packs? What if every open request needs a place?'),
    shortage:t('Скільки наборів може не поміститися за найбільшого попиту? Поверни ціле число.',
      'How many packs might not fit at maximum demand? Return an integer.')
  };
  function report(raw,grading) {
    const [passed,total,failures,preview] = JSON.parse(raw);
    root.querySelector('.sx-found').hidden = !grading || passed!==total;
    const lines = preview.map(([args,result])=>args.join(', ')+' → '+(result?result.join(' · '):'×'));
    for (const [issue,args] of Object.entries(failures)) {
      lines.push('× '+JSON.stringify(args)+' · '+(hints[issue]||issue));
    }
    const label = t('Проба','Trial');
    return [grading?passed+' / '+total:label,...lines].join('\n');
  }
  const timer = root.querySelector('.sx-clock');
  const start = root.querySelector('.sx-rehearse');
  let interval;
  function stop() {
    clearInterval(interval);
    interval = undefined;
    start.textContent=t('Репетирувати','Rehearse');
    timer.textContent='1:00';
  }
  start.onclick = () => {
    if (interval!==undefined) return stop();
    const deadline=performance.now()+60000;
    start.textContent=t('Скинути','Reset');
    interval=setInterval(()=>{
      if (!root.isConnected || root.querySelector('.sx-final').hidden) return stop();
      const left=Math.ceil((deadline-performance.now())/1000);
      if (left<=0) {
        stop();
        timer.textContent=t('Хвилина минула','Time is up');
      } else timer.textContent=left===60?'1:00':'0:'+String(left).padStart(2,'0');
    },200);
  };
  root.querySelector('.sx-transfer').addEventListener('input',stop);
  mountExercise(root,execute,reset,el,{
    t,program,report,clearPreview:stop,key:'nikoriak.exam.v1/briefing',
    sample:'decision(yes, unresolved, deferred, capacity)',label:t('Редактор рішення','Decision editor'),
    starter:`def decision(yes, unresolved, deferred, capacity):
    values = (yes, unresolved, deferred, capacity)
    if yes + unresolved + deferred != 12:
        raise ValueError()
    shortage = max(0, yes - capacity)
    if yes >= capacity:
        return ("book: confirmed", shortage)
    return ("release", 0)`,
    choices:t(['Так, 40 %','Ні, даних замало','Шанс 50 %'],['Yes, 40%','Insufficient data','A 50% chance']),
    prompt:t('Соломія пересунула третю скріпку.', 'Solomiia moved the third paper clip.'),
    correct:f=>f.ask.value==='limit' && f.trigger.valueAsNumber===3 && f.owner.value==='marta'
      && f.risk.value==='unused' && f.now.value==='release',
    retry:t('Розділи дозвіл на витрату та оплату. Перевір третю відповідь, відповідального, ризик і фактичні дані о 10:10.',
      'Separate authorisation from payment. Check the third reply, the decision maker, the risk and the actual 10:10 figures.'),
    success:t('✓ Іспит складено. Дозвіл отримали, але рейс не знадобився.',
      '✓ Passed. The board authorised the expense but the trip was unnecessary.')
  });
}
