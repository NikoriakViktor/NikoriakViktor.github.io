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
    rows = [{"id": i, "published": i not in (7,8)} for i in range(9,2,-1)]
    for offset in (0,2,4,5,8):
        for limit in (2,1,20):
            yield (rows, offset, limit), {"total":5, "ids":[9,6,5,4,3][offset:offset+limit]}
    yield ([],0,1), {"total":0, "ids":[]}
    yield ([{"id":2,"published":False}],0,1), {"total":0, "ids":[]}
    yield ([{"id":23,"published":True}],0,1), {"total":1, "ids":[23]}
    for offset,limit in [(-1,5),(0,0),(0,21),(True,1),(0,True),(1.0,2),(0,"1"),(None,1),(0,2.0)]:
        yield (rows,offset,limit), None
with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    ns={}
    exec(compile(${JSON.stringify(source)}, "exam", "exec"),ns)
    results=[]
    shown = 0
    for args,want in islice(cases(), None if ${grading ? 'True' : 'False'} else 3):
        status = evaluate(ns["page"],args,want)
        preview = len(results) < 3 or (status != "ok" and shown < 3)
        shown += status != "ok"
        results.append([args if preview else [], status])
json.dumps(results)`;
}

export function mountExam(root, execute, reset, el) {
  mountBookExam(root, execute, reset, el, {
    program,
    sample: "page(rows, 2, 2) → {\"total\": 5, \"ids\": [5, 4]}",
    starter: `def page(rows, offset, limit):
    batch = rows[offset:offset + limit]
    ids = [row["id"] for row in batch if row["published"]]
    return {"total": len(ids), "ids": ids}`,
    choices: ["7, 6","6","5, 4"],
    answers: [2,1]
  });
}
