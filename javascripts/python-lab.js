// A sandboxed opaque-origin frame owns the worker. Python cannot read the
// parent document, cookies or reading progress. No Python runs on page load.
(() => {
  const cdn = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
  function workerMain() {
    let python;
    self.onmessage = async ({data: {code, stdin, base}}) => {
      try {
        if (!python) {
          importScripts(base + 'pyodide.js');
          python = await loadPyodide({indexURL: base});
        }
        const packages = [...code.matchAll(/^\s*(?:from|import)\s+(numpy|pandas)\b/gm)].map(m => m[1]);
        if (packages.length) await python.loadPackage([...new Set(packages)]);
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
        let result, error = '';
        try {
          result = await python.runPythonAsync(code);
          python.runPython("__import__('sys').stdout.flush()");
          if (result !== undefined) output += String(result);
        } catch (e) {
          error = String(e.message || e).replace(/^[\s\S]*?(?=  File "<exec>"|  File "<console>")/, '').slice(-2400);
        } finally {
          result?.destroy?.();
        }
        postMessage({stage:'done', output:output.slice(0,12000), truncated:output.length > 12000, error});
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
  function finish(message, error = false) {
    clearTimeout(timer);
    if (!active) return;
    active.output.textContent = message;
    active.output.classList.toggle('lab-error', error);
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
        finish(text.trimEnd() || t('Виконано без виводу.', 'Completed without output.'), Boolean(data.error));
      }
    };
    const target = frame;
    target.onload = () => {
      if (frame === target) target.contentWindow.postMessage('(' + workerMain.toString() + ')()', '*', [channel.port2]);
    };
    target.srcdoc = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' 'unsafe-eval' ${cdn}; worker-src blob:; connect-src ${cdn}"><script>(${bridge.toString()})()</script>`;
    document.body.append(target);
  }

  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    if (tag === 'button') node.type = 'button';
    return node;
  }

  function editor(container, original) {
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
    container.append(area,inputs,toolbar,output,note);
    run.onclick = () => {
      output.hidden = false;
      if (active) {
        output.textContent = t('Дочекайся виконання іншої клітинки.', 'Wait for the other cell to finish.');
        return;
      }
      active = {run,stop,output};
      run.disabled = true;
      stop.hidden = false;
      output.classList.remove('lab-error');
      output.textContent = t('Готую Python…','Preparing Python…');
      timer = setTimeout(() => reset(failed()), 90000);
      try {
        if (!port) start();
        port.postMessage({code:area.value,stdin:input.value,base:cdn});
      } catch { reset(failed()); }
    };
    area.onkeydown = e => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); run.click(); }
    };
    stop.onclick = () => reset();
    clear.onclick = () => {
      reset();
      output.hidden = false;
      output.textContent = t('Змінні сторінки очищено.', 'Page variables cleared.');
    };
    restore.onclick = () => {
      if (active?.output === output) reset();
      area.value = original;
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
    const book = /^\/(python-fundamentals|data-science-visualization|notes_chat_app|news_hub|python-architecture-patterns)\//.test(location.pathname);
    if (!book && !/\/python-story\/$/.test(location.pathname)) return;
    for (const pre of article.querySelectorAll('.highlight > pre, pre > code.language-python')) {
      const block = pre.closest('.highlight') || pre.closest('pre');
      const code = pre.textContent.trimEnd();
      if (block.dataset.labAttached || !code || code.length > 4500 || block.closest('.jp-OutputArea, .jp-OutputArea-output') ||
          !(block.matches('.hl-python,.language-python') || pre.matches('.language-python') ||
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
    const toggle = el('button', t('Спробувати Python','Try Python'),'lab-toggle');
    const content = el('div','','lab-editor');
    content.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    toggle.onclick = () => {
      content.hidden = !content.hidden;
      toggle.setAttribute('aria-expanded', String(!content.hidden));
      toggle.textContent = content.hidden ? t('Спробувати Python','Try Python') : t('Згорнути редактор','Close editor');
      if (!content.childElementCount) editor(content,code);
    };
    panel.append(toggle,content);
    anchor.after(panel);
  }
  window.addEventListener('pagehide', () => reset());
  if (window.document$?.subscribe) window.document$.subscribe(mount);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',mount);
  else mount();
})();
