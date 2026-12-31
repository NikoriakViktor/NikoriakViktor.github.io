import { mountExercise } from './exam-editor.js';

export function program(source, check) {
  return `# seaborn-plotly-exam
import matplotlib.pyplot as plt
import pandas as pd
import numpy as np
import seaborn as sns
import plotly.express as px
import io, base64, json, contextlib

# Each list is one week of visits at a market.
samples = [
    {"A":[[40],[42,42,42]], "B":[[60,60,60],[62]]},
    {"East":[[3,4,23],[5,6],[7]], "West":[[10],[2,8,8],[11,12]]},
    {"K":[[0,0],[0]], "M":[[11],[9,10]], "L":[[6],[2,2,9]]},
    {"X":[[1.25,1.5],[2.75,3]], "Y":[[5,5],[4,4]]}
]
def matches(a,b):
    return a is not None and len(a)==len(b) and np.allclose(a,b,rtol=0,atol=1e-7)

def inspect_report(df, ax, fig):
    pooled = df.groupby("week").price.mean()
    if len(ax.lines)!=1 or ax.collections:
        return "pool"
    line = ax.lines[0]
    x,y = line.get_xydata().T
    if (not matches(x, pooled.index) or not matches(y, pooled.values)
        or not line.get_visible() or line.get_linestyle()=="None" or not ax.axison):
        return "pool"
    if not hasattr(fig,"data") or len(fig.data)!=df.market.nunique():
        return "groups"
    traces = {tr.name:tr for tr in fig.data}
    for market, group in df.groupby("market"):
        tr = traces.get(market)
        if (tr is None or tr.type!="scatter" or "lines" not in (tr.mode or "")
            or tr.visible in (False, "legendonly")):
            return "groups"
        stats = group.groupby("week").price.agg(["mean","size"])
        if not matches(tr.x,stats.index) or not matches(tr.y,stats["mean"]):
            return "means"
        if (tr.customdata is None or np.ndim(tr.customdata)!=2 or not np.shape(tr.customdata)[1]
            or not matches(np.asarray(tr.customdata)[:,0],stats["size"])
            or "%{customdata[0]" not in (tr.hovertemplate or "")):
            return "hover"
    return "ok"

_nk_chart = ""
results, preview = [], []
with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    scope = dict(sns=sns,px=px,pd=pd)
    exec(compile(${JSON.stringify(source)}, "markets", "exec"), scope)
    for sample in samples[:${check ? 'None' : '1'}]:
        rows = [(week,m,v) for m,weeks in sample.items()
                for week,visits in enumerate(weeks,1) for v in visits]
        df = pd.DataFrame(rows, columns=["week","market","price"]).sample(frac=1,random_state=7).reset_index(drop=True)
        original = df.copy()
        canvas, ax = plt.subplots(figsize=(5,3),layout="constrained")
        try:
            fig = scope["compare"](df,ax)
            results.append(inspect_report(original,ax,fig) if df.equals(original) else "input")
            if len(results)==1:
                ax.set_xticks(sorted(original.week.unique()))
                buf = io.BytesIO()
                canvas.savefig(buf,format="png",dpi=100)
                _nk_chart = base64.b64encode(buf.getvalue()).decode("ascii")
                if hasattr(fig,"to_json") and hasattr(fig,"data"):
                    preview = json.loads(fig.to_json())["data"]
        finally:
            plt.close("all")
json.dumps([results,preview])
`;
}

// Keep learner-provided traces inside an opaque frame. No generated HTML is injected.
function drawPlot(frame, traces, labels) {
  frame.onload = () => frame.contentWindow.postMessage({traces,labels}, '*');
  frame.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' https://cdn.plot.ly/plotly-basic-2.35.2.min.js; style-src 'unsafe-inline'">
    <div id="plot"></div>
    <script src="https://cdn.plot.ly/plotly-basic-2.35.2.min.js"></script>
    <script>
    addEventListener('message', ({source,data}) => {
      if (source !== parent) return;
      const plot = document.getElementById('plot');
      plot.textContent = data.labels[2];
      if (!window.Plotly) return;
      plot.textContent = '';
      Plotly.newPlot(plot, data.traces, {
        height:290,margin:{l:52,r:18,t:12,b:50},legend:{orientation:'h',y:1.2},
        xaxis:{title:data.labels[0],dtick:1},yaxis:{title:data.labels[1]}
      },{responsive:true,displayModeBar:false});
    },{once:true});
    </script>`;
  frame.hidden = false;
}

export function mountExam(root, execute, reset, el) {
  const t = (uk,en) => root.lang === 'en' ? en : uk;
  const image = el('img','','sx-chart');
  const frame = el('iframe','','sx-chart');
  frame.setAttribute('sandbox','allow-scripts');
  frame.title = t('Plotly · Середні за ринками','Plotly · Market means');
  image.alt = t('Seaborn · Середня за всіма візитами','Seaborn · Mean over all visits');
  const labels = t(['Тиждень','Ціна, грн','Plotly не завантажився. Перевір з’єднання.'],
    ['Week','Price, UAH','Could not load Plotly. Check your connection.']);
  const hints = {
    pool:t('Яку вагу має кожен візит у Seaborn? Потрібна одна лінія середніх за тижнями з errorbar=None.',
      'How much weight does each visit get? Draw one Seaborn line of weekly means with errorbar=None.'),
    groups:t('Поверни з Plotly окрему лінію для кожного ринку.','Return a separate Plotly line for each market.'),
    means:t('Перевір середні для кожної пари ринок–тиждень і порядок тижнів.',
      'Check each market-week mean and the order of weeks.'),
    hover:t('Скільки візитів стоїть за точкою? Покажи n через hover_data=["n"].',
      'How many visits does each point represent? Show n via hover_data=["n"].'),
    input:t('Залиш df без змін.','Keep df unchanged.')
  };
  function clearPreview() {
    image.hidden = frame.hidden = true;
    image.removeAttribute('src');
    frame.onload = null;
    frame.removeAttribute('srcdoc');
  }
  clearPreview();
  function report(raw,grading,chart) {
    const [rows,traces] = JSON.parse(raw.trim().split('\n').pop());
    if (chart?.startsWith('iVBOR')) {
      image.src = 'data:image/png;base64,' + chart;
      image.hidden = false;
    }
    if (traces.length) drawPlot(frame,traces,labels);
    if (!grading) return t('Наведи на точки. Скільки візитів припадає на ринок A?', 'Hover over the points. How many visits are from market A?');
    const names = t(['Хліб','Три тижні','Три ринки й нулі','Дробові ціни'],
      ['Bread','Three weeks','Three markets and zeros','Fractional prices']);
    const score = rows.filter(r=>r==='ok').length;
    root.querySelector('.sx-found').hidden = score !== names.length;
    return [score+' / '+names.length,...rows.map((r,i)=>r==='ok'?'✓ '+names[i]:'× '+names[i]+' · '+hints[r])].join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, program, report, clearPreview, key:'nikoriak.exam.v1/seaborn',
    sample:'compare(df, ax)',label:t('Редактор двох графіків','Two-chart editor'),
    starter:`def compare(df, ax):
    sns.lineplot(data=df, x="week", y="price", estimator="median",
                 errorbar=None, marker="o", ax=ax)
    ax.set(xlabel="${labels[0]}", ylabel="${labels[1]}")
    summary = (df.groupby(["market", "week"], as_index=False)
               .agg(price=("price", "max"), n=("price", "size")))
    return px.line(summary, x="week", y="price", color="market",
                   markers=True)`,
    choices:t(['Так','Ні','Поки невідомо'],['Yes','No','Too early to tell']),
    prompt:t('Розгорнімо записи Тараса.','Let’s open Taras’s notes.'),
    correct:f=>f.fixed.valueAsNumber===52 && f.median.valueAsNumber===42 && f.reason.value==='mix',
    retry:t('Дай ринкам рівну вагу. Для медіани впорядкуй п’ять цін. Згадай, куди Тарас їздив частіше.',
      'Weight the markets equally. Sort the five prices for the median. Where did Taras go more often?'),
    success:t('✓ Іспит складено. За однакових ваг середня зросла з 50 до 52 грн.',
      '✓ Passed. With equal weights the mean rose from 50 to 52 UAH.')
  });
  root.querySelector('.sx-editor .lab-tools').after(image,frame);
}
