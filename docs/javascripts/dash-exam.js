import { mountExercise } from './exam-editor.js';

export const starter = `@callback(
    Output("count", "children"),
    Output("calls", "data"),
    Output("map", "figure"),
    Input("zone", "value"),
    State("records", "data")
)
def update(zone, rows):
    pending = [r for r in rows if not r["confirmed"]]
    visible = [r for r in pending
               if zone == "All" or r["zone"] == zone]
    pins = pending[:len(visible)]
    return len(visible), visible, make_map(pins)`;

// The same Plotly figure factory works with a real dcc.Graph.
export const factory = `def make_map(rows):
    return {"data":[dict(type="scattergeo",mode="markers+text",
                         text=[str(r["id"]) for r in rows],
                         lat=[r["lat"] for r in rows],lon=[r["lon"] for r in rows],
                         textposition="top center",marker=dict(size=12,color="#087866"))],
            "layout":{"geo":{"resolution":50,"projection":{"type":"mercator"},
                             "lataxis":{"range":[44,53]},"lonaxis":{"range":[21,41]},
                             "showland":True,"landcolor":"#ecf1f8","showcountries":True},
                      "margin":dict(l=0,r=0,t=0,b=0)}}`;

export function program(source,grading) {
  return `import contextlib, copy, json
${factory}

def Output(name,prop): return ("out",name,prop)
def Input(name,prop): return ("in",name,prop)
def State(name,prop): return ("state",name,prop)
outputs = (Output("count","children"), Output("calls","data"), Output("map","figure"))
inputs = (Input("zone","value"), Input("records","data"))
registered = []
def callback(*deps):
    def bind(fn):
        registered.append((deps,fn))
        return fn
    return bind

before = [dict(id=i,zone=z,lat=y,lon=x,confirmed=c) for i,z,y,x,c in [
    (41,"N",50.7,26.2,False),(42,"N",51.2,31.4,False),(51,"S",46.8,30.8,False),
    (52,"S",47.6,35.1,False),(53,"S",48.3,32.2,True)]]
after = copy.deepcopy(before)
after[2]["confirmed"] = True
other = [dict(before[3],id=76),dict(before[0],id=17),dict(before[2],id=63)]
cases = [(z,rows) for rows in (before,after) for z in ("All","N","S")]
cases += [("All",[]),("S",[before[4]]),("N",[before[2]]),("S",other)]

def evaluate(fn,zone,rows):
    original = copy.deepcopy(rows)
    expected = [r for r in rows if not r["confirmed"] and zone in ("All",r["zone"])]
    value = fn(zone,rows)
    if not isinstance(value,(list,tuple)) or len(value)!=3:
        return "shape", None
    count,table,fig = value
    if type(count)!=int or not isinstance(table,list) or not isinstance(fig,dict):
        return "shape", None
    if not all(isinstance(r,dict) for r in table):
        return "shape", None
    # Preview only trusted fields from the submitted figure.
    data = fig.get("data")
    if not isinstance(data,list) or len(data)!=1 or not isinstance(data[0],dict):
        return "map", None
    trace = data[0]
    points = [trace.get(k) for k in ("text","lat","lon")]
    if not all(isinstance(a,list) for a in points) or len(set(map(len,points)))!=1:
        return "map", None
    pins = [dict(id=i,lat=y,lon=x) for i,y,x in zip(*points)
            if str(i).isdigit() and isinstance(x,(int,float)) and isinstance(y,(int,float))]
    preview = [count,[[r.get("id"),r.get("zone")] for r in table],make_map(pins)]
    if rows!=original: return "input",preview
    if count!=len(expected): return "count",preview
    if table!=expected: return "table",preview
    if fig!=make_map(expected): return "map",preview
    return "ok",preview

checks, previews = [], []
with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    scope = dict(callback=callback,Input=Input,Output=Output,State=State,make_map=make_map)
    exec(compile(${JSON.stringify(source)}, "dispatch", "exec"),scope)
    if len(registered)==1 and registered[0][0] in (outputs+inputs,outputs+(inputs[0],State("records","data"))):
        deps,fn = registered[0]
        live = deps == outputs+inputs
        for zone,rows in cases[:${grading ? 'None' : '6'}]:
            check,preview = evaluate(fn,zone,copy.deepcopy(rows))
            checks.append(check)
            if len(previews)<6: previews.append(preview)
        checks.append("ok" if live else "trigger")
json.dumps([checks,previews],default=str)
`;
}

// Draw the figure in an isolated frame, with numeric IDs as a text fallback.
function initMap(frame,failed) {
  frame.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' https://cdn.plot.ly/plotly-geo-2.35.2.min.js; connect-src https://cdn.plot.ly/world_50m.json; style-src 'unsafe-inline'">
  <style>body{margin:0}#plot{height:286px}</style><div id="plot"></div>
  <script src="https://cdn.plot.ly/plotly-geo-2.35.2.min.js"></script>
  <script>
  const plot=document.getElementById('plot');
  let queue=Promise.resolve();
  addEventListener('message',({source,data})=>{
    if(source!==parent) return;
    queue=queue.then(()=>Plotly.react(plot,data.data,data.layout,
      {responsive:true,displayModeBar:false,topojsonURL:'https://cdn.plot.ly/'}))
      .catch(()=>{plot.textContent=${JSON.stringify(failed)};});
  });
  </script>`;
}

export function mountExam(root,execute,reset,el) {
  const t = (uk,en) => root.lang==='en'?en:uk;
  const hints = {
    shape:t('Поверни число, список словників і фігуру.', 'Return a number, a list of dictionaries and a figure.'),
    input:t('Не змінюй вхідні записи.', 'Leave the source records intact.'),
    count:t('Які рядки рахує лічильник?', 'Which rows does the counter count?'),
    table:t('Перевір зону, підтвердження та порядок рядків.', 'Check zone, confirmation and row order.'),
    map:t('Зістав коди й координати точок із рядками таблиці. Передай цей список у make_map.',
      'Match pin IDs and coordinates to the table. Pass that list to make_map.'),
    trigger:t('Що запустить callback, якщо змінилися тільки дані? State читається під час виклику.',
      'What triggers the callback when only the data change? State is read at call time.')
  };
  const names = t(['Усі','Північ','Південь','Після · усі','Після · N','Після · S','Порожній реєстр',
    'Усі підтвердили','Без збігів','Нові коди','Оновлення записів'],
    ['All','North','South','After · all','After · N','After · S','Empty register',
      'All confirmed','No matches','New IDs','Record updates']);
  const panel = el('div','','sx-panel');
  const select = el('select');
  for (const z of ['All','N','S']) select.append(new Option(z,z));
  select.value = 'S';
  const filter = el('label',t('Зона','Zone'));
  filter.append(select);
  const toggle = el('input');
  toggle.type = 'checkbox';
  const call = el('label');
  call.append(toggle,document.createTextNode(t('51 підтвердила','51 confirmed')));
  const view = el('div');
  view.setAttribute('aria-live','polite');
  const frame = el('iframe');
  frame.setAttribute('sandbox','allow-scripts');
  frame.title = t('Навчальна карта громад','Practice community map');
  panel.append(filter,call,view,frame);
  let states,live,current,ready=false,snapshot;
  function send() {
    if (ready && current) frame.contentWindow.postMessage(current,'*');
  }
  frame.onload = () => { ready=true; send(); };
  function draw() {
    const state = states[select.selectedIndex + (snapshot ? 3 : 0)];
    view.replaceChildren();
    current = null;
    frame.hidden = !state;
    if (!state) { view.textContent = hints.shape; return; }
    const [count,rows,fig] = state;
    view.append(el('strong',t('Дзвінків · ','Calls · ')+count));
    const table = el('table');
    table.createTHead().insertRow().append(el('th','id'),el('th',t('Зона','Zone')));
    const body = table.createTBody();
    for (const cells of rows) {
      const row = body.insertRow();
      for (const cell of cells) row.insertCell().textContent = String(cell);
    }
    view.append(table,el('small',t('Коди на карті · ','Map IDs · ')+(fig.data[0].text.join(', ')||'—')));
    if (!live && snapshot!==toggle.checked) view.append(el('p',hints.trigger));
    current = fig;
    if (!frame.hasAttribute('srcdoc')) {
      ready=false;
      initMap(frame,t('Карта недоступна. Коди наведено вище.', 'Map unavailable. IDs are listed above.'));
    } else send();
  }
  select.onchange = () => { snapshot=toggle.checked; draw(); };
  toggle.onchange = () => { if (live) snapshot=toggle.checked; draw(); };
  function clearPreview() {
    panel.hidden=true;
    current=states=null;
    view.replaceChildren();
  }
  clearPreview();
  function report(raw,grading) {
    const [checks,previews] = JSON.parse(raw);
    if (!checks.length) return t('Перевір декоратор і порядок трьох Output та двох Input.',
      'Check the decorator and the order of the three Outputs and two Inputs.');
    states=previews;
    live=checks.at(-1)==='ok';
    snapshot=toggle.checked;
    panel.hidden=false;
    draw();
    if (!grading) return t('Звір коди для S. Познач підтвердження 51.', 'Compare IDs in S. Confirm 51.');
    const score=checks.filter(c=>c==='ok').length;
    root.querySelector('.sx-found').hidden=score!==names.length;
    return [score+' / '+names.length,...checks.map((c,i)=>c==='ok'?'✓ '+names[i]:'× '+names[i]+' · '+hints[c])].join('\n');
  }
  mountExercise(root,execute,reset,el,{
    t,program,report,clearPreview,starter,key:'nikoriak.exam.v1/dash',sample:'Dash · update(zone, rows)',
    label:t('Редактор callback','Callback editor'),
    choices:t(['Так','Ні','Треба звірити коди'],['Yes','No','Check the IDs first']),
    prompt:t('Тарас натиснув на першу точку.', 'Taras tapped the first pin.'),
    correct:f=>f.count.valueAsNumber===1 && f.pin.value==='72' && f.event.value==='input',
    retry:t('Викресли підтверджених і громади іншої зони. Що запустить оновлення без зміни зони?',
      'Cross off confirmed records and other zones. What triggers an update without a zone change?'),
    success:t('✓ Іспит складено. На карті й у таблиці залишився код 72.', '✓ Passed. Only ID 72 remains in both views.')
  });
  root.querySelector('.sx-editor .lab-tools').after(panel);
}
