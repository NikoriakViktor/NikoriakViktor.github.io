import { mountExercise } from './exam-editor.js';

// These are behavioural checks, including a budget for reads on two large inputs.
export function program(source, check) {
  return `
import ast, contextlib, json
source = ${JSON.stringify(source)}
grading = ${check ? 'True' : 'False'}
scope, rows, preview = {}, [], []
log = [(1120,230),(425,150),(930,270),(612,180),(845,320),(1035,120),(700,410),(510,150)]
ordered = sorted(log)

class ReadLimit(Exception):
    pass

class Log(list):
    def __init__(self, items, budget):
        super().__init__(items)
        self.remaining = budget

    def charge(self, size):
        self.remaining -= size
        if self.remaining < 0:
            raise ReadLimit

    def __getitem__(self, key):
        self.charge(len(range(*key.indices(len(self)))) if isinstance(key,slice) else 1)
        return super().__getitem__(key)

    def __iter__(self):
        for i in range(len(self)):
            yield self[i]

    def copy(self):
        return self[:]

def test(name, label, data, expected, *args, budget=None, show=False):
    result = ""
    try:
        fn = scope.get(name)
        if not callable(fn):
            rows.append([name,label,"missing"])
            return
        items = list(data) if budget is None else Log(data,budget)
        value = fn(items, *args)
        if show:
            preview.append(name + " → " + repr(value)[:180])
        if items != data:
            result = "mutation"
        elif name == "by_id" and value is items:
            result = "copy"
        elif type(value) is not type(expected) or value != expected:
            result = label
    except Exception as err:
        result = type(err).__name__
    rows.append([name,label,result])

result = {"rows":rows, "preview":preview}
try:
    with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
        tree = ast.parse(source, filename="dispatch")
        exec(compile(tree, "dispatch", "exec"), scope)
        # A bare pass returns None and would otherwise earn points for absent records.
        for node in tree.body:
            if isinstance(node, ast.FunctionDef) and all(
                isinstance(part, ast.Pass) or
                (isinstance(part, ast.Expr) and isinstance(part.value, ast.Constant))
                for part in node.body
            ):
                scope.pop(node.name, None)
        test("by_id","sort", log, ordered, show=True)
        test("find_fare","lookup", ordered, 320, 845, show=True)
        test("voucher_pair","first", log, (1120,930), 500, show=True)
        if grading:
            test("by_id","empty", [], [])
            test("by_id","sorted", ordered, ordered)
            test("by_id","ties", [(71,10),(2,10),(12,0)], [(2,10),(12,0),(71,10)])
            test("find_fare","empty", [], None, 1)
            test("find_fare","left", ordered, 150, 425)
            test("find_fare","right", ordered, 230, 1120)
            test("find_fare","gap", ordered, None, 800)
            test("find_fare","zero", [(51,0)], 0, 51)
            large = [(3*i+5, (i*37)%503) for i in range(4096)]
            test("find_fare","limit", large, large[3917][1], large[3917][0], budget=64)
            test("find_fare","absent", large, None, large[-1][0]+1, budget=64)
            test("voucher_pair","empty", [], None, 500)
            test("voucher_pair","single", [(2,250)], None, 500)
            test("voucher_pair","equal", [(99,250),(7,250)], (99,7), 500)
            test("voucher_pair","earliest", [(9,70),(3,70),(1,30)], (9,1), 100)
            test("voucher_pair","other", [(8,20),(1,35),(7,45),(2,60)], (1,7), 80)
            test("voucher_pair","zero", [(5,0),(8,0)], (5,8), 0)
            test("voucher_pair","none", log, None, 999)
            batch = [(5000-i,i) for i in range(2048)]
            test("voucher_pair","pass", batch, (2954,2953), 4093, budget=3*len(batch))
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
    sort:t('Порядок за номером','ID order'), lookup:t('Поїздка №845','Ride 845'),
    first:t('Перша пара на 500','First pair for 500'), empty:t('Порожній журнал','Empty log'),
    sorted:t('Уже впорядковано','Already sorted'), ties:t('Однакові ціни','Equal fares'),
    left:t('Перший номер','First ID'), right:t('Останній номер','Last ID'),
    gap:t('Пропуск між номерами','Gap between IDs'), zero:t('Нульова ціна','Zero fare'),
    limit:t('4096 записів','4096 records'), absent:t('За межами журналу','Outside the log'),
    single:t('Один дзвінок','One call'), equal:t('Дві половини','Two halves'),
    earliest:t('Повтор попередньої ціни','Repeated earlier fare'),
    other:t('Інша сума, дві пари','Different target, two pairs'),
    none:t('Немає пари','No pair'), pass:t('2048 дзвінків','2048 calls')
  };
  function hint([name,label,error]) {
    if (error === 'missing') return t('Звір назву функції з умовою та заміни pass своїм кодом.', 'Check the function name and replace pass with your code.');
    if (error === 'mutation' || error === 'copy') return t('Який список залишиться в Ірини, якщо ти відсортуєш оригінал?', 'Which list will Iryna have if you sort the original in place?');
    if (error === 'ReadLimit') return name === 'find_fare' ?
      t('Перевищено 64 читання. Чи можна пересувати дві межі, не копіюючи зрізи?', 'More than 64 reads. Can you move two bounds without copying slices?') :
      t('Забагато повторних читань. Які ціни можна запам’ятати в словнику?', 'Too many repeated reads. Which fares could a dictionary remember?');
    if (error === 'IndexError' || label === 'empty') return t('Що станеться, якщо між межами вже немає записів?', 'What happens when the search interval is empty?');
    if (name === 'by_id') return t('За яким полем треба впорядкувати цілі записи?', 'Which field orders the complete records?');
    if (name === 'find_fare') return t('З чим порівнюєш номер? Чи перевіряєш останній доступний запис?', 'What do you compare the ID with? Do you check the last remaining record?');
    if (label === 'single' || label === 'equal') return t('Чи є в словнику поточний дзвінок, коли ти шукаєш його пару?', 'Is the current call already in the dictionary when you search for its partner?');
    if (label === 'earliest') return t('Чий номер залишився після повтору ціни — першого чи останнього гостя?', 'After a fare repeats, whose ID remains, the first guest’s or the last?');
    return t('Який дзвінок першим завершує пару? Чи повертаєш номери, а не позиції?', 'Which call completes a pair first? Are you returning IDs or positions?');
  }
  function report(raw, grading) {
    const {issue,line,rows,preview} = JSON.parse(raw);
    if (issue) return issue === 'syntax' ? t('Перевір синтаксис біля рядка ','Check syntax near line ') + line : issue;
    const failures = rows.filter(row => row[2]);
    const lines = [...preview];
    if (grading) lines.push((rows.length - failures.length) + ' / ' + rows.length);
    for (const [name,label,error] of failures) {
      lines.push('× ' + name + ' · ' + labels[label] + (error === label ? '' : ' · ' + error));
    }
    if (failures.length) lines.push(hint(failures[0]));
    else if (grading && rows.length === 21) {
      root.querySelector('.sx-found').hidden = false;
      lines.push(t('✓ Талон відновлено. Перевір вантаж на складі.', '✓ Slip recovered. Check the warehouse load.'));
    }
    return lines.join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, program, report, key:'nikoriak.exam.v1/voucher',
    sample:'by_id(trips) · find_fare(ordered, 845) · voucher_pair(trips, 500)',
    starter:`def by_id(trips):
    pass


def find_fare(ordered, trip_id):
    pass


def voucher_pair(trips, target):
    pass
`,
    label:t('Алгоритми диспетчерської','Dispatch algorithms'),
    choices:['612 + 845','1120 + 930','425 + 510'],
    prompt:t('Порівняй два порядки записів.', 'Compare the two record orders.'),
    correct: fields => fields.first.valueAsNumber === 91 && fields.second.valueAsNumber === 34,
    retry:t('Яка коробка першою доповнила попередню до 20 кг? Яка з двох восьмикілограмових чекала довше?', 'Which box first completed 20 kg? Which of the two 8 kg boxes waited longer?'),
    success:t('✓ Іспит складено. №91 і №34 вирушили до появи другої коробки на 10 кг.', '✓ Exam passed. Boxes 91 and 34 left before the second 10 kg box arrived.')
  });
}
