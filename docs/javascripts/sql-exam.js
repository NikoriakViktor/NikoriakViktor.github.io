import { mountExercise } from './exam-editor.js';

// The editor sends SQL as a bound Python string to an isolated in-memory SQLite database.
export function program(source, grading) {
  return `import sqlite3
import json
from contextlib import closing

sql = ${JSON.stringify(source)}
cases = [
    [("01","rice",2), ("02","rice",2), ("01","rice",2),
     ("01","oil",1), (None,"rice",3), ("03","oil",2)],
    [("A","tea",4), ("B","tea",4), ("C","tea",4)],
    [("D","salt",3)] * 3 + [("E","salt",7), ("D","salt",3)],
    [("9","tea",1), ("9","oil",2), ("9","tea",1), ("8","oil",5)],
    [(None,"oil",1), ("0","rice",5), (None,"rice",5), ("00","rice",1)],
    [(None,"salt",8), (None,"salt",8)],
    []
]
def evaluate(rows):
    # The reference groups by the business key, independently of the submitted SQL.
    items = {(ticket,product):qty for ticket,product,qty in rows if ticket is not None}
    expected = {}
    for (_,product),qty in items.items():
        expected.setdefault(product,[]).append(qty)
    with closing(sqlite3.connect(":memory:")) as db:
        db.execute("CREATE TABLE log(ticket TEXT, product TEXT, qty INTEGER)")
        db.executemany("INSERT INTO log VALUES (?,?,?)",rows)
        db.execute("PRAGMA query_only=ON")
        db.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, 65536)
        db.set_authorizer(lambda op,*args: sqlite3.SQLITE_OK if op in (
            sqlite3.SQLITE_SELECT,sqlite3.SQLITE_READ,sqlite3.SQLITE_FUNCTION
        ) else sqlite3.SQLITE_DENY)
        cursor = db.execute(sql)
        columns = [c[0] for c in cursor.description or []]
        data = cursor.fetchmany(len(rows)+1)
    preview = [columns] + data
    if columns != ["product","tickets","units"]:
        return "columns",preview
    if len(data)!=len(expected) or {r[0] for r in data}!=set(expected):
        return "products",preview
    for product,count,total in data:
        if count!=len(expected[product]):
            return "tickets",preview
        if total!=sum(expected[product]):
            return "units",preview
    return "ok",preview

result = {"checks":[]}
try:
    for rows in cases[:${grading ? 'None' : '1'}]:
        status, table = evaluate(rows)
        result.setdefault("table",table)
        result["checks"].append(status)
except sqlite3.Error as error:
    result["error"] = str(error)[:250]
json.dumps(result, default=str)
`;
}

export function mountExam(root,execute,reset,el) {
  const t = (uk,en) => root.lang === 'en' ? en : uk;
  const names = t(['Склад','Рівні кількості','Повторні імпорти','Кілька продуктів','Без номера','Лише NULL','Порожній журнал'],
    ['Warehouse','Equal quantities','Repeated imports','Several products','Missing IDs','Only NULL','Empty log']);
  const hints = {
    columns:t('Назви колонки product, tickets, units у цьому порядку.', 'Name the columns product, tickets, units in that order.'),
    products:t('Для кожного продукту з підтвердженою видачею потрібен один рядок.', 'Return one row per product with a confirmed distribution.'),
    tickets:t('Скільки різних номерів мають цей продукт? Перевір, які поля бачить DISTINCT.',
      'How many different tickets contain this product? Which fields does DISTINCT see?'),
    units:t('Однакові кількості можуть належати різним видачам. Які рядки потрапили до SUM?',
      'Equal quantities can belong to different tickets. Which rows reached SUM?')
  };
  function report(raw,grading) {
    const {checks,table,error} = JSON.parse(raw);
    if (error) return t('Перевір SQL. Дозволено один запит на читання.','Check your SQL. Use one read-only query.')+'\n'+error;
    const view = table.map(row=>row.map(v=>v===null?'NULL':v).join('  |  ')).join('\n');
    if (!grading) return view;
    const score = checks.filter(c=>c==='ok').length;
    root.querySelector('.sx-found').hidden = score !== names.length;
    return [view,'',score+' / '+names.length,...checks.map((c,i)=>
      c==='ok'?'✓ '+names[i]:'× '+names[i]+' · '+hints[c])].join('\n');
  }
  mountExercise(root,execute,reset,el,{
    t,program,report,key:'nikoriak.exam.v1/sql',sample:'SQLite · log(ticket, product, qty)',
    label:t('Редактор SQL','SQL editor'),
    starter:`WITH clean AS (
    SELECT DISTINCT product, qty
    FROM log
    WHERE ticket IS NOT NULL
)
SELECT product, COUNT(*) AS tickets, SUM(qty) AS units
FROM clean
GROUP BY product;`,
    choices:t(['Дві пачки','Чотири пачки','Потрібні номери'],['Two packs','Four packs','Need the IDs']),
    prompt:t('Тарас приніс оригінал журналу.', 'Taras brought the original log.'),
    correct:f=>f.tickets.valueAsNumber===2 && f.units.valueAsNumber===6 && f.pending.value==='review',
    retry:t('Зістав номер і продукт. Два різні номери можуть мати однакову кількість. Що можна довести без номера?',
      'Match the ticket and product. Different tickets can have equal quantities. What can you prove without an ID?'),
    success:t('✓ Іспит складено. Дві підтверджені видачі, шість пачок. Рядок без номера чекає звірки.',
      '✓ Passed. Two confirmed distributions, six packs. The row without an ID awaits review.')
  });
}
