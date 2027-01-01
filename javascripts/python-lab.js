// A sandboxed opaque-origin frame owns the worker. Python cannot read the
// parent document, cookies or reading progress. No Python runs on page load.
(() => {
  const cdn = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
  function workerMain() {
    let python, visualsReady;
    self.onmessage = async ({data: {code, stdin, base}}) => {
      try {
        if (!python) {
          importScripts(base + 'pyodide.js');
          python = await loadPyodide({indexURL: base});
        }
        const packages = [...code.matchAll(/^\s*(?:from|import)\s+(numpy|pandas|matplotlib|sqlite3|duckdb)\b/gm)].map(m => m[1]);
        if (packages.length) await python.loadPackage([...new Set(packages)]);
        if (!visualsReady && code.startsWith('# seaborn-plotly-exam')) {
          await python.loadPackage([
            'https://files.pythonhosted.org/packages/83/11/00d3c3dfc25ad54e731d91449895a79e4bf2384dc3ac01809010ba88f6d5/seaborn-0.13.2-py3-none-any.whl',
            'https://files.pythonhosted.org/packages/b6/cb/b86984bed139586d01532a587464b5805f12e397594f19f931c4c2fbfa61/tenacity-9.0.0-py3-none-any.whl',
            'https://files.pythonhosted.org/packages/e5/ae/580600f441f6fc05218bd6c9d5794f4aef072a7d9093b291f1c50a9db8bc/plotly-5.24.1-py3-none-any.whl'
          ]);
          await python.runPythonAsync("import matplotlib; matplotlib.use('Agg')\nimport seaborn, plotly.express");
          visualsReady = true;
        }
        postMessage({stage:'running'});
        const lines = stdin ? stdin.split('\n') : [];
        python.setStdin({stdin: () => lines.shift()});
        let output = '';
        const write = bytes => {
          if (output.length < 12000) output += new TextDecoder().decode(bytes);
          return bytes.length;
        };
        python.setStdout({write});
        python.setStderr({write});
        let result, chart, error = '';
        try {
          result = await python.runPythonAsync(code);
          if (packages.includes('matplotlib')) {
            const png = python.globals.get('_nk_chart');
            if (typeof png === 'string' && png.length <= 600000) chart = png;
            python.globals.delete('_nk_chart');
          }
          python.runPython("__import__('sys').stdout.flush()");
          if (result !== undefined) output += String(result);
        } catch (e) {
          error = String(e.message || e).replace(/^[\s\S]*?(?=  File "<exec>"|  File "<console>")/, '').slice(-2400);
        } finally {
          result?.destroy?.();
        }
        postMessage({stage:'done', chart, output:output.slice(0,12000), truncated:output.length > 12000, error});
      } catch (e) {
        postMessage({stage:'failed'});
      }
    };
  }

  function bridge() {
    window.addEventListener('message', event => {
      if (event.source !== parent || !event.ports[0]) return;
      const port = event.ports[0];
      const url = URL.createObjectURL(new Blob([event.data], {type:'text/javascript'}));
      const worker = new Worker(url);
      worker.onmessage = msg => port.postMessage(msg.data);
      worker.onerror = () => port.postMessage({stage:'failed'});
      port.onmessage = msg => worker.postMessage(msg.data);
    }, {once:true});
  }

  let frame, port, active, timer;
  const english = () => location.pathname.split('/').includes('en');
  const t = (uk, en) => english() ? en : uk;
  const failed = () => t('Не вдалося завантажити Python або пакет. Перевір інтернет і спробуй ще раз.',
    'Python or a package could not load. Check your connection and try again.');
  function finish(message, error = false, result, chart) {
    clearTimeout(timer);
    if (!active) return;
    active.output.textContent = message;
    active.output.classList.toggle('lab-error', error);
    active.complete(result, chart);
    active.run.disabled = false;
    active.stop.hidden = true;
    active = null;
  }
  function reset(message) {
    finish(message || t('Сеанс завершено. Змінні очищено.', 'Session ended. Variables cleared.'));
    port?.close();
    frame?.remove();
    frame = port = null;
  }
  function start() {
    frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'Pyodide';
    frame.setAttribute('sandbox', 'allow-scripts');
    const channel = new MessageChannel();
    port = channel.port1;
    port.onmessage = ({data}) => {
      if (!active || !data) return;
      if (data.stage === 'failed') return reset(failed());
      if (data.stage === 'running') {
        active.output.textContent = t('Виконую…','Running…');
        clearTimeout(timer);
        timer = setTimeout(() => reset(t('Ліміт 15 секунд. Сеанс завершено.', '15 second limit reached. Session ended.')),15000);
      }
      if (data.stage === 'done') {
        const text = String(data.output || '') + (data.truncated ? '\n…' : '') +
          (data.error ? '\n' + String(data.error) : '');
        finish(text.trimEnd() || t('Виконано без виводу.', 'Completed without output.'), Boolean(data.error), data.error || data.truncated ? undefined : text, data.chart);
      }
    };
    const target = frame;
    target.onload = () => {
      if (frame === target) target.contentWindow.postMessage('(' + workerMain.toString() + ')()', '*', [channel.port2]);
    };
    target.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' 'unsafe-eval' ${cdn}; worker-src blob:; connect-src ${cdn}${document.getElementById('seaborn-exam') ? ' https://files.pythonhosted.org/packages/' : ''}"><script>(${bridge.toString()})()</script>`;
    document.body.append(target);
  }

  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    if (tag === 'button') node.type = 'button';
    return node;
  }

  const terms = [
    ["variable", "Змінна", "Variable", "Змінна в Python — це ім’я, яке позначає об’єкт. Присвоєння може пов’язати це ім’я з іншим об’єктом.", "A Python variable is a name bound to an object. Assignment can bind that name to a different object."],
    ["object", "Об’єкт", "Object", "Об’єкт у Python має тип, значення й ідентичність. Два списки можуть мати рівні значення й залишатися окремими об’єктами.", "A Python object has a type, a value and an identity. Two lists can hold equal values and still be distinct objects."],
    ["reference", "Посилання на об’єкт", "Object reference", "Посилання на об’єкт дає доступ до нього. Коли два імені позначають один список, зміни його вмісту видно через обидва імені.", "An object reference gives access to an object. When two names refer to the same list, changes to its contents are visible through both."],
    ["iterator", "Ітератор", "Iterator", "Ітератор видає елементи по черзі через next(). Коли він вичерпаний, наступний виклик next() без запасного значення викликає StopIteration.", "An iterator supplies one item per next() call. Once exhausted, it raises StopIteration on another next() call without a default."],
    ["decorator", "Декоратор", "Decorator", "Декоратор функції отримує функцію й повертає значення, яке Python прив’язує до її імені. Часто це функція з додатковою поведінкою.", "A function decorator receives a function and returns the value Python binds to its name. Often this is a wrapper with extra behaviour."],
    ["coroutine", "Корутина", "Coroutine", "Виклик функції async def без yield створює об’єкт корутини. Через await можна дочекатися результату й дати іншим задачам час на виконання, якщо корутина призупиниться.", "Calling an async def function without yield creates a coroutine object. Awaiting it lets you obtain its result and allows other tasks to run if it suspends."],
    ["dataframe", "DataFrame у pandas", "pandas DataFrame", "DataFrame — двовимірна таблиця pandas із підписаними рядками та стовпцями. Стовпці можуть мати різні типи даних.", "A DataFrame is a two-dimensional pandas table with labelled rows and columns. Columns can have different data types."],
    ["statistical-significance", "Статистична значущість", "Statistical significance", "Статистична значущість означає, що за правилами обраного тесту p-значення не перевищує заздалегідь заданий рівень α. Розмір ефекту оцінюють окремо.", "Statistical significance means the p-value meets the chosen test’s predeclared threshold α (here p ≤ α). Effect size is a separate question."]
  ];
  function glossary(article) {
    const used = new Set();
    const pattern = /(?<![\p{L}\p{N}_])(?:змінн(?:а|у|ої|ою|і|их|ими)|variables?|об[’'ʼ]єкт(?:и|а|ом|ів)?|objects?|посилання на об[’'ʼ]єкт|object references?|ітератор(?:а|и|ів|ом)?|iterators?|декоратор(?:а|и|ів|ом)?|decorators?|корутин(?:а|у|и|ою)?|coroutines?|dataframes?|статистичн(?:а значущість|ої значущості)|statistical significance)(?![\p{L}\p{N}_])/giu;
    const prefixes = [/^(змін|var)/i,/^(об|object$|objects$)/i,/^(пос|object ref)/i,/^(ітер|iter)/i,/^(дек|dec)/i,/^(кор|cor)/i,/^data/i,/^стат|^stat/i];
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const p = walker.currentNode.parentElement;
      if (p.closest('p,li,td') && !p.closest('a,button,code,pre,script,style,textarea,summary,.jp-OutputArea,.highlight,.nk-lab,nav,h1,h2,h3,h4,h5,h6')) nodes.push(walker.currentNode);
    }
    for (const node of nodes) {
      const s = node.data;
      let offset = 0;
      const fragment = document.createDocumentFragment();
      for (const match of s.matchAll(pattern)) {
        const i = prefixes.findIndex(re => re.test(match[0]));
        if (i < 0 || used.has(i)) continue;
        used.add(i);
        const [slug, uk, en, def, translation] = terms[i];
        const link = el('button',match[0],'nk-term');
        link.setAttribute('aria-haspopup','dialog');
        link.onclick = () => {
          const dialog = el('dialog','','nk-definition');
          dialog.setAttribute('aria-label',t(uk,en));
          const close = el('button',t('Закрити','Close'));
          close.onclick = () => dialog.close();
          dialog.onclose = () => dialog.remove();
          const more = el('a',t('Перевірити на прикладі','Try an example'));
          more.href = t('/','/en/') + 'glossary/' + slug + '/';
          dialog.append(el('strong',t(uk,en)),el('p',t(def,translation)),more,close);
          article.append(dialog);
          dialog.showModal();
        };
        fragment.append(s.slice(offset,match.index),link);
        offset = match.index + match[0].length;
      }
      if (offset) {
        fragment.append(s.slice(offset));
        node.replaceWith(fragment);
      }
    }
  }

  function question(code) {
    const last = code.trim().split('\n').pop().trim();
    switch (last) {
      case 'print(report)':
        if (!code.includes('orders.clear()')) return;
        return [['[80, 120, 50]', '[]', 'None'], t('Скільки списків створено до clear()? Спробуй orders = [].','How many lists existed before clear()? Try orders = [].')];
      case 'print(sum(paid), len(paid), average)':
      case 'print(revenue, completed, average)':
        return [['130 3 43.33','250 3 83.33','130 2 65.0'],t('Які чеки потрапили в знаменник? Додай оплачену покупку за 0 грн.','Which receipts entered the denominator? Add a paid purchase of 0 UAH.')];
      case 'print(pairs["change"].mean())':
      case 'print(sum(changes) / len(changes) if changes else None)':
        return [['10.0 → 0.0','10.0 → 10.0','0.0 → 10.0'],t('Яких ринків немає в одному з місяців? Зміни лише ціну на Вокзальному.','Which markets are missing in one month? Change only the Station price.'),true];
      case 'print(label, box)':
        return [['9 9','7 9','7 7'],t('У якому рядку ім’я label отримало значення? Перенеси цей рядок нижче.','When was label assigned? Move that line down.')];
      case 'print(daily["Mon"])':
        return [['130','80','50'],t('Скільки ключів у daily? Надрукуй словник після кожного запису.','How many keys does daily have? Print it after each assignment.')];
      case 'print(len(cups), len(set(cups)))':
        return [['2 1','2 2','1 1'],t('Що рахує множина? Заміни другий чай на каву.','What does the set count? Replace the second tea with coffee.')];
      case 'print(sum(tickets), sum(tickets))':
        return [['130 130','130 0','0 130'],t('Що залишилося після першого проходу? Заміни генератор на список.','What remains after the first pass? Replace the generator with a list.')];
      case 'print(prices.iloc[0], prices.loc["Lviv"])':
        return [['59 42','42 42','42 59'],t('Де позиція, а де мітка? Поміняй місцями назви міст.','Which lookup uses position and which uses a label? Swap the city names.')];
      case 'print(int(g.size().iloc[0]), int(g.count().iloc[0]))':
        return [['3 2','2 2','3 3'],t('Тарас прийшов, але ціни немає. Що зміниться, якщо записати 0?','Taras visited but found no price. What changes if you enter 0?')];
    }
  }

  function prediction(container, area, original, quiz) {
    const group = el('fieldset','','lab-guess');
    const feedback = el('div');
    feedback.setAttribute('role','status');
    const [choices, hint, pair] = quiz || [];
    group.append(el('legend',pair ? t('Перше й останнє числа виводу?','First and last numbers in the output?') :
      t('Що побачиш після запуску?','What will you see when it runs?')));
    const guess = el('input');
    guess.placeholder = t('Твій прогноз (необов’язково)','Your prediction (optional)');
    guess.setAttribute('aria-label',guess.placeholder);
    const options = el('div','','lab-tools');
    for (const value of choices || []) {
      const button = el('button',value);
      button.setAttribute('aria-pressed','false');
      button.onclick = () => {
        const selected = button.getAttribute('aria-pressed') === 'true';
        for (const b of options.children) b.setAttribute('aria-pressed',String(!selected && b === button));
        feedback.textContent = '';
      };
      options.append(button);
    }
    group.append(options,guess);
    container.prepend(group);
    const refresh = () => {
      feedback.textContent = guess.value = '';
      options.hidden = !quiz || area.value !== original;
      guess.hidden = !options.hidden;
      for (const b of options.children) b.setAttribute('aria-pressed','false');
    };
    area.addEventListener('input',refresh);
    guess.oninput = () => { feedback.textContent = ''; };
    refresh();
    function begin() {
      feedback.textContent = '';
      group.disabled = true;
      const selected = options.querySelector('[aria-pressed=true]')?.textContent;
      const expected = guess.hidden ? selected : guess.value.trim();
      const guided = guess.hidden;
      const source = area.value;
      return result => {
        group.disabled = false;
        if (result === undefined || area.value !== source) return;
        if (!guided) {
          if (expected) feedback.textContent = t('Твій прогноз — ','Your prediction was ') + expected + t('. Що збіглося з виводом?', '. What matched the output?');
          return;
        }
        const lines = result.trim().split('\n');
        const actual = pair ? lines[0] + ' → ' + lines.at(-1) : result.trim();
        if (!choices.includes(actual)) return;
        feedback.textContent = (expected ? (expected === actual ? t('Збіглося. ','It matched. ') :
          t('Твій прогноз — ','You predicted ') + expected + t(', отримано ', ', got ') + actual + '. ') : '') + hint;
      };
    }
    return {begin, refresh, feedback};
  }

  function execute(job,code,stdin) {
    const {run,stop,output} = job;
    active = job;
    run.disabled = true;
    stop.hidden = false;
    output.classList.remove('lab-error');
    output.textContent = t('Готую Python…','Preparing Python…');
    timer = setTimeout(() => reset(failed()), 90000);
    try {
      if (!port) start();
      port.postMessage({code,stdin,base:cdn});
    } catch { reset(failed()); }
  }

  function editor(container, original, quiz) {
    const area = el('textarea');
    area.value = original;
    area.spellcheck = false;
    area.autocapitalize = 'off';
    area.setAttribute('autocorrect','off');
    area.setAttribute('aria-label',t('Код Python','Python code'));
    area.rows = Math.min(16, Math.max(4, original.split('\n').length + 1));
    const input = el('textarea');
    input.rows = 2;
    input.placeholder = t('Для input() — одна відповідь у рядку', 'For input() — one answer per line');
    input.setAttribute('aria-label', input.placeholder);
    const inputs = el('details');
    inputs.open = /\binput\s*\(/.test(original);
    inputs.append(el('summary',t('Вхідні дані','Input')),input);
    const toolbar = el('div', '', 'lab-tools');
    const run = el('button',t('▶ Запустити','▶ Run'),'lab-run');
    const stop = el('button',t('Зупинити','Stop'));
    const restore = el('button',t('Початковий код','Restore code'));
    const clear = el('button',t('Новий сеанс','New session'));
    const output = el('pre');
    output.setAttribute('role','status');
    output.setAttribute('aria-label', t('Результат','Output'));
    output.hidden = stop.hidden = true;
    const note = el('small',t('Зміни код і передбач результат. Запущені клітинки цієї сторінки мають спільні змінні. Перший запуск завантажить Python з CDN. Для файлів книги використовуй Colab.',
      'Edit the code and predict the result. Cells you run on this page share variables. The first run loads Python from a CDN. Use Colab for book data files.'));
    toolbar.append(run,stop,restore,clear);
    const task = prediction(container,area,original,quiz);
    container.append(area,inputs,toolbar,output,task.feedback,note);
    run.onclick = () => {
      output.hidden = false;
      if (active) {
        output.textContent = t('Дочекайся виконання іншої клітинки.', 'Wait for the other cell to finish.');
        return;
      }
      execute({run,stop,output,complete:task.begin()},area.value,input.value);
    };
    area.onkeydown = e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run.click(); }
    };
    stop.onclick = () => reset();
    clear.onclick = () => {
      reset();
      task.refresh();
      output.hidden = false;
      output.textContent = t('Змінні сторінки очищено.', 'Page variables cleared.');
    };
    restore.onclick = () => {
      if (active?.output === output) reset();
      area.value = original;
      task.refresh();
      area.scrollTop = 0;
      input.value = '';
      output.hidden = true;
      area.setSelectionRange(0,0);
      area.focus();
    };
    area.focus({preventScroll:true});
  }

  function mount() {
    const article = document.querySelector('.md-content__inner');
    if (!article || article.dataset.labReady) return;
    reset();
    article.dataset.labReady = '1';
    const exam = article.querySelector('#shift-exam, #delivery-exam, #report-exam, #order-exam, #voucher-exam, #async-exam, #pandas-exam, #matplotlib-exam, #seaborn-exam, #sql-exam, #duckdb-exam, #streamlit-exam, #dash-exam, #ethics-exam, #briefing-exam, #django-exam, #fastapi-exam, #architecture-exam');
    if (exam) {
      import('/javascripts/' + exam.id + '.js').then(module => {
        if (exam.isConnected) module.mountExam(exam,execute,reset,el);
      }).catch(() => {
        exam.querySelector('.sx-load').textContent = t('Не вдалося завантажити іспит. Онови сторінку.', 'Could not load the exam. Refresh the page.');
      });
      return;
    }
    if (article.querySelector('.book-exercises')) {
      for (const pre of article.querySelectorAll('.book-exercises pre > code.language-python')) {
        attach(pre.parentElement, pre.textContent.trimEnd());
      }
      return;
    }
    const book = /^\/(python-fundamentals|data-science-visualization|notes_chat_app|news_hub|python-architecture-patterns)\//.test(location.pathname);
    const story = /\/python-story\/$/.test(location.pathname);
    if (!book && !story && !/\/glossary\//.test(location.pathname)) return;
    if (book || story) glossary(article);
    for (const pre of article.querySelectorAll('.highlight > pre, pre > code.language-python')) {
      const block = pre.closest('.highlight') || pre.closest('pre');
      const code = pre.textContent.trimEnd();
      if (block.dataset.labAttached || !code || code.length > 4500 || block.closest('.jp-OutputArea, .jp-OutputArea-output') ||
          !(location.pathname.includes("/glossary/") || block.matches('.hl-python,.language-python') || pre.matches('.language-python') ||
            /^(?:print\(|from \w+ import |def \w+\(|class \w+[(:]|import (?:pandas|numpy)\b)/m.test(code))) continue;
      if (/^\s*(?:[%!]|>>>|\.\.\. |from (?:django|fastapi|sqlalchemy|streamlit|dash|flask|matplotlib|plotly|seaborn|pydantic|requests|duckdb|subprocess|multiprocessing)\b|import (?:django|fastapi|sqlalchemy|multiprocessing|subprocess|requests|streamlit|plotly|matplotlib|seaborn|duckdb)\b)|pip install|pd\.read_\w+\s*\(|\b(?:subprocess|requests)\./m.test(code)) continue;
      block.dataset.labAttached = 'true';
      attach(block.closest('.jp-CodeCell') || block, code);
    }
    // A chapter about a framework may have no standalone Python snippets.
    if (book && !article.querySelector('.nk-lab')) {
      const slot = el('div');
      article.append(slot);
      attach(slot, t('print("Привіт, Python!")', 'print("Hello, Python!")'));
    }
  }

  function attach(anchor, code) {
    const panel = el('div','','nk-lab');
    const quiz = question(code);
    const label = quiz ? t('Передбач результат і перевір','Predict and check') : t('Спробувати Python','Try Python');
    const toggle = el('button',label,'lab-toggle');
    const content = el('div','','lab-editor');
    content.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    toggle.onclick = () => {
      content.hidden = !content.hidden;
      toggle.setAttribute('aria-expanded', String(!content.hidden));
      toggle.textContent = content.hidden ? label : t('Згорнути редактор','Close editor');
      if (!content.childElementCount) editor(content,code,quiz);
    };
    panel.append(toggle,content);
    anchor.after(panel);
  }
  window.addEventListener('pagehide', () => reset());
  if (window.document$?.subscribe) window.document$.subscribe(mount);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount);
  else mount();
})();
