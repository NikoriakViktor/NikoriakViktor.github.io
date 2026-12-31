// One GA4 stream across the entire origin. Inert without a configured ID.
const id = 'G-628LHXB287';
if (location.origin === 'https://nikoriak.dev' && /^G-[A-Z0-9]{6,20}$/.test(id)) setup();

function setup() {
  const key = 'nikoriak.analytics.v1';
  const disabled = 'ga-disable-' + id;
  const books = ['python-fundamentals','data-science-visualization','news_hub',
    'notes_chat_app','python-architecture-patterns'];
  const language = () => location.pathname.split('/').includes('en') ? 'en' : 'uk';
  const t = (uk,en) => language()==='en' ? en : uk;
  let active = false;
  function preference() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function gtag() { window.dataLayer.push(arguments); }
  function enable() {
    if (active) return;
    active = true;
    window[disabled] = false;
    window.dataLayer = window.dataLayer || [];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',
      ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    // GA4's automatic page views cover normal loads and history navigation.
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_domain:location.hostname,cookie_path:'/',cookie_flags:'SameSite=Lax;Secure'});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function disable() {
    window[disabled] = true;
    if (active) gtag('consent','update',{analytics_storage:'denied'});
    active = false;
    for (const part of document.cookie.split(';')) {
      const name = part.trim().split('=')[0];
      if (name !== '_ga' && name !== '_ga_'+id.slice(2)) continue;
      for (const domain of ['', '; Domain='+location.hostname]) {
        document.cookie = name+'=; Max-Age=0; Path=/; Secure'+domain;
      }
    }
  }

  const ui = document.createElement('div');
  ui.id = 'nk-analytics';
  const shadow = ui.attachShadow({mode:'open'});
  shadow.innerHTML = `<style>
    :host{font:14px/1.45 system-ui,sans-serif;color:#142c46}
    section{position:fixed;z-index:1100;bottom:12px;left:12px;width:min(410px,calc(100vw - 24px));
      max-height:80vh;overflow:auto;box-sizing:border-box;padding:16px;background:white;
      border:1px solid #c6d5e0;border-radius:12px;box-shadow:0 6px 26px #081e3830}
    p{margin:0 0 12px}a{color:#1454a0}
    button{font:inherit;cursor:pointer;background:#102842;color:white;border:0;border-radius:6px;padding:8px 14px}
    section button{min-width:42%;margin-right:6px}
    button:focus-visible{outline:3px solid #0da782;outline-offset:2px}
    .settings{display:block;margin:10px auto;font-size:12px}
    [hidden]{display:none}
  </style><button class="settings" hidden></button>
  <section role="region" hidden><p></p><button class="yes"></button><button class="no"></button></section>`;
  const find = selector => shadow.querySelector(selector);
  const panel = find('section');
  const settings = find('.settings');
  function show(open) {
    panel.hidden = !open;
    settings.hidden = open;
  }
  function mount() {
    settings.textContent = t('Налаштування аналітики','Analytics settings');
    panel.setAttribute('aria-label',settings.textContent);
    find('p').textContent = t(
      'Дозволити Google Analytics використовувати файли cookie для вимірювання відвідувань, читання й виконання вправ? Книги доступні за будь-якого вибору. Змінити рішення можна внизу сторінки. ',
      'Allow Google Analytics cookies to measure visits, reading and practice activity? The books work either way. You can change your choice at the bottom of the page. ');
    const link = document.createElement('a');
    link.href = 'https://policies.google.com/technologies/partner-sites?hl='+language();
    link.textContent = t('Як Google використовує дані','How Google uses data');
    find('p').append(link);
    find('.yes').textContent = t('Дозволити','Allow');
    find('.no').textContent = t('Відхилити','Decline');
    (document.querySelector('footer') || document.body).append(ui);
  }
  function apply(value) {
    if (value==='yes') enable();
    else if (active || value==='no') disable();
    show(value!=='yes' && value!=='no');
  }
  function choose(value) {
    try { localStorage.setItem(key,value); } catch { /* applies to this page only */ }
    apply(value);
  }
  settings.onclick = () => {show(true); find('.yes').focus();};
  find('.yes').onclick = () => choose('yes');
  find('.no').onclick = () => choose('no');
  window.addEventListener('storage',e=>{ if (!e.key || e.key===key) apply(preference()); });
  window.addEventListener('pageshow',e=>{ if (e.persisted) apply(preference()); });
  mount();
  window.document$?.subscribe(mount);
  apply(preference());

  // Send only controlled event parameters. Never pass editor, search or form values.
  function track(name,params={}) {
    if (!active) return;
    const book = location.pathname.split('/')[1];
    gtag('event',name,{send_to:id,content_language:language(),
      book_id:books.includes(book)?book:'library',...params});
  }
  window.addEventListener('nk:read',()=>track('chapter_read'));
  window.addEventListener('nk:practice',({detail})=>{
    if (typeof detail==='string' && books.includes(detail.split('/')[0]) &&
        /^[a-z0-9_/-]{1,100}$/.test(detail)) {
      track('practice_complete',{book_id:detail.split('/')[0],notebook_id:detail});
    }
  });
  window.addEventListener('nk:passed',({detail})=>{
    if (/^[a-z-]+$/.test(detail) && location.pathname.endsWith('/'+detail+'-exam/'))
      track('exam_pass',{exam_id:detail});
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if (a?.hostname==='colab.research.google.com') track('colab_open');
  });
}
