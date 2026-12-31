import { mountExercise } from './exam-editor.js';

export function program(source,grading) {
  return `import duckdb
import json

sql = ${JSON.stringify(source)}
# IDs in the register, followed by (community_id, week_no, status).
cases = [
    ([1,2,3,4], [(1,12,'delivered'),(2,12,'planned'),(3,11,'delivered')]),
    ([7,8], []),
    ([31,32,33], [(31,12,'delivered'),(31,12,'planned'),(32,12,'cancelled'),(32,12,'planned')]),
    ([9,10], [(None,12,'delivered'),(10,12,'delivered'),(11,12,'delivered')]),
    ([2,7,8], [(7,13,'delivered'),(2,12,'delivered'),(8,11,'delivered')]),
    ([5,6], [(5,12,'delivered'),(6,12,'delivered'),(6,12,'delivered')]),
    None
]

def test(db,case):
    if case is None:
        db.execute("CREATE TEMP TABLE communities AS SELECT i::INTEGER AS id FROM range(1,1001) t(i)")
        # A virtual log keeps the million-row exercise small on mobile.
        db.execute("""
            CREATE TEMP VIEW deliveries AS
            SELECT (i % 1000 + 1)::INTEGER AS community_id,
                   CASE WHEN i % 1000 = 998 THEN 11 ELSE 1 + (i // 1000) % 52 END AS week_no,
                   CASE WHEN i % 1000 = 997 THEN 'planned'
                        WHEN i % 1000 = 999 THEN 'cancelled'
                        ELSE 'delivered' END AS status
            FROM range(1000000) t(i)
        """)
        expected = {998,999,1000}
    else:
        ids,log = case
        db.execute("CREATE TEMP TABLE communities(id INTEGER)")
        db.execute("CREATE TEMP TABLE deliveries(community_id INTEGER, week_no INTEGER, status VARCHAR)")
        db.executemany("INSERT INTO communities VALUES (?)",[(i,) for i in ids])
        if log:
            db.executemany("INSERT INTO deliveries VALUES (?,?,?)",log)
        expected = set(ids) - {i for i,w,s in log if w==12 and s=='delivered'}
    cursor = db.execute(sql)
    rows = cursor.fetchmany(1002)
    if [d[0] for d in cursor.description] != ['id']:
        return "columns", rows
    actual = [r[0] for r in rows]
    if any(type(i) is not int for i in actual):
        return "ids", rows
    if len(set(actual))!=len(actual):
        return "duplicate", rows
    if set(actual)-expected:
        return "extra", rows
    if expected-set(actual):
        return "missing", rows
    return "ok", rows

result = {"checks":[]}
db = duckdb.connect(":memory:",config={"enable_external_access":"false","threads":"1","memory_limit":"96MB"})
try:
    db.execute("PRAGMA disable_progress_bar")
    statements = db.extract_statements(sql)
    if len(statements)!=1 or statements[0].type!=duckdb.StatementType.SELECT:
        result["invalid"] = True
    else:
        for case in cases[:${grading ? 'None' : '1'}]:
            db.execute("BEGIN TRANSACTION")
            status,rows = test(db,case)
            db.execute("ROLLBACK")
            result.setdefault("preview",rows[:6])
            result["checks"].append(status)
except duckdb.Error as exc:
    result["error"] = str(exc)[:400]
finally:
    db.close()
json.dumps(result,default=str)
`;
}

export function mountExam(root,execute,reset,el) {
  const t = (uk,en) => root.lang === 'en' ? en : uk;
  const names = t(['Журнал Тараса','Порожній журнал','Кілька статусів','Невідомий код','Інші тижні','Усі отримали','1 000 000 рядків'],
    ['Taras’s log','Empty log','Multiple statuses','Unknown ID','Other weeks','Everyone covered','1,000,000 rows']);
  const hints = {
    columns:t('Поверни лише стовпець id.', 'Return just the id column.'),
    ids:t('Використай цілі коди з реєстру.', 'Use integer IDs from the register.'),
    duplicate:t('Кожна громада потрібна один раз.', 'List each community once.'),
    extra:t('Чи всі коди є в реєстрі? Чи є хоча б одна підтверджена доставка за тиждень 12?',
      'Is each ID registered? Is there even one confirmed delivery in week 12?'),
    missing:t('З якої таблиці починаєш? Перевір умови з’єднання та NULL.',
      'Which table do you start from? Check the join conditions and NULLs.')
  };
  function report(raw,grading) {
    const {invalid,error,checks,preview} = JSON.parse(raw.trim().split("\n").pop());
    if (invalid) return t('Потрібен один запит SELECT.','Use one SELECT query.');
    if (error) return error;
    const view = t('Журнал Тараса','Taras’s log')+' · '+(preview.length
      ? preview.map(r=>r.map(x=>x??'NULL').join(' | ')).join(', ') : t('немає рядків','no rows'));
    if (!grading) return view;
    const score = checks.filter(r=>r==='ok').length;
    root.querySelector('.sx-found').hidden = score !== names.length;
    return [view,score+' / '+names.length,...checks.map((r,i)=>
      r==='ok'?'✓ '+names[i]:'× '+names[i]+' · '+hints[r])].join('\n');
  }
  mountExercise(root,execute,reset,el,{
    t,program,report,key:'nikoriak.exam.v1/duckdb',sample:'DuckDB · communities + deliveries',
    label:t('Редактор SQL для DuckDB','DuckDB SQL editor'),
    starter:`SELECT DISTINCT d.community_id AS id
FROM deliveries AS d
WHERE d.week_no = 12
  AND d.status <> 'delivered';`,
    choices:t(['Жодної','Одну','Дві','Три'],['None','One','Two','Three']),
    prompt:t('Перевіримо кожний код.', 'Let’s check each ID.'),
    correct:f=>f.count.valueAsNumber===2 && f.ids.value==='ac' && f.claim.value==='verify',
    retry:t('Для кожного коду знайди хоча б одне підтвердження за потрібний тиждень. Що доводить порожнє місце?',
      'Look for at least one confirmation per ID in the target week. What does an empty space prove?'),
    success:t('✓ Іспит складено. Коди 21 і 23 потребують звірки.', '✓ Passed. IDs 21 and 23 need follow-up.')
  });
}
