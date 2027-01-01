// One key per topic, shared across translations and isolated from other site data.
(() => {
  const prefix = 'nikoriak.practice.v1/';
  const memory = new Map();
  let persistent = true;
  try {
    localStorage.setItem(prefix + 'probe', '1');
    localStorage.removeItem(prefix + 'probe');
  } catch { persistent = false; }

  function read(id) {
    if (persistent) {
      try { return localStorage.getItem(prefix + id) === '1'; }
      catch { persistent = false; }
    }
    return memory.get(id) || false;
  }

  function save(id, value) {
    if (value) window.dispatchEvent(new CustomEvent('nk:practice', {detail:id}));
    memory.set(id, value);
    if (!persistent) return;
    try {
      if (value) localStorage.setItem(prefix + id, '1');
      else localStorage.removeItem(prefix + id);
    } catch { persistent = false; }
  }

  const normalise = s => s.toLowerCase().replace(/['’ʼ]/g, '').replace(/[_/-]/g, ' ');
  let sync = () => {};
  function mountMap(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';
    const t = (uk, en) => root.lang === 'uk' ? uk : en;
    const summary = root.querySelector('.km-summary');
    const bar = summary.querySelector('progress');
    const next = summary.querySelector('a');
    const stages = [...root.querySelectorAll('.km-stage')].map(stage => {
      const link = stage.querySelector('.km-read');
      const key = 'nikoriak.reading.v1/read/' + link.pathname.replace('/en/', '/').slice(1,-1);
      const state = document.createElement('label');
      const toggle = document.createElement('input');
      toggle.type = 'checkbox';
      toggle.setAttribute('aria-label', t('Прочитано · ', 'Read · ') + link.textContent);
      const caption = document.createElement('span');
      state.append(toggle, caption);
      toggle.onchange = () => {
        memory.set(key, toggle.checked);
        if (persistent) {
          try {
            if (toggle.checked) localStorage.setItem(key, '1');
            else localStorage.removeItem(key);
          } catch { persistent = false; }
        }
        update();
      };
      state.className = 'km-state';
      link.after(state);
      const tasks = [...stage.querySelectorAll('li[data-id]')].map(row => {
        const link = row.querySelector('a');
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.setAttribute('aria-label', t('Виконано · ', 'Completed · ') + link.textContent);
        row.prepend(box);
        box.onchange = () => {
          save(row.dataset.id, box.checked);
          update();
        };
        return {box, link, id:row.dataset.id};
      });
      const exam = stage.querySelector('.km-exam');
      const examStatus = document.createElement('span');
      examStatus.className = 'km-state';
      exam?.after(examStatus);
      return {stage, link, key, toggle, caption, tasks, exam, examStatus};

    });
    function update() {
      if (!root.isConnected) return;
      let exams = 0, passed = 0;
      let first, chapters = 0, completed = 0, total = 0, finished = 0;
      for (const {stage, link, key, toggle, caption, tasks, exam, examStatus} of stages) {
        let marked = memory.get(key) || false;
        if (persistent) {
          try { marked = localStorage.getItem(key) === '1'; }
          catch { persistent = false; }
        }
        toggle.checked = marked;
        caption.textContent = marked ? t('✓ Прочитано','✓ Read') : t('До читання','To read');
        if (marked) chapters++;
        else first ||= link;
        let done = 0;
        for (const task of tasks) {
          task.box.checked = read(task.id);
          if (task.box.checked) done++;
          else first ||= task.link;
        }
        total += tasks.length;
        completed += done;
        let needsExam = false;
        if (exam) {
          exams++;
          needsExam = true;
          try { needsExam = localStorage.getItem('nikoriak.exam.v1/' + exam.dataset.exam) !== '1'; }
          catch { persistent = false; }
          if (!needsExam) passed++;
          examStatus.textContent = needsExam ? t('До проходження','To take') : t('✓ Складено','✓ Passed');
        }
        if (needsExam) first ||= exam;
        const complete = marked && done === tasks.length && !needsExam;
        if (complete) finished++;
        stage.classList.toggle('km-done', complete);
        stage.classList.toggle('km-current', stage.contains(first || null));
        const counter = stage.querySelector('summary span');
        if (counter) counter.textContent = done + ' / ' + tasks.length;
      }
      bar.max = total + stages.length + exams;
      bar.value = chapters + completed + passed;
      summary.querySelector('strong').textContent =
        t('Теми ', 'Topics ') + finished + '/' + stages.length +
        (total || exams ? t(' · Розділи ', ' · Chapters ') + chapters + '/' + stages.length : '') +
        (total ? (root.dataset.exercises ? t(' · Вправи ', ' · Exercises ') : t(' · Ноутбуки ', ' · Notebooks ')) + completed + '/' + total : '') +
        (exams ? t(' · Іспити ', ' · Exams ') + passed + '/' + exams : '');
      next.textContent = first ? t('Далі → ', 'Next → ') + first.textContent :
        t('Маршрут завершено! Обрати іншу книгу', 'Route complete! Choose another book');
      next.href = first?.href || t('/knowledge-map/', '/en/knowledge-map/');
      summary.querySelector('small').textContent = persistent ?
        t('Позначай прочитані розділи на карті. Обидві мови мають спільний прогрес у цьому браузері.',
          'Mark chapters as read on the map. Both languages share progress in this browser.') :
        t('Сховище недоступне. Позначки тимчасові.', 'Storage unavailable. Marks are temporary.');
      summary.hidden = false;
    }
    sync = update;
    update();
  }
  function followOldMapLink() {
    const id = location.hash.slice(1);
    if (!id) return;
    for (const card of document.querySelectorAll('#km-books a[data-anchors]')) {
      if (card.dataset.anchors.split(' ').includes(id)) {
        location.replace(card.href + location.hash);
        return;
      }
    }
  }
  window.addEventListener('hashchange', followOldMapLink);
  function init() {
    followOldMapLink();
    const practice = document.querySelector('.book-exercises');
    if (practice) {
      const boxes = [...practice.querySelectorAll('input[data-exercise]')];
      sync = () => {
        for (const box of boxes) box.checked = read(box.dataset.exercise);
      };
      for (const box of boxes) {
        box.disabled = false;
        box.onchange = () => save(box.dataset.exercise, box.checked);
      }
      sync();
      return;
    }
    const map = document.getElementById('knowledge-map');
    if (map) return mountMap(map);
    const root = document.getElementById('practice-catalog');
    if (!root || root.querySelector('.pc-tools')) return;
    const t = (uk, en) => root.lang === 'uk' ? uk : en;
    const panel = document.createElement('div');
    panel.className = 'pc-tools';
    panel.innerHTML = `
      <div class="pc-fields">
        <label>${t('Пошук','Search')}<input type="search" placeholder="${t('Цикли, pandas, SQL…','Loops, pandas, SQL…')}"></label>
        <label>${t('Книга','Book')}<select name="book">
          <option value="">${t('Обидві книги','Both books')}</option>
          <option value="python-fundamentals">${t('Основи Python','Python Fundamentals')}</option>
          <option value="data-science-visualization">${t('Data Science і візуалізація','Data Science and Visualisation')}</option>
        </select></label>
        <label>${t('Складність','Difficulty')}<select name="level">
          <option value="">${t('Усі рівні','All levels')}</option>
          <option value="1">${t('Базовий','Beginner')}</option>
          <option value="2">${t('Середній','Intermediate')}</option>
          <option value="3">${t('Просунутий','Advanced')}</option>
        </select></label>
        <label>${t('Прогрес','Progress')}<select name="status">
          <option value="">${t('Усі теми','All topics')}</option>
          <option value="todo">${t('Ще не виконано','Remaining')}</option>
          <option value="done">${t('Виконано','Completed')}</option>
        </select></label>
      </div>
      <div class="pc-line"><span role="status"></span>
        <button type="button">${t('Скинути фільтри','Reset filters')}</button></div>
      <progress aria-label="${t('Загальний прогрес','Overall progress')}"></progress>
      <small></small>`;
    root.querySelector('.pc-stats').after(panel);
    const search = panel.querySelector('input');
    const [book, level, status] = panel.querySelectorAll('select');
    const progress = panel.querySelector('progress');
    const sections = [...root.querySelectorAll('section')];
    const rows = [...root.querySelectorAll('li[data-id]')].map(row => {
      const { id } = row.dataset;
      const title = row.querySelector('.pc-name').textContent;
      const topic = row.closest('section').querySelector('h2').textContent;
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      const done = t('Виконано','Completed');
      box.setAttribute('aria-label', done + ' — ' + title);
      label.append(box, done);
      row.querySelector('.pc-actions').append(label);
      box.addEventListener('change', () => {
        save(id, box.checked);
        update();
        if (row.hidden) status.focus();
      });
      return { row, id, box, text: normalise(title + ' ' + topic + ' ' + id) };
    });
    progress.max = rows.length;
    function update() {
      const words = normalise(search.value).trim().split(/\s+/);
      let completed = 0, found = 0;
      for (const {row, id, box, text} of rows) {
        if (box.checked) completed++;
        row.classList.toggle('pc-done', box.checked);
        row.hidden = Boolean((book.value && !id.startsWith(book.value + '/')) ||
          (level.value && row.dataset.level !== level.value) ||
          (status.value && box.checked !== (status.value === 'done')) ||
          !words.every(w => text.includes(w)));
        if (!row.hidden) found++;
      }
      for (const group of sections) group.hidden = !group.querySelector('li:not([hidden])');
      progress.value = completed;
      panel.querySelector('[role=status]').textContent =
        (found ? t('Знайдено ','Found ') + found : t('Нічого не знайдено','No matches')) +
        ' · ' + t('Виконано загалом ','Completed overall ') + completed + ' / ' + rows.length;
      panel.querySelector('small').textContent = persistent
        ? t('Позначай пройдені теми вручну. Прогрес спільний для обох мов у цьому браузері.',
            'Mark topics manually. Both languages share progress in this browser.')
        : t('Сховище недоступне. Позначки тимчасові.', 'Storage unavailable. Marks are temporary.');
    }
    search.addEventListener('input', update);
    panel.addEventListener('change', update);
    panel.querySelector('button').addEventListener('click', () => {
      search.value = book.value = level.value = status.value = '';
      update();
      search.focus();
    });
    sync = () => {
      if (!root.isConnected) return;
      for (const {id, box} of rows) box.checked = read(id);
      update();
    };
    sync();
  }
  window.addEventListener('storage', () => sync());
  window.addEventListener('pageshow', () => sync());
  if (window.document$?.subscribe) window.document$.subscribe(init);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
