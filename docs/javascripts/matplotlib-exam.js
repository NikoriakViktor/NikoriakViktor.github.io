import { mountExercise } from './exam-editor.js';

export function program(source, check, english = false) {
  return `
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import io, base64, json, contextlib

_nk_chart = ""
cases = [
    ("${english ? 'Mon Tue Wed Thu Fri' : 'Пн Вт Ср Чт Пт'}", [58, 60, None, 64, 63]),
    ("A B C D", [None, 0, float("nan"), 8.25]),
    ("30 31 01 02 03 04", [15, None, None, 19.75, 20, None]),
    ("A B C", [None, 71, None]),
    ("X Y Z", [0, 1.55, 0]),
    ("A B", [None, float("nan")])
]
def inspect_chart(ax, days, prices):
    if len(ax.lines) != 1 or ax.collections or len(ax.figure.axes) != 1:
        return "line"
    line = ax.lines[0]
    x, y = line.get_xydata().T
    ticks = ax.get_xticks()
    if ([t.get_text() for t in ax.get_xticklabels()] != days
        or len(x) != len(days) or not np.array_equal(x, ticks)
        or not np.all(np.diff(x) > 0)):
        return "days"
    expected = np.array(prices, dtype=float)
    if not np.array_equal(y, expected, equal_nan=True):
        return "prices"
    if (not line.get_visible() or line.get_alpha() == 0 or line.get_linestyle() == "None"
        or line.get_linewidth() <= 0 or line.get_drawstyle() != "default"
        or line.get_marker() in (None, "None", "", " ") or line.get_markersize() <= 0
        or line.get_markevery() is not None):
        return "markers"
    if ax.get_xlim()[0] > x.min() or ax.get_xlim()[1] < x.max():
        return "edges"
    if (not ax.axison or not ax.get_visible() or not ax.yaxis.get_visible()
        or not ax.xaxis.get_visible() or ax.get_xscale() != "linear" or ax.get_yscale() != "linear"
        or np.any(y < ax.get_ylim()[0]) or np.any(y > ax.get_ylim()[1])):
        return "limits"
    if (not any(ax.get_title(loc=loc).strip() for loc in ("left","center","right"))
        or not ax.get_xlabel().strip() or not any(u in ax.get_ylabel().lower() for u in ("грн","uah"))):
        return "labels"
    return "ok"

results = []
with contextlib.redirect_stdout(None), contextlib.redirect_stderr(None):
    scope = {"plt": plt, "np": np}
    exec(compile(${JSON.stringify(source)}, "chart", "exec"), scope)
    for labels, values in cases[:${check ? 6 : 1}]:
        days, prices = labels.split(), values.copy()
        fig, ax = plt.subplots(figsize=(6.4, 3.6), layout="constrained")
        try:
            scope["draw_prices"](ax, days, prices)
            if not results:
                buf = io.BytesIO()
                fig.savefig(buf, format="png", dpi=100)
                _nk_chart = base64.b64encode(buf.getvalue()).decode("ascii")
            results.append("inputs" if days != labels.split() or prices != values
                           else inspect_chart(ax, labels.split(), values))
        finally:
            plt.close("all")
json.dumps(results)
`;
}

export function mountExam(root, execute, reset, el) {
  const english = root.lang === 'en';
  const t = (uk,en) => english ? en : uk;
  const preview = el('img', '', 'sx-chart');
  preview.hidden = true;
  preview.alt = t('Твій графік цін за п’ять днів','Your five-day price chart');
  const hints = {
    line: t('Побудуй одну лінію на переданій області ax.', 'Draw one line on the supplied ax.'),
    days: t('Чи кожен день має своє місце й підпис у даних лінії? Збережи порядок днів.', 'Does every day have a position and a label in the line data? Keep the original order.'),
    prices: t('Порівняй ціни по днях. Де був справжній нуль, а де вимір пропущено?', 'Compare prices day by day. Which zeros were measured and which days are missing?'),
    markers: t('Чи видно окрему ціну без сусідів і пряму між сусідніми вимірами?', 'Can you see an isolated price and the straight line between adjacent measurements?'),
    edges: t('Що буде, якщо ціни немає в перший або останній день? Залиш ax.set_xticks(range(len(days)), days) після plot.', 'What if the first or last price is missing? Keep ax.set_xticks(range(len(days)), days) after plot.'),
    limits: t('Перевір видимість осей, лінійні шкали та межі графіка.', 'Check axis visibility, linear scales and plot limits.'),
    labels: t('Перевір заголовок і підписи обох осей. У чому вимірюється ціна?', 'Check the title and both axis labels. What is the unit of price?'),
    inputs: t('Залиш обидва вхідні списки без змін.', 'Leave both input lists unchanged.')
  };
  const cases = t(['Тиждень','Нуль і NaN','Кілька пропусків','Один вимір','Повний ряд','Жодного виміру'],
    ['Week','Zero and NaN','Repeated gaps','Isolated price','Complete series','No observations']);
  function report(raw, grading, chart) {
    // Matplotlib may announce the font cache on the first run.
    const results = JSON.parse(raw.trim().split("\n").pop());
    if (!chart?.startsWith('iVBOR')) return t('Спробуй менший графік.', 'Try a smaller figure.');
    preview.src = 'data:image/png;base64,' + chart;
    preview.hidden = false;
    if (!grading) return t('Яку ціну видно в середу?', 'What price can you read on Wednesday?');
    const score = results.filter(r => r === 'ok').length;
    root.querySelector('.sx-found').hidden = score !== cases.length;
    return [score + ' / ' + cases.length, ...results.map((r,i) =>
      r === 'ok' ? '✓ ' + cases[i] : '× ' + cases[i] + ' · ' + hints[r])].join('\n');
  }
  mountExercise(root, execute, reset, el, {
    t, key:'nikoriak.exam.v1/matplotlib', sample:'draw_prices(ax, days, prices)',
    program:(source,check) => program(source,check,english), report,
    clearPreview() { preview.hidden = true; preview.removeAttribute('src'); },
    label:t('Редактор графіка','Chart editor'),
    starter:`def draw_prices(ax, days, prices):
    keep = [i for i, p in enumerate(prices) if p is not None]
    ax.plot(keep, [prices[i] for i in keep], marker="o")
    ax.set_xticks(range(len(days)), days)
    ax.set_title("${t('Житній хліб','Rye bread')}")
    ax.set_xlabel("${t('День','Day')}")
    ax.set_ylabel("${t('Ціна, грн','Price, UAH')}")`,
    choices:[60,62,64].map(n => n + t(' грн',' UAH')).concat(t('Невідомо','Unknown')),
    prompt:t('А що записано в блокноті?', 'What is in the notebook?'),
    correct:f => f.points.valueAsNumber === 4 && f.segments.valueAsNumber === 2 && f.rain.value === 'na',
    retry:t('Познач кожен вимір, навіть нуль. З’єднай лише сусідні дні з вимірами.', 'Mark every observation, including zero. Connect only adjacent days with observations.'),
    success:t('✓ Іспит складено. У п’ятницю було сухо. Про середу даних немає.', '✓ Passed. Friday was dry. Wednesday is unknown.')
  });
  root.querySelector('.sx-editor .lab-tools').after(preview);
}
