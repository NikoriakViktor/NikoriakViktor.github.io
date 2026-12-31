// One same-origin reader for the library and the five independent book sites.
(() => {
  // Shared by nikoriak.dev and the independently published books.
  if (location.origin === 'https://nikoriak.dev') {
    import('/javascripts/analytics.js').catch(() => {}); // optional, including with content blockers
  }
  const books = new Map([
    ['python-fundamentals', ['Основи Python', 'Python Fundamentals']],
    ['data-science-visualization', ['Data Science і візуалізація', 'Data Science and Visualisation']],
    ['notes_chat_app', ['Django · Notes Chat App', 'Django · Notes Chat App']],
    ['news_hub', ['FastAPI · News Hub', 'FastAPI · News Hub']],
    ['python-architecture-patterns', ['Архітектура і патерни на Python', 'Python Architecture and Patterns']]
  ]);
  const prefix = 'nikoriak.reading.v1/';
  const maps = new Map();
  const fallback = new Map();
  let temporary = false;
  let refresh = () => {};

  function get(key) {
    if (!temporary) {
      try { return localStorage.getItem(prefix + key); }
      catch { temporary = true; }
    }
    return fallback.get(key);
  }

  function put(key, value) {
    fallback.set(key, value);
    if (temporary) return;
    try {
      if (value === null) localStorage.removeItem(prefix + key);
      else localStorage.setItem(prefix + key, value);
    } catch { temporary = true; }
  }

  // Keep the exact URL for resuming, but use one completion key per translated pair.
  function chapter(path) {
    if (typeof path !== 'string' || !path.startsWith('/') || /[?#\\]/.test(path)) return;
    const [, book, ...rest] = path.split('/');
    if (!books.has(book)) return;
    const en = rest[0] === 'en';
    if (en) rest.shift();
    const slug = rest.join('/').replace(/(?:index\.html)?\/?$/, '');
    if (!slug || /(^|\/)\.{1,2}(\/|$)/.test(slug) ||
        /^(practice|reference|interactive|labs|assets|search|glossary|learning_path)(\/|$)|^(404|index)(\.html)?$|\.xml$/i.test(slug)) return;
    return { book, en, slug, path, key: 'read/' + book + '/' + slug };
  }

  function bookmark(book) {
    try {
      const mark = JSON.parse(get('last/' + book));
      if (mark && chapter(mark.path)?.book === book && typeof mark.title === 'string' &&
          Number.isFinite(mark.time)) return mark;
    } catch { /* Ignore an obsolete or invalid entry in this book only. */ }
  }

  // Fundamentals has a single bilingual sitemap. Other books use one per locale.
  function chapters(book, en) {
    const base = '/' + book + (en && book !== 'python-fundamentals' ? '/en/' : '/');
    if (!maps.has(base)) {
      maps.set(base, fetch(base + 'sitemap.xml').then(async response => {
        if (!response.ok) throw Error('sitemap');
        const xml = new DOMParser().parseFromString(await response.text(), 'application/xml');
        return Array.from(xml.getElementsByTagName('loc'), node =>
          chapter(new URL(node.textContent.trim(), location.origin).pathname)).filter(Boolean);
      }).catch(() => []));
    }
    return maps.get(base).then(items => items.filter(item => item.book === book && item.en === en));
  }

  function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }

  function mount() {
    const article = document.querySelector('.md-content__inner');
    if (!article) return;
    const current = chapter(location.pathname);
    const home = /^\/(en\/)?$/.test(location.pathname);
    const library = /^\/(en\/)?books\/$/.test(location.pathname);
    const intro = location.pathname.split('/')[1];
    const cover = books.has(intro) && ['/' + intro + '/', '/' + intro + '/en/'].includes(location.pathname);
    if (!current && !home && !library && !cover) return;
    if (article.querySelector('.nk-reading')) return;
    const heading = article.querySelector('h1');
    if (!heading || /\/404(\.html)?\/?$/.test(location.pathname)) return;
    const en = current?.en ?? location.pathname.split('/').includes('en');
    const t = (uk, english) => en ? english : uk;
    const box = element('section', '', 'nk-reading');
    if (home) box.classList.add('nk-reading--home','band','band-top');
    box.setAttribute('aria-label', t('Прогрес читання', 'Reading progress'));
    if (current) {
      const title = heading.cloneNode(true);
      title.querySelectorAll('.headerlink').forEach(link => link.remove());
      put('last/' + current.book, JSON.stringify({
        path: current.path, title: title.textContent.trim() || document.title, time: Date.now()
      }));
      (article.querySelector('.nk-author') || heading).after(box);
    } else if (home) article.insertBefore(box, article.querySelector(".band-top") || article.firstChild);
    else heading.after(box);

    function progress(book, panel, active, edition = en) {
      const label = books.get(book)[Number(en)];
      const stat = element('span', '', 'nk-reading__count');
      const bar = element('progress');
      bar.setAttribute('aria-label', label);
      bar.hidden = true;
      panel.append(stat, bar);
      const update = items => {
        const keys = new Set(items.map(item => item.key));
        if (active) keys.add(active.key);
        if (!items.length) {
          if (home) return;
          stat.textContent = t('Загальна кількість глав недоступна', 'Chapter count unavailable');
          return;
        }
        const done = [...keys].filter(key => get(key) === '1').length;
        const fraction = done + ' / ' + keys.size;
        stat.textContent = home ? fraction : t('Прочитано сторінок · ', 'Pages read · ') + fraction;
        if (home) stat.title = t('Прочитано сторінок · ', 'Pages read · ') + fraction;
        bar.max = keys.size;
        bar.value = done;
        bar.hidden = false;
      };
      chapters(book, edition).then(update);
    }

    function draw() {
      if (!box.isConnected) return;
      box.replaceChildren();
      if (current) {
        const row = element('div', '', 'nk-reading__row');
        const label = element('label');
        const check = element('input');
        check.type = 'checkbox';
        check.checked = get(current.key) === '1';
        label.append(check, t('Прочитано', 'Mark as read'));
        const libraryLink = element('a', t('Мої книги', 'My books'));
        libraryLink.href = en ? '/en/books/' : '/books/';
        row.append(label, libraryLink);
        if (['python-fundamentals','data-science-visualization'].includes(current.book)) {
          const map = element('a', t('Карта знань', 'Knowledge map'));
          map.href = en ? '/en/knowledge-map/' : '/knowledge-map/';
          row.append(map);
        }
        box.append(row);
        progress(current.book, box, current);
        check.addEventListener('change', () => {
          put(current.key, check.checked ? '1' : null);
          if (check.checked) window.dispatchEvent(new CustomEvent('nk:read'));
          draw();
          box.querySelector('input').focus({preventScroll:true});
        });
      } else {
        const recent = [...books.keys()].filter(book => home || library || book === intro)
          .map(book => ({ book, mark: bookmark(book) })).filter(entry => entry.mark)
          .sort((a, b) => b.mark.time - a.mark.time);
        box.hidden = !recent.length;
        if (box.hidden) return;
        if (home) {
          const {book, mark} = recent[0];
          const edition = chapter(mark.path).en;
          const resume = element('a', '', 'nk-reading__bookmark');
          resume.href = mark.path;
          resume.title = mark.title;
          resume.append(element('span', t('Продовжити', 'Continue') + ' · ' +
            books.get(book)[Number(en)] + (edition ? ' · EN' : ' · UA'), 'nk-reading__meta'),
            element('span', mark.title, 'nk-reading__title'));
          const all = element('a', '', 'nk-reading__all');
          all.href = en ? '/en/books/' : '/books/';
          all.title = t('Прогрес за книгами', 'Progress by book');
          all.append(element('span', t('Прогрес', 'Progress')));
          progress(book, all, null, edition);
          box.append(resume, all);
          return;
        }
        box.append(element('strong', t('Продовжити навчання', 'Continue learning'), 'nk-reading__continue'));
        for (const {book, mark} of recent) {
          const item = element('div', '', 'nk-reading__item');
          const link = element('a', mark.title, 'nk-reading__resume');
          link.href = mark.path;
          const lang = chapter(mark.path).en ? 'EN' : 'UA';
          item.append(element('small', books.get(book)[Number(en)] + ' · ' + lang), link);
          progress(book, item, null, chapter(mark.path).en);
          box.append(item);
        }

      }
      box.append(element('small', temporary
        ? t('Сховище недоступне. Позначки тимчасові.', 'Storage unavailable. Marks are temporary.')
        : t('Зберігається в цьому браузері для обох мов. Практику рахуємо окремо.',
            'Saved in this browser across both languages. Practice is tracked separately.')));
    }
    refresh = draw;
    draw();
  }

  window.addEventListener('storage', event => {
    if (!event.key || event.key.startsWith(prefix)) refresh();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  if (window.document$?.subscribe) window.document$.subscribe(mount);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
