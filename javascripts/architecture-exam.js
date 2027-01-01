import { mountBookExam } from './book-exam.js';

export function program(source, grading) {
  return `import contextlib, copy, json
from itertools import islice

def cases():
    for order in [{"id":7,"qty":2},{"id":3,"qty":1}]:
        for fail in ("none","reserve","add","commit"):
            yield (order,fail), None

def evaluate(fn,args,want):
    order,fail=args
    calls=[]
    problem=(ValueError if order["id"]==7 else RuntimeError)(fail)
    def step(name):
        calls.append(name)
        if name==fail:
            raise problem
    class Trial:
        def add(self,value):
            step("add" if value==order else "wrong order")
        def reserve(self,value):
            step("reserve" if value==order else "wrong order")
        def commit(self):
            step("commit")
        def rollback(self):
            step("rollback")
    steps=["add","reserve","commit"]
    expected=steps if fail=="none" else steps[:steps.index(fail)+1]+["rollback"]
    caught=result=None
    value=copy.deepcopy(order)
    try:
        result=fn(Trial(),value)
    except Exception as exc:
        caught=exc
    if value!=order:
        return "mutation"
    if calls!=expected:
        return "sequence"
    if fail=="none":
        return "ok" if caught is None and result is True else "success"
    return "ok" if caught is problem else "raise"

with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    ns={}
    exec(compile(${JSON.stringify(source)}, "exam", "exec"),ns)
    results=[]
    shown = 0
    for args,want in islice(cases(), None if ${grading ? 'True' : 'False'} else 3):
        status = evaluate(ns["place_order"],args,want)
        preview = len(results) < 3 or (status != "ok" and shown < 3)
        shown += status != "ok"
        results.append([args if preview else [], status])
json.dumps(results)`;
}

export function mountExam(root, execute, reset, el) {
  mountBookExam(root, execute, reset, el, {
    program,
    sample: "add → reserve → commit | add → reserve → rollback",
    starter: `def place_order(uow, order):
    uow.add(order)
    uow.commit()
    uow.reserve(order)
    return True`,
    choices: ["0","1","2"],
    answers: [0,2]
  });
}
