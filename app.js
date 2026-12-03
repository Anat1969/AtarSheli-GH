/* A&I: הכלים נטענים חי מאפליקציית האפליקציות (aoa_apps), והפניות נשמרות ב-Supabase (atar_leads). */
const SB = 'https://ktqmwpbzcnzkhjskqisy.supabase.co';
const KEY = 'sb_publishable_IkreG7naPa1h-d4kGp1gpA_sLU4tg5q';
const AOA = 'https://appofapp-gh.vercel.app';
const DOMAINS = ['architecture', 'urban', 'municipal'];
const PAGE = 9;
/* כלי הדגל: שישה כלים שמכסים את שלושת הקהלים ואת הדוגמאות המרכזיות. מוצגים ראשונים ומסומנים.
   להחלפה: מזהה של כלי מאפליקציית האפליקציות (aoa_apps.id). */
const FEATURED = [
  'app-rova3d-20261115',   // תוכנית הבינוי, הזכויות והנספחים בתלת־ממד
  'app-1791738683589',     // ביניינית: מה מותר לבנות בכתובת
  'app-1791687543093',     // תקנות חוק התכנון והבנייה במרחב
  'app-1774954041655',     // פרוגרמה בהעמדה
  'app-1793845400000',     // איזה תמהיל עדיף
  'app-1793838300000',     // מד הפרופורציות
];

/* ===== מקרא: קהל ופעולה. אותו סימן בכל מקום בדף ===== */
const AUD = {
  professional: { label: 'משרד ואנשי מקצוע', short: 'משרד', icon: '<path d="M4 21V4h10v17M14 9h6v12M7 8h4M7 12h4M7 16h4M3 21h18"/>' },
  teaching: { label: 'סטודיו והוראה', short: 'סטודיו', icon: '<path d="M3 20l9-15 9 15zM8 20l4-7 4 7"/>' },
  work: { label: 'עירייה וועדה', short: 'עירייה', icon: '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>' },
  public: { label: 'ציבור ותושבים', short: 'ציבור', icon: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-3 2-5 5-5s5 2 5 5"/>' },
};
const ACT = {
  diagnose: { label: 'בדיקה ואבחון', desc: 'בודקים תוכנית, מגרש או מצב, ומקבלים מה תקין ומה חורג.', icon: '<path d="M10 6h20l8 8v28H10z"/><path d="M30 6v8h8M16 26l5 5 10-11"/>' },
  manage: { label: 'ניהול ומעקב', desc: 'בקשות, היתרים ופרויקטים במקום אחד, עם הצעד הבא.', icon: '<path d="M6 40h36M10 40V28M18 40V18M26 40V24M34 40V12"/>' },
  explore: { label: 'חקירה ומיפוי', desc: 'נתונים, שכבות ותקדימים על מפה ובגרף, כדי לראות דפוס.', icon: '<path d="M6 12l12-4 12 4 12-4v28l-12 4-12-4-12 4z"/><path d="M18 8v28M30 12v28"/>' },
  create: { label: 'יצירה ותכנון', desc: 'מייצרים חלופה, פרוגרמה, הדמיה או מסמך מתוך הנתונים.', icon: '<path d="M8 34l16 8 16-8V18L24 10 8 18z"/><path d="M8 18l16 8 16-8M24 26v16"/>' },
  teach: { label: 'הוראה ולמידה', desc: 'לומדים קנה מידה, חוק ותכנון דרך תרגיל אינטראקטיבי.', icon: '<circle cx="24" cy="24" r="16"/><path d="M24 8v32M8 24h32"/>' },
  decide: { label: 'החלטה', desc: 'משווים חלופות לפי קריטריונים, ומגיעים להכרעה מנומקת.', icon: '<path d="M24 6v36M8 14h32M8 14l-4 12h8zM40 14l-4 12h8z"/>' },
  distill: { label: 'זיקוק', desc: 'מסמך ארוך הופך לעיקר: מה מותר, מה אסור, ומה חשוב.', icon: '<path d="M8 8h32L28 24v14l-8 4V24z"/>' },
  inspire: { label: 'השראה', desc: 'דוגמאות, רעיונות ותקדימים לפתיחת השיחה.', icon: '<path d="M24 6a12 12 0 0 1 7 22v6H17v-6A12 12 0 0 1 24 6zM18 40h12"/>' },
  play: { label: 'משחק', desc: 'לומדים את העיר והתכנון דרך משחק.', icon: '<rect x="6" y="14" width="36" height="22" rx="4"/><path d="M14 22v6M11 25h6M32 23h.1M36 27h.1"/>' },
};
const ALIAS = { analyze: 'diagnose', organize: 'manage', learn: 'teach' };

/* מקרה לקוח: מוצג רק כשמולא במספרים אמיתיים. התבנית והשאלות: docs/case-template.md
   דוגמה למבנה (לא אמיתית, לא מוצגת):
   { client: 'משרד אדריכלים, תל אביב', pain: '...', tool: 'app-...', before: ['יומיים', 'לבדיקת תוכנית'],
     after: ['שעה', 'לבדיקת תוכנית'], quote: '...', who: 'שם, תפקיד' } */
const CASE = null;

function renderCase() {
  if (!CASE) return;
  const t = TOOLS.find((x) => x.id === CASE.tool);
  const el = document.createElement('section');
  el.className = 'sec wrap reveal in case';
  el.innerHTML = `<div class="sec-head"><span class="n">מקרה</span><h2>${esc(CASE.client)}: <span class="mark">${esc(CASE.after[0])}</span> במקום ${esc(CASE.before[0])}</h2>
    <p>${esc(CASE.pain)}</p></div>
    <div class="case-grid"><div class="case-num"><span class="label">לפני</span><span class="num">${esc(CASE.before[0])}</span><span>${esc(CASE.before[1])}</span></div>
    <div class="case-num after"><span class="label">אחרי</span><span class="num">${esc(CASE.after[0])}</span><span>${esc(CASE.after[1])}</span></div>
    ${CASE.quote ? `<blockquote class="quote">${esc(CASE.quote)}<cite>${esc(CASE.who)}</cite></blockquote>` : ''}</div>
    ${t ? `<a class="link" href="${esc(t.url || '#tools')}" target="_blank" rel="noopener">הכלי: ${esc(t.name)}</a>` : ''}`;
  document.getElementById('method').before(el);
}

/* ===== עזרים ===== */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const plain = (s) => String(s ?? '').replace(/\*\*/g, '');
const norm = (s) => plain(s).toLowerCase().replace(/["'״׳`]/g, '').replace(/\s+/g, ' ');
const validUrl = (u) => { try { const x = new URL(String(u).trim()); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const time = (d) => (d ? new Date(d).getTime() || 0 : 0);

function toTool(row) {
  const d = row.data || {};
  let contexts = (d.contexts || []).filter((c) => AUD[c]);
  if (!contexts.length && (d.domains || []).includes('municipal')) contexts = ['work'];
  if (!contexts.length) contexts = ['professional'];
  const action = ACT[d.action] ? d.action : ALIAS[d.action] || 'explore';
  return {
    id: row.id,
    name: plain(d.title || d.name),
    pain: d.problem || d.desc || '',
    does: d.solution || '',
    url: validUrl(d.websiteUrl) || validUrl(d.previewUrl),
    cover: validUrl(d.coverImage),
    action, contexts,
    city: d.owner === 'ashdod',
    activity: Math.max(time(d.updatedAt), time(d.createdAt), time(d.linkAddedAt), time(row.updated_at)),
    hay: norm([d.name, d.title, d.problem, d.solution, d.desc].join(' ')),
  };
}

/* ===== טעינה: חי, ואם נכשל, מהתמונה השמורה ===== */
async function load() {
  try {
    const or = DOMAINS.map((x) => `data->domains.cs.["${x}"]`).join(',');
    const res = await fetch(`${SB}/rest/v1/aoa_apps?select=id,data,updated_at&or=(${encodeURIComponent(or)})`, { headers: { apikey: KEY } });
    if (!res.ok) throw new Error(res.status);
    const rows = await res.json();
    if (!rows.length) throw new Error('empty');
    return { rows, live: true };
  } catch {
    const rows = await (await fetch('data/apps.json')).json();
    return { rows, live: false };
  }
}

const state = { aud: 'all', act: 'all', q: '', shown: PAGE };
let TOOLS = [];

function matches(t, s = state) {
  return (s.aud === 'all' || t.contexts.includes(s.aud)) && (s.act === 'all' || t.action === s.act) && (!s.q || t.hay.includes(norm(s.q)));
}

function card(t) {
  const a = ACT[t.action];
  const cover = t.cover
    ? `<img src="${esc(t.cover)}" alt="" loading="lazy" onerror="this.remove()">`
    : `<span class="ph"><svg viewBox="0 0 48 48">${a.icon}</svg></span>`;
  const coverWrap = t.url ? `<a class="tool-cover" href="${esc(t.url)}" target="_blank" rel="noopener">` : `<div class="tool-cover">`;
  return `<article class="tool${t.featured ? ' featured' : ''}">
    ${coverWrap}${cover}${t.featured ? '<span class="flag">כלי דגל</span>' : ''}<h3>${esc(t.name)}</h3>${t.url ? '</a>' : '</div>'}
    <div class="tool-body">
      <span class="tool-type"><svg viewBox="0 0 48 48" aria-hidden="true">${a.icon}</svg>${a.label} · ${t.contexts.map((c) => AUD[c].short).join(', ')}</span>
      ${t.pain ? `<p class="pain">${rich(t.pain)}</p>` : ''}
      ${t.does ? `<p class="does">${rich(t.does)}</p>` : ''}
      <div class="tool-foot">
        ${t.url ? `<a class="btn btn-primary" href="${esc(t.url)}" target="_blank" rel="noopener">לנסות</a>` : ''}
        <a class="link" href="${AOA}/s/${encodeURIComponent(t.id)}" target="_blank" rel="noopener">פרטים</a>
        <button class="want" data-id="${esc(t.id)}">רוצה כזה אצלנו</button>
      </div>
    </div>
  </article>`;
}

function render() {
  const list = TOOLS.filter((t) => matches(t));
  $('#toolGrid').innerHTML = list.length
    ? list.slice(0, state.shown).map(card).join('')
    : `<div class="empty">אין כלי שמתאים לבחירה הזו. <a class="link" href="#contact">ספרו לי על הכאב, ונבנה אותו</a></div>`;
  const more = $('#moreBtn');
  const left = list.length - state.shown;
  more.hidden = left <= 0;
  more.textContent = `עוד ${Math.min(left, PAGE)} כלים (נשארו ${left})`;

  // ספירה בכל כפתור: כמה כלים יהיו אם לוחצים עליו, בבחירה הנוכחית
  document.querySelectorAll('.tab').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.aud === state.aud);
    b.querySelector('.c').textContent = TOOLS.filter((t) => matches(t, { ...state, aud: b.dataset.aud })).length;
  });
  document.querySelectorAll('.act').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.act === state.act);
    b.querySelector('.c').textContent = TOOLS.filter((t) => matches(t, { ...state, act: b.dataset.act })).length;
  });

  const parts = [state.aud !== 'all' && AUD[state.aud].label, state.act !== 'all' && ACT[state.act].label, state.q && `"${esc(state.q)}"`].filter(Boolean);
  $('#status').innerHTML = `מוצגים <b>${Math.min(state.shown, list.length)}</b> מתוך <b>${list.length}</b> כלים`
    + (parts.length ? ` · נבחר: <b>${parts.join(' · ')}</b> <button class="clear" id="clearAll">ניקוי הבחירה</button>` : ' · כלי הדגל ראשונים, ואחריהם לפי עדכון אחרון');
}

function setState(patch, scroll) {
  Object.assign(state, patch, { shown: PAGE });
  render();
  if (scroll) $('#tools').scrollIntoView({ behavior: 'smooth' });
}

function build(live) {
  // לשוניות קהל
  $('#tabs').innerHTML = `<button class="tab all" data-aud="all">הכול <span class="c"></span></button>`
    + Object.entries(AUD).map(([k, v]) => `<button class="tab" data-aud="${k}"><svg viewBox="0 0 24 24">${v.icon}</svg>${v.label}<span class="c"></span></button>`).join('');
  // פעולות: רק אלה שיש להן כלים, לפי כמות
  const count = (k) => TOOLS.filter((t) => t.action === k).length;
  const acts = Object.keys(ACT).filter(count).sort((a, b) => count(b) - count(a));
  $('#acts').innerHTML = `<button class="act" data-act="all">כל הפעולות<span class="c"></span></button>`
    + acts.map((k) => `<button class="act" data-act="${k}">${ACT[k].label}<span class="c"></span></button>`).join('');
  // אריחי פעולה
  $('#kindsTitle').innerHTML = `${acts.length} פעולות, <span class="mark">${TOOLS.length} כלים</span>`;
  $('#kindGrid').innerHTML = acts.map((k) => {
    const ex = TOOLS.filter((t) => t.action === k).slice(0, 2).map((t) => t.name).join(' · ');
    return `<button class="kind" data-act="${k}"><svg viewBox="0 0 48 48" aria-hidden="true">${ACT[k].icon}</svg>
      <h3>${ACT[k].label}<span class="num">${count(k)}</span></h3><p>${ACT[k].desc}</p><span class="ex">למשל: ${esc(ex)}</span></button>`;
  }).join('');
  // גריד בלי תא ריק: 4 או 3 טורים, והאריח האחרון ממלא את השורה
  const n = acts.length, cols = n % 4 === 0 ? 4 : 3, grid = $('#kindGrid');
  grid.style.gridTemplateColumns = innerWidth > 1000 ? `repeat(${cols},1fr)` : '';
  if (n % cols && innerWidth > 1000) grid.lastElementChild.style.gridColumn = `span ${cols - (n % cols) + 1}`;
  // שולחנות עבודה: מספר הכלים לכל קהל
  document.querySelectorAll('.who-link').forEach((a) => {
    a.textContent = `${TOOLS.filter((t) => t.contexts.includes(a.dataset.aud)).length} כלים ל${AUD[a.dataset.aud].label}`;
  });
  // מספרים: נספרים מהמאגר, לא נכתבים ביד
  const month = Date.now() - 30 * 864e5;
  const nums = [
    [TOOLS.length, 'כלים לאדריכלות ולתכנון'],
    [TOOLS.filter((t) => t.url).length, 'עם קישור חי לנסות'],
    [TOOLS.filter((t) => t.city).length, 'בעבודה העירונית'],
    [TOOLS.filter((t) => t.activity > month).length, 'עודכנו ב-30 הימים האחרונים'],
  ];
  $('#numbers').innerHTML = nums.map(([v, l]) => `<div><span class="num" data-to="${v}">0</span><span>${l}</span></div>`).join('');
  $('#heroLabel').textContent = `${TOOLS.length} כלי AI חיים לאדריכלות ולתכנון ערים`;
  if (!live) $('#heroLabel').title = 'מוצגת תמונה שמורה של המאגר';
  render();
  document.querySelectorAll('.reveal.in [data-to]').forEach(countUp);
}

/* ===== אירועים ===== */
document.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab'); if (tab) return setState({ aud: tab.dataset.aud });
  const act = e.target.closest('.act'); if (act) return setState({ act: act.dataset.act });
  const kind = e.target.closest('.kind'); if (kind) return setState({ act: kind.dataset.act, aud: 'all', q: '' }, true);
  const who = e.target.closest('.who-link'); if (who) { e.preventDefault(); return setState({ aud: who.dataset.aud, act: 'all' }, true); }
  if (e.target.id === 'clearAll') { $('#q').value = ''; return setState({ aud: 'all', act: 'all', q: '' }); }
  if (e.target.id === 'moreBtn') { state.shown += PAGE; return render(); }
  const want = e.target.closest('.want');
  if (want) {
    const t = TOOLS.find((x) => x.id === want.dataset.id);
    $('#refName').textContent = t.name; $('#refRow').classList.add('on'); $('#painForm').dataset.ref = t.id;
    $('#contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => $('#painForm textarea').focus({ preventScroll: true }), 600);
  }
  if (e.target.id === 'refClear') { $('#refRow').classList.remove('on'); delete $('#painForm').dataset.ref; }
});
let qTimer;
$('#q').addEventListener('input', (e) => { clearTimeout(qTimer); qTimer = setTimeout(() => setState({ q: e.target.value.trim() }), 200); });

/* ===== טפסים: נשמרים ב-atar_leads דרך atar_submit ===== */
async function submit(p) {
  const res = await fetch(`${SB}/rest/v1/rpc/atar_submit`, {
    method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ok === false) throw new Error(data.error || res.status);
}
const emailOk = (s) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);

$('#painForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, out = $('#painSent'), btn = f.querySelector('button[type=submit]');
  const v = Object.fromEntries(new FormData(f));
  if (!v.pain.trim()) { out.textContent = 'חסר משפט על הכאב. משפט אחד מספיק.'; return f.pain.focus(); }
  if (!emailOk(v.email)) { out.textContent = 'המייל לא תקין. בדקו שיש בו @ ונקודה.'; return f.email.focus(); }
  btn.disabled = true; out.textContent = 'שולח...';
  try {
    await submit({ kind: 'pain', ...v, tool_ref: f.dataset.ref || '' });
    out.textContent = 'התקבל ונשמר. אחזור אליכם עם ניסוח מחדש והצעה לכלי.';
    f.reset(); $('#refRow').classList.remove('on'); delete f.dataset.ref;
  } catch (err) {
    out.textContent = String(err.message) === 'too many' ? 'כבר התקבלו כמה פניות מהמייל הזה. אחזור אליכם.' : 'השליחה נכשלה. נסו שוב בעוד רגע.';
  }
  btn.disabled = false;
});

$('#news').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, out = $('#sent');
  if (!emailOk(f.email.value)) { out.textContent = 'המייל לא תקין.'; return; }
  out.textContent = 'רושם...';
  try { await submit({ kind: 'news', email: f.email.value }); out.textContent = 'נרשם. הכלי הבא יגיע במייל.'; f.reset(); }
  catch { out.textContent = 'ההרשמה נכשלה. נסו שוב בעוד רגע.'; }
});

/* ===== תנועה: כניסה רכה, ספירה עולה, ציר השיטה וסימון הפרק בסרגל ===== */
function countUp(n) {
  const to = +n.dataset.to; let i = 0;
  const tick = () => { n.textContent = Math.round((++i / 24) * to); if (i < 24) requestAnimationFrame(tick); };
  tick();
}
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-to]').forEach(countUp);
  io.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll('.reveal,.step').forEach((el) => io.observe(el));

const tl = $('#timeline'), pr = $('#progress');
addEventListener('scroll', () => {
  const r = tl.getBoundingClientRect();
  pr.style.height = Math.max(0, Math.min(r.height, innerHeight * 0.6 - r.top)) + 'px';
}, { passive: true });

const links = [...document.querySelectorAll('.nav a')];
const secIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) secIO.observe(s); });
$('#year').textContent = new Date().getFullYear();

load().then(({ rows, live }) => {
  TOOLS = rows.filter((r) => r.id !== 'app-atarsheli-gh').map(toTool).map((t) => ({ ...t, featured: FEATURED.indexOf(t.id) })).map((t) => ({ ...t, rank: t.featured, featured: t.featured >= 0 }))
    .sort((a, b) => (b.featured - a.featured) || (a.featured && a.rank - b.rank) || (!!b.url - !!a.url) || b.activity - a.activity);
  build(live);
  renderCase();
}).catch(() => { $('#status').textContent = 'לא ניתן לטעון את הכלים כרגע. אפשר לראות אותם באפליקציית האפליקציות.'; });
