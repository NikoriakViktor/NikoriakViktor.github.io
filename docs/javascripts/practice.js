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
    memory.set(id, value);
    if (!persistent) return;
    try {
      if (value) localStorage.setItem(prefix + id, '1');
      else localStorage.removeItem(prefix + id);
    } catch { persistent = false; }
  }

  const normalise = s => s.toLowerCase().replace(/['’ʼ]/g, '').replace(/[_/-]/g, ' ');
  let sync = () => {};
  function init() {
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
