import { mountExercise } from './exam-editor.js';

// A small test double records the supported calls on each fresh Python run.
// Preview controls switch between the six recorded runs of the learner's code.
export function program(source,grading) {
  return `import json, contextlib, copy

class Panel:
    def __init__(self, zone):
        self.zone = zone
        self.controls, self.metrics, self.tables, self.messages = [], [], [], []
    def selectbox(self,label,options):
        self.controls.append((label,list(options)))
        return self.zone
    def metric(self,label,value):
        self.metrics.append((label,value))
    def dataframe(self,data):
        self.tables.append(copy.deepcopy(data))
    def info(self,body):
        self.messages.append(body)

def label_ok(value):
    return isinstance(value,str) and bool(value.strip())

def grade(st, rows, original):
    if original != rows:
        return "input"
    if (len(st.controls)!=1 or not label_ok(st.controls[0][0])
        or st.controls[0][1]!=["All","N","S"]):
        return "filter"
    expected = [r for r in original if not r["confirmed"] and st.zone in ("All",r["zone"])]
    if (len(st.metrics)!=1 or not label_ok(st.metrics[0][0])
        or type(st.metrics[0][1]) is not int or st.metrics[0][1]!=len(expected)):
        return "count"
    if not expected:
        if st.tables or len(st.messages)!=1 or not label_ok(st.messages[0]):
            return "empty"
    elif st.messages or st.tables!=[expected]:
        return "rows"
    return "ok"

before = [(21,"N",False),(22,"S",False),(23,"S",False),(24,"N",True)]
after = [(21,"N",True),*before[1:]]
cases = [(data,z) for data in (before,after) for z in ("All","N","S")]
cases += [([], "All"), ([(5,"S",True),(7,"N",True)], "All"),
          ([(91,"N",False),(12,"S",True),(8,"N",False)], "N")]
checks, previews = [], []
compiled = compile(${JSON.stringify(source)}, "dashboard", "exec")
with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    for data,zone in cases[:${grading ? 'None' : '6'}]:
        rows = [dict(id=i,zone=z,confirmed=c) for i,z,c in data]
        original = copy.deepcopy(rows)
        panel = Panel(zone)
        scope = {}
        exec(compiled,scope)
        scope["dashboard"](panel,rows)
        checks.append(grade(panel,rows,original))
        if len(previews)<6:
            previews.append(dict(control=panel.controls[:1],metric=panel.metrics[:1],
                                 table=panel.tables[:1],info=panel.messages[:1]))
json.dumps([checks,previews],default=str)
`;
}

export function mountExam(root,execute,reset,el) {
  const t = (uk,en) => root.lang === 'en' ? en : uk;
  const names = t(['До · усі','До · N','До · S','Після · усі','Після · N','Після · S',
    'Порожній реєстр','Усі підтвердили','Інший порядок'],
    ['Before · all','Before · N','Before · S','After · all','After · N','After · S',
    'Empty register','Everyone confirmed','Different order']);
  const hints = {
    filter:t('Залиш один підписаний selectbox з All, N, S.', 'Keep one labelled selectbox with All, N, S.'),
    count:t('Які рядки рахує metric? Звір число зі списком для обраної зони.',
      'Which rows does metric count? Compare it with the selected zone’s list.'),
    rows:t('Покажи лише непідтверджені записи обраної зони в початковому порядку.',
      'Show only unconfirmed records in the selected zone, in original order.'),
    empty:t('Коли список порожній, покажи info замість таблиці.',
      'When the list is empty, show info instead of a table.'),
    input:t('Не змінюй rows.', 'Keep rows unchanged.')
  };
  const panel = el('div','','sx-panel');
  const select = el('select');
  for (const zone of ['All','N','S']) select.append(new Option(zone,zone));
  const title = el('span');
  const filter = el('label');
  filter.append(title,select);
  const toggle = el('input');
  toggle.type = 'checkbox';
  const call = el('label');
  call.append(toggle,document.createTextNode(t('Громада 21 підтвердила','Community 21 confirmed')));
  const view = el('div');
  view.setAttribute('aria-live','polite');
  panel.append(filter,call,view);
  let previews;
  function draw() {
    const data = previews[select.selectedIndex + (toggle.checked ? 3 : 0)];
    title.textContent = data.control[0]?.[0] || t('Зона','Zone');
    view.replaceChildren();
    for (const [label,value] of data.metric) view.append(el('strong',label+' · '+value));
    for (const msg of data.info) view.append(el('p',String(msg)));
    for (const records of data.table) {
      if (!Array.isArray(records)) continue;
      const table = el('table');
      const fields = ['id','zone','confirmed'];
      const head = table.createTHead().insertRow();
      for (const key of fields) head.append(el('th',key));
      const body = table.createTBody();
      for (const record of records) {
        const row = body.insertRow();
        for (const key of fields) row.insertCell().textContent = String(record?.[key] ?? '—');
      }
      view.append(table);
    }
  }
  toggle.onchange = select.onchange = draw;
  function clearPreview() {
    panel.hidden = true;
    previews = null;
    view.replaceChildren();
  }
  clearPreview();
  function report(raw,grading) {
    const [checks,states] = JSON.parse(raw);
    previews = states;
    panel.hidden = false;
    draw();
    if (!grading) return t('Вибери N і познач підтвердження. Чи узгоджуються число й таблиця?',
      'Choose N and tick the confirmation. Do the count and table agree?');
    const score = checks.filter(c=>c==='ok').length;
    root.querySelector('.sx-found').hidden = score !== names.length;
    return [score+' / '+names.length,...checks.map((c,i)=>
      c==='ok'?'✓ '+names[i]:'× '+names[i]+' · '+hints[c])].join('\n');
  }
  mountExercise(root,execute,reset,el,{
    t,program,report,clearPreview,key:'nikoriak.exam.v1/streamlit',
    sample:'dashboard(st, rows)',label:t('Редактор панелі','Dashboard editor'),
    starter:`def dashboard(st, rows):
    zone = st.selectbox("${t('Зона','Zone')}", ["All", "N", "S"])
    pending = [r for r in rows if not r["confirmed"]]
    visible = [r for r in pending
               if zone == "All" or r["zone"] == zone]
    st.metric("${t('Залишилося дзвінків','Calls left')}", len(pending))
    st.dataframe(visible)`,
    choices:t(['0 дзвінків','1 дзвінок','3 дзвінки'],['0 calls','1 call','3 calls']),
    prompt:t('Марта Петрівна вже обрала N.', 'Marta Petrivna has selected N.'),
    correct:f=>f.south.valueAsNumber===0 && f.allzones.valueAsNumber===1 && f.nextStep.value==='north',
    retry:t('Віднови список після дзвінка. Що видно в S, а що покаже All?',
      'Rebuild the list after the call. What is visible in S and what will All show?'),
    success:t('✓ Іспит складено. У S дзвінків немає, у N залишився один.',
      '✓ Passed. No calls remain in S, but one remains in N.')
  });
  root.querySelector('.sx-editor .lab-tools').after(panel);
}
