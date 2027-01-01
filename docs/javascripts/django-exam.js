import { mountBookExam } from './book-exam.js';

export function program(source, grading) {
  return `import contextlib, copy, json
from itertools import islice

def same(a,b):
    if type(a) is not type(b):
        return False
    if isinstance(a,dict):
        return a.keys()==b.keys() and all(same(a[k],v) for k,v in b.items())
    if isinstance(a,(tuple,list)):
        return len(a)==len(b) and all(same(i,j) for i,j in zip(a,b))
    return a==b

def evaluate(fn,args,want):
    values=copy.deepcopy(args)
    try:
        actual=fn(*values)
    except ValueError:
        return "ok" if want is None and same(args,values) else "ValueError"
    except Exception as error:
        return type(error).__name__
    if not same(args,values):
        return "mutation"
    if want is None:
        return "validation"
    return "ok" if same(actual,want) else "answer"

def cases():
    rows = [{"id": i, "owner_id": owner, "archived": flag}
            for i, owner, flag in [(1,7,False),(2,9,False),(3,7,False),(4,7,True)]]
    yield (rows,7), [3,1]
    yield (rows,9), [2]
    yield ([],7), []
    for user in [7,9,11,None]:
        for mask in range(16):
            batch = [dict(row, archived=bool(mask & (1 << i)), title="Tea")
                     for i,row in enumerate(rows)]
            want = [n["id"] for n in reversed(batch) if n["owner_id"] == user and not n["archived"]]
            yield (batch[2:] + batch[:2], user), want
    yield ([{"id": 15, "owner_id": None, "archived": False}],None), []
    yield ([{"id": 12, "owner_id": 42, "archived": False}],42), [12]
with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    ns={}
    exec(compile(${JSON.stringify(source)}, "exam", "exec"),ns)
    results=[]
    shown = 0
    for args,want in islice(cases(), None if ${grading ? 'True' : 'False'} else 3):
        status = evaluate(ns["inbox"],args,want)
        preview = len(results) < 3 or (status != "ok" and shown < 3)
        shown += status != "ok"
        results.append([args if preview else [], status])
json.dumps(results)`;
}

export function mountExam(root, execute, reset, el) {
  mountBookExam(root, execute, reset, el, {
    program,
    sample: "inbox(notes, 7) → [3, 1]",
    starter: `def inbox(notes, user_id):
    return [n["id"] for n in notes if not n["archived"]]`,
    choices: ["1","2","3"],
    answers: [1,0]
  });
}
