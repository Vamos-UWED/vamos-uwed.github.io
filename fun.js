'use strict';
// Уровни, цели на день и неделю, достижения, гардероб быка, звуки и дополнительные игры.

/* ---------- настройки сайта от админа ---------- */
const SITE0 = { title: '', lead: '', note: '', noteColor: 'sun', noteTill: '', reg: true, ghost: true, ai: true, chat: true, aiLimit: 40, x2: false, hideUnits: [], hideTabs: [], hideGames: [], units: [], stories: [] };
let siteData = { ...SITE0 }, mine = {};
const site = () => siteData;
const OWN_FROM = 34, READ_FROM = 8; // номера своих уроков и текстов начинаются после встроенных
const blankUnit = id => ({ id, own: true, gone: true, title: '', ru: '', words: '', list: [], grammar: [], ex: [], talk: [] });
// уроки и тексты админа встают в конец списков; удалённые остаются пустыми, чтобы номера не сдвигались
function plugContent() {
  UNITS.length = OWN_FROM; STORIES.length = READ_FROM;
  for (const u of siteData.units) { while (UNITS.length < u.id) UNITS.push(blankUnit(UNITS.length)); UNITS[u.id] = u.gone ? blankUnit(u.id) : { ...blankUnit(u.id), gone: false, ...makeUnit(u) }; }
  for (const s of siteData.stories) { while (STORIES.length < s.id) STORIES.push({ gone: true, t: '', d: '', lv: 1, q: [], text: [] }); STORIES[s.id] = s.gone ? { gone: true, t: '', d: '', lv: 1, q: [], text: [] } : makeStory(s); }
}
async function loadSite() {
  const s = await cloud.site().catch(() => null);
  if (s) { siteData = { ...SITE0, ...s }; for (const k in SITE0) if (typeof siteData[k] !== typeof SITE0[k] || Array.isArray(siteData[k]) !== Array.isArray(SITE0[k])) siteData[k] = SITE0[k]; plugContent(); }
  aiGate(); drawNote();
}
function drawNote() {
  const n = $('#note'), s = site(), key = s.note + s.noteTill, till = s.noteTill && iso() > s.noteTill;
  let seen = ''; try { seen = localStorage.getItem('vamos-note'); } catch {}
  if (!s.note || till || seen === key) { n.innerHTML = ''; return; }
  n.className = s.noteColor; n.innerHTML = `<span data-ntr>${esc(s.note)}</span><button aria-label="Закрыть">✕</button>`;
  $('button', n).onclick = () => { try { localStorage.setItem('vamos-note', key); } catch {} n.innerHTML = ''; };
}
// после входа: поправка очков от админа и личные сообщения
function arrive() {
  pollBell(); if (mine.block) return;
  if (mine.adj !== undefined && +mine.adj !== (S.adjd || 0)) { S.xp = Math.max(0, S.xp + (+mine.adj || 0) - (S.adjd || 0)); S.adjd = +mine.adj || 0; save(); }
  const got = (+mine.coins || 0) - S.adc; if (got) { S.adc = +mine.coins || 0; save(); if (got > 0) { toast(COIN, 'Тебе дали монеты', `+${got}`, 5000); beep('coin'); confetti('monedas'); } if (view === 'shop') again(shop); }
  const pr = prize(); if (pr && +pr.till > S.pz) { S.pz = +pr.till; save(); drawMenu(); award(); champ(pr); }
  const fresh = (mine.mail || []).filter(m => m.at > S.mail).slice(-3);
  for (const m of fresh) toast(MAIL_IC, 'Сообщение от админа', m.text, 9000);
  if (fresh.length) { S.mail = Math.max(...fresh.map(m => m.at)); save(); }
}
const MAIL_IC = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="14" width="52" height="36" rx="8" fill="#ffcf24"/><path d="M8 18l24 19 24-19" fill="none" stroke="#171a4a" stroke-width="4" stroke-linejoin="round"/></svg>';

/* ---------- звук и всплывашки ---------- */
let actx = null;
function beep(kind) {
  if (S.sfx === 'off') return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    const notes = { ok: [660, 880], no: [220, 175], win: [523, 659, 784, 1047], coin: [988, 1319], tap: [520], msg: [784, 1175] }[kind];
    notes.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + i * .09; o.type = kind === 'no' ? 'sawtooth' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(kind === 'no' ? .05 : .11, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .24); });
  } catch {}
}
const toasts = [];
function toast(icon, title, text, ms = 3600) { toasts.push([icon, title, text, ms]); if (toasts.length === 1) nextToast(); }
function nextToast() {
  if (!toasts.length) return; const [icon, title, text, ms] = toasts[0], d = document.createElement('div');
  d.className = 'toast'; d.setAttribute('role', 'status'); d.style.animationDuration = ms + 'ms'; d.innerHTML = `${icon}<span><b>${esc(title)}</b>${esc(text)}</span>`;
  document.body.append(d); setTimeout(() => { d.remove(); toasts.shift(); nextToast(); }, ms);
}
function plusOne(n) {
  if (calm || S.anim === 'off') return; const at = $('#nextb') || $('.bar') || $('.hud') || $('h1'), r = at?.getBoundingClientRect(); if (!r) return;
  const d = document.createElement('div'); d.className = 'plus'; d.setAttribute('aria-hidden', 'true'); d.textContent = '+' + n; d.style.cssText = `left:${Math.min(innerWidth - 90, r.left + 30)}px;top:${Math.max(60, r.top)}px`;
  document.body.append(d); d.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'translateY(-26px) scale(1.2)', opacity: 1, offset: .3 }, { transform: 'translateY(-110px)', opacity: 0 }], { duration: 1100, easing: 'ease-out' }).onfinish = () => d.remove();
}

/* ---------- уровни и монеты ---------- */
const RANKS = [[1, 'Turista'], [3, 'Viajero'], [6, 'Amigo'], [9, 'Estudiante'], [13, 'Hablante'], [17, 'Diplomático'], [22, 'Embajador'], [30, 'Leyenda']];
const need = n => 50 * n * (n - 1);
function levelOf(xp) { let n = 1; while (need(n + 1) <= xp) n++; const a = need(n), b = need(n + 1); return { n, p: Math.round((xp - a) / (b - a) * 100), left: b - xp, name: RANKS.filter(r => r[0] <= n).at(-1)[1] }; }
// S.adc: монеты от админа. Хранится общая сумма с сервера, поэтому дважды она не начислится
const coins = () => Math.max(0, Math.floor((S.xp + Math.round(S.bonus * 10)) / 10) + S.adc - S.spent);
// приз победителю недели: { p: 'oro,doble,rebaja', till }. Первое слово это вид короны, дальше бонусы
const prize = () => mine.prize && +mine.prize.till > Date.now() ? mine.prize : null, perk = k => !!prize()?.p.split(',').includes(k);
const gameDay = () => seedPick(GAMES.filter(g => !site().hideGames.includes(g.f.name) && g.f.name !== 'palabra'), 'juego' + iso(), 1)[0]?.f.name;

/* ---------- цели ---------- */
const QIC = { xp: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', tasks: '<path d="M4 12l5 5L20 6"/>', games: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.500 12.500h5M16 12.500h.01"/>', talk: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', write: '<path d="M4 20l4-1L20 7l-3-3L5 16z"/>', read: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>', cards: '<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11q2 0 2 2v12"/>', drill: '<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>', perfect: '<path d="M12 3l2.700 5.600 6.100.8-4.500 4.200 1.200 6.100L12 16.700l-5.500 3 1.200-6.100L3.200 9.400l6.100-.8z"/>' };
const DAILY = [['tasks', 20, 'Реши 20 заданий', 'home'], ['games', 2, 'Сыграй в 2 игры', 'games'], ['write', 1, 'Сделай 1 письменное задание', 'writing'], ['read', 1, 'Прочитай 1 текст', 'reading'], ['cards', 12, 'Повтори 12 карточек', 'drill'], ['drill', 2, 'Пройди 2 тренажёра', 'drill'], ['perfect', 1, 'Пройди урок на 3 звезды', 'home'], ['talk', 1, 'Скажи 1 фразу вслух', 'speaking']];
const WEEKLY = [['tasks', 200, 'Реши 200 заданий', 'home'], ['games', 15, 'Сыграй в 15 игр', 'games'], ['drill', 15, 'Пройди 15 тренажёров', 'drill'], ['cards', 100, 'Повтори 100 карточек', 'drill'], ['read', 4, 'Прочитай 4 текста', 'reading'], ['write', 6, 'Сделай 6 письменных заданий', 'writing'], ['perfect', 5, 'Пройди 5 уроков на 3 звезды', 'home']];
const seedPick = (list, seed, n) => { let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...list], r = []; while (r.length < n && a.length) { h = (h * 1103515245 + 12345) >>> 0; r.push(a.splice((h >>> 8) % a.length, 1)[0]); } return r; };
const bag = (k, key) => { if (S[k].k !== key) S[k] = { k: key }; return S[k]; };
const goalXp = () => +S.goal || 60;
const daily = () => { const c = bag('d', iso()); return [['xp', goalXp(), 'Набери очки за день', 'home'], ...seedPick(DAILY, iso(), 3)].map(([k, n, t, h]) => ({ k, n, t, h, v: Math.min(n, c[k] || 0) })); };
const weeklyQ = () => { const c = bag('w', cloud.monday()); return seedPick(WEEKLY, cloud.monday(), 4).map(([k, n, t, h]) => ({ k, n, t, h, v: Math.min(n, c[k] || 0) })); };
const ready1 = l => l.every(q => q.v >= q.n);
function did(k, n = 1) {
  const was = [...daily(), ...weeklyQ()].filter(q => q.v >= q.n).map(q => q.t);
  S.d[k] = (S.d[k] || 0) + n; S.w[k] = (S.w[k] || 0) + n;
  if (k !== 'xp') S.sum = { ...S.sum, [k]: (S.sum?.[k] || 0) + n };
  for (const q of [...daily(), ...weeklyQ()]) if (q.v >= q.n && !was.includes(q.t)) { toast(ART.medal(true, QIC[q.k]), 'Цель выполнена!', q.t); beep('coin'); }
  award();
}
const qRow = q => `<div class="q ${q.v >= q.n ? 'done' : ''}"><span class="ic">${ic(QIC[q.k])}</span><div><p><a href="#${q.h}" style="color:inherit;text-decoration:none">${q.t}</a></p><div class="pb"><i style="--p:${q.v / q.n * 100}%"></i></div></div><small data-ntr>${q.v}/${q.n}</small></div>`;
const chest = (l, got, id, n) => ready1(l) && !got ? `<div class="row" style="margin-top:12px"><button class="btn sun" id="${id}">Открыть сундук: +${n}</button></div>` : got ? '<p class="soft" style="margin-top:10px">Сундук открыт. Новые цели скоро.</p>' : `<p class="soft" style="margin-top:10px">Выполни все цели и открой сундук: +${n}</p>`;
function dash() {
  const L = levelOf(S.xp), q = daily();
  return `<div class="dash">${ghostBar()}<section class="card"><div class="lvl"><div class="ring" style="--p:${L.p}%"><b data-ntr>${L.n}</b></div><div style="min-width:0"><h2 lang="es">${L.name}</h2><p class="soft">До следующего уровня: ${L.left}</p></div></div>
  <div class="kpi"><span><b data-ntr>${S.xp}</b> <span>очков</span></span><span><span>Дней подряд:</span> <b data-ntr>${streakNow()}</b></span><span><span>Монеты:</span> <b data-ntr>${coins()}</b></span></div>
  <div class="row" style="margin-top:16px"><a class="btn alt" href="#me">Мой прогресс</a><a class="link" href="#shop">Магазин</a></div></section>
  <section class="card"><h2>Цели на сегодня</h2>${q.map(qRow).join('')}${chest(q, S.d.got, 'chest', 30)}</section></div>`;
}
function bindDash() { const open1 = (id, k, n) => { const b = $(id); if (b) b.onclick = () => { S[k].got = 1; gain(n); beep('win'); confetti(); route(); }; }; open1('#chest', 'd', 30); open1('#chestw', 'w', 150); }

/* ---------- достижения ---------- */
const cnt = k => S.sum?.[k] || 0, starred = n => Object.values(S.stars).filter(x => x >= n).length;
const ACH = [
  ['first', 'Primer paso', 'Пройди первый урок', () => starred(1) >= 1, 'tasks'], ['five', 'En camino', 'Пройди 5 уроков', () => starred(1) >= 5, 'tasks'], ['ten', 'Medio camino', 'Пройди 15 уроков', () => starred(1) >= 15, 'tasks'], ['all', 'Aula completa', 'Пройди 34 урока', () => starred(1) >= 34, 'tasks'],
  ['gold', 'Todo perfecto', 'Получи 3 звезды в 10 уроках', () => starred(3) >= 10, 'perfect'], ['hard', 'Nivel tres', 'Открой третий уровень и пройди его', () => Object.values(S.lv).some(x => x >= 3), 'perfect'], ['hard10', 'Sin miedo', 'Пройди третий уровень в 10 уроках', () => Object.values(S.lv).filter(x => x >= 3).length >= 10, 'perfect'],
  ['s3', 'Tres días', 'Занимайся 3 дня подряд', () => S.streak >= 3, 'xp'], ['s7', 'Una semana', 'Занимайся 7 дней подряд', () => S.streak >= 7, 'xp'], ['s30', 'Un mes', 'Занимайся 30 дней подряд', () => S.streak >= 30, 'xp'],
  ['x1', 'Mil puntos', 'Набери 1000 очков', () => S.xp >= 1000, 'xp'], ['x5', 'Cinco mil', 'Набери 5000 очков', () => S.xp >= 5000, 'xp'], ['x20', 'Veinte mil', 'Набери 20 000 очков', () => S.xp >= 20000, 'xp'],
  ['t100', 'Cien tareas', 'Реши 100 заданий', () => cnt('tasks') >= 100, 'tasks'], ['t1000', 'Mil tareas', 'Реши 1000 заданий', () => cnt('tasks') >= 1000, 'tasks'],
  ['g10', 'Jugador', 'Сыграй 10 игр', () => cnt('games') >= 10, 'games'], ['g100', 'Campeón', 'Сыграй 100 игр', () => cnt('games') >= 100, 'games'], ['gall', 'De todo un poco', 'Поставь рекорд в 7 играх', () => Object.keys(S.best).length >= 7, 'games'],
  ['r1', 'Lector', 'Прочитай 3 текста', () => Object.keys(S.read).length >= 3, 'read'], ['r8', 'Biblioteca', 'Прочитай 8 текстов', () => Object.keys(S.read).length >= 8, 'read'], ['w10', 'Escritor', 'Сделай 10 письменных заданий', () => cnt('write') >= 10, 'write'],
  ['k10', 'Buena voz', 'Скажи 10 фраз вслух', () => cnt('talk') >= 10, 'talk'], ['c100', 'Memoria', 'Повтори 100 карточек', () => cnt('cards') >= 100, 'cards'], ['c200', 'Diccionario', 'Выучи 200 слов в карточках', () => Object.values(S.srs).filter(x => x[0] >= 3).length >= 200, 'cards'],
  ['d5', 'En forma', 'Дойди до 5 уровня в тренажёре', () => Object.values(S.dr).some(x => x >= 5), 'drill'], ['d10', 'Máquina', 'Дойди до 10 уровня в тренажёре', () => Object.values(S.dr).some(x => x >= 10), 'drill'], ['hat', 'Con estilo', 'Купи первую вещь в магазине', () => S.own.length > 0, 'perfect'], ['shop15', 'Coleccionista', 'Собери 15 вещей', () => S.own.length >= 15, 'perfect'], ['shop50', 'Museo', 'Собери 50 вещей', () => S.own.length >= 50, 'perfect'], ['champ', 'Número uno', 'Получи приз недели', () => S.pz > 0, 'perfect'], ['hacks', 'Con labia', 'Пройди тренировку в 5 темах лайфхаков', () => Object.values(S.hk).filter(x => x >= 80).length >= 5, 'talk'], ['rich', 'Generoso', 'Подари другу вещь', () => cnt('gift') > 0, 'perfect']
];
function award() { for (const [id, t, d, ok, i] of ACH) if (!S.ach[id] && ok()) { S.ach[id] = Date.now(); toast(ART.medal(true, QIC[i]), t, d); } }

/* ---------- мой прогресс ---------- */
function me() {
  const L = levelOf(S.xp), q = weeklyQ(), days = [...Array(84)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 83 + i); return d; }), key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const from = days.findIndex(d => d.getDay() === 1), l = days.slice(from), v = d => S.log[key(d)]?.[0] || 0, last = days.slice(-7), top = Math.max(20, ...last.map(v)), min = Object.values(S.log).reduce((a, x) => a + (x[2] || 0), 0);
  const got = ACH.filter(a => S.ach[a[0]]).length;
  show(`<h1>Мой прогресс</h1><div class="set" style="margin-top:20px">${cardHtml(meCard(), `<div class="row next"><a class="btn sun" href="#shop">Магазин</a><span class="purse sm">${COIN}<b data-ntr>${coins()}</b></span></div>`)}<section class="card"><div class="lvl"><div class="ring" style="--p:${L.p}%"><b data-ntr>${L.n}</b></div><div><h2 lang="es">${L.name}</h2><p class="soft">До следующего уровня: ${L.left}</p></div></div>
  <div class="kpi"><span><b data-ntr>${S.xp}</b> <span>очков</span></span><span><span>Уроков пройдено:</span> <b data-ntr>${starred(1)}</b></span><span><span>Минут за 60 дней:</span> <b data-ntr>${Math.round(min / 60)}</b></span><span><span>Слов в памяти:</span> <b data-ntr>${Object.values(S.srs).filter(x => x[0] >= 3).length}</b></span></div></section>
  <section class="card"><h2>Цели на неделю</h2>${q.map(qRow).join('')}${chest(q, S.w.got, 'chestw', 150)}</section>
  <section class="card"><h2>Последние 7 дней</h2><div class="cols" role="img" aria-label="Очки за последние 7 дней">${last.map((d, i) => `<div class="${i === 6 ? 'now' : ''}"><span data-ntr>${v(d) || ''}</span><i style="--h:${v(d) / top * 78}%"></i><span lang="es">${'dlmxjvs'[d.getDay()].toUpperCase()}</span></div>`).join('')}</div></section>
  <section class="card"><h2>Календарь занятий</h2><p class="soft">Чем ярче, тем больше очков.</p><div class="heat" style="margin-top:12px">${l.map(d => { const x = v(d); return `<i class="${x ? x < 60 ? 'h1' : x < 150 ? 'h2' : 'h3' : ''}" title="${key(d)}: ${x}"></i>`; }).join('')}</div></section></div>
  <section class="sec"><h2>Достижения</h2><p class="lead"><span>Получено:</span> <b data-ntr>${got} / ${ACH.length}</b></p><div class="grid">${ACH.map(([id, t, d, , i], n) => `<div class="badge ${S.ach[id] ? '' : 'off'}" style="--i:${n}">${ART.medal(!!S.ach[id], QIC[i])}<span><b lang="es">${t}</b><small>${d}</small></span></div>`).join('')}</div></section>`);
  bindDash();
}

/* ---------- ещё игры ---------- */
const clean = w => w.es.replace(/^(el|la|los|las|un|una) /, ''), oneWord = w => /^[a-záéíóúñü]+$/i.test(clean(w));
const LET = [...'abcdefghijklmnñopqrstuvwxyz'], flat = s => s.toLowerCase().replace(/[áéíóúü]/g, c => 'aeiouu'['áéíóúü'.indexOf(c)]);
const some = (f, n) => { let l = pool().filter(f); if (l.length < n) l = UNITS.flatMap(u => u.list).filter(f); return shuffle(l); };
function globos() {
  const list = some(w => oneWord(w) && clean(w).length > 3 && clean(w).length < 12, 5).slice(0, 5); let r = 0, pts = 0, tm;
  const round = () => {
    const w = list[r], word = clean(w).toLowerCase(), left = new Set(flat(word)); let life = 6;
    show(`<div class="play">${gameTop(`Слово ${r + 1} из ${list.length}`, pts)}<div class="fly"><div class="up3">${[...Array(6)].map((_, i) => `<i class="bl" style="--a:${(i - 2.5) * 15}deg;background:${['#ff4a2e', '#ffcf24', '#ff5fa0', '#2fae6a', '#7a4fd6', '#fff'][i]}"></i>`).join('')}${bull('happy')}</div><div class="sea"></div></div>
    <p class="lead" style="text-align:center;margin:16px auto 0"><b>${esc(w.ru)}</b></p><div class="slots" lang="es" aria-label="${word.length}">${[...word].map(c => `<span data-c="${flat(c)}">&nbsp;</span>`).join('')}</div><div class="abc">${LET.map(c => `<button data-l="${c}">${c}</button>`).join('')}</div></div>`); bindQuit();
    let shut = false;
    const end = ok => { shut = true; $$('.slots span').forEach((s, i) => { s.textContent = word[i]; }); say(w.es); if (ok) { pts += life; confetti(); } $('#r').textContent = pts; tm = setTimeout(() => ++r < list.length ? round() : over(globos, `Угадано очков: ${pts} из ${list.length * 6}.`, pts * 3), ok ? 1500 : 2600); };
    const hit = c => {
      const b = $(`.abc [data-l="${c}"]`); if (shut || !b || b.disabled) return; b.disabled = true;
      if (left.delete(c)) { b.classList.add('good'); beep('ok'); $$(`.slots [data-c="${c}"]`).forEach(s => { s.textContent = word[$$('.slots span').indexOf(s)]; }); if (!left.size) end(true); }
      else { b.classList.add('wrong'); beep('no'); life--; $$('.bl')[life].classList.add('pop1'); $('.up3').style.setProperty('--y', 8 + life * 6 + '%'); if (!life) { $('.fly .bull').classList.replace('happy', 'sad'); end(false); } }
    };
    $$('.abc button').forEach(b => b.onclick = () => hit(b.dataset.l));
    const key = e => hit(flat(e.key)); addEventListener('keydown', key); stops.push(() => { removeEventListener('keydown', key); clearTimeout(tm); });
  };
  round();
}
function sopa() {
  const N = 9, list = some(w => oneWord(w) && clean(w).length > 2 && clean(w).length <= 8, 6).filter((w, i, a) => a.findIndex(x => flat(clean(x)) === flat(clean(w))) === i).slice(0, 12), g = Array(N * N).fill(''), put = [];
  for (const w of list) { if (put.length >= 6) break; const s = flat(clean(w)); for (let k = 0; k < 80; k++) { const [dx, dy] = [[1, 0], [0, 1], [1, 1]][rnd(3)], x = rnd(N - (s.length - 1) * dx), y = rnd(N - (s.length - 1) * dy); if (x < 0 || y < 0) continue; const at = [...s].map((c, i) => (y + i * dy) * N + x + i * dx); if (at.every((p, i) => !g[p] || g[p] === s[i])) { at.forEach((p, i) => { g[p] = s[i]; }); put.push({ w, at }); break; } } }
  g.forEach((c, i) => { if (!c) g[i] = 'aeiourslntcmdp'[rnd(14)]; });
  show(`<div class="play">${gameTop('Найдено: 0', '0 с')}<p class="soft" style="color:inherit;text-align:center">Нажми первую букву слова, потом последнюю.</p><div class="soup" lang="es">${g.map((c, i) => `<button data-i="${i}">${c}</button>`).join('')}</div><div class="find">${put.map((p, i) => `<span data-w="${i}"><span lang="es">${esc(clean(p.w))}</span> · <span data-ntr>${esc(p.w.ru)}</span></span>`).join('')}</div></div>`); bindQuit();
  let a = null, found = 0, sec = 0, tm; const iv = setInterval(() => { $('#r').textContent = ++sec + ' с'; }, 1000); stops.push(() => { clearInterval(iv); clearTimeout(tm); }); const B = $$('.soup button');
  B.forEach((b, i) => b.onclick = () => {
    if (a === null) { a = i; b.classList.add('sel'); return; }
    const p = put.findIndex(x => !x.ok && ((x.at[0] === a && x.at.at(-1) === i) || (x.at[0] === i && x.at.at(-1) === a))); B[a].classList.remove('sel'); a = null;
    if (p < 0) { beep('no'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
    put[p].ok = 1; put[p].at.forEach(x => B[x].classList.add('hit')); $(`[data-w="${p}"]`).classList.add('ok'); beep('ok'); say(put[p].w.es); $('#l').textContent = 'Найдено: ' + ++found;
    if (found === put.length) tm = setTimeout(() => over(sopa, `Все слова найдены за ${sec} с.`, Math.max(25, 90 - Math.floor(sec / 2))), 900);
  });
}
const TRAIN = '<svg viewBox="0 0 210 90" aria-hidden="true"><g fill="#2743e3"><rect x="4" y="26" width="84" height="46" rx="8"/><rect x="94" y="26" width="60" height="46" rx="8"/></g><path d="M158 26h14q34 8 34 46h-48z" fill="#ff4a2e"/><path d="M172 34q18 4 24 20h-24z" fill="#cfe8ff"/><g fill="#ffcf24"><rect x="14" y="36" width="16" height="14" rx="3"/><rect x="38" y="36" width="16" height="14" rx="3"/><rect x="62" y="36" width="16" height="14" rx="3"/><rect x="104" y="36" width="16" height="14" rx="3"/><rect x="128" y="36" width="16" height="14" rx="3"/></g><g fill="#171a4a"><circle cx="24" cy="74" r="9"/><circle cx="66" cy="74" r="9"/><circle cx="110" cy="74" r="9"/><circle cx="140" cy="74" r="9"/><circle cx="184" cy="74" r="9"/></g></svg>';
function tren() {
  const from = gameUnit < 0 ? open(UNITS) : [UNITS[gameUnit]]; let list = shuffle(from.flatMap(u => u.ex.filter(e => e[0] === 'b'))); if (list.length < 4) list = shuffle(open(UNITS).flatMap(u => u.ex.filter(e => e[0] === 'b'))); list = list.slice(0, 6);
  let r = 0, pts = 0, raf, tm; stops.push(() => {});
  const round = () => {
    const e = list[r], W0 = words(e[2]), alts = e[2].split('|').map(norm), time = 9000 + W0.length * 3500, t0 = performance.now(); let got = [], shut = false;
    show(`<div class="play">${gameTop(`Станция ${r + 1} из ${list.length}`, pts)}<div class="train">${TRAIN}</div><section class="card"><div class="big">${esc(e[1])}</div><div class="tiles line" id="line"></div><div class="tiles" id="bank">${shuffle(W0).map(w => `<button class="tile">${esc(w)}</button>`).join('')}</div><p id="msg" lang="es" class="soft" style="min-height:28px;margin-top:12px;font-weight:600" aria-live="polite"></p></section></div>`); bindQuit();
    const T = $('.train svg'), room = $('.train').clientWidth;
    const end = ok => { shut = true; cancelAnimationFrame(raf); if (ok) pts++; beep(ok ? 'ok' : 'no'); $('#msg').textContent = (ok ? '¡Bien! ' : '') + e[2].split('|')[0]; say(e[2].split('|')[0]); $('#r').textContent = pts; if (ok) T.style.transform = `translateX(${room + 220}px)`; tm = setTimeout(() => ++r < list.length ? round() : over(tren, `Поездов вовремя: ${pts} из ${list.length}.`, pts * 12), ok ? 1500 : 2800); };
    const run = n => { const p = (n - t0) / time; if (p >= 1) return end(false); T.style.transform = `translateX(${p * (room - 60) - 150}px)`; raf = requestAnimationFrame(run); }; raf = requestAnimationFrame(run); T.style.transition = 'none';
    const draw = () => { if (got.length === W0.length) { const s = norm(got.map(b => b.textContent).join(' ')); if (alts.includes(s)) { T.style.transition = ''; end(true); } else { beep('no'); $('#line').classList.remove('shake'); void $('#line').offsetWidth; $('#line').classList.add('shake'); } } };
    $$('#bank .tile').forEach(b => b.onclick = () => { if (shut) return; const i = got.indexOf(b); if (i >= 0) { got.splice(i, 1); $('#bank').append(b); } else { got.push(b); $('#line').append(b); } draw(); });
    stops.push(() => { shut = true; cancelAnimationFrame(raf); clearTimeout(tm); });
  };
  round();
}
function verdad() {
  const all = pool().length > 7 ? pool() : UNITS.flatMap(u => u.list); let cur, pts = 0, bad = 0, row = 0, left = 45;
  show(`<div class="play">${gameTop('45 с', '0')}<section class="card"><div id="nb" style="min-height:130px;display:grid;place-items:center"></div><div class="yn"><button data-y="1">Верно</button><button class="no" data-y="0">Неверно</button></div><p id="msg" class="soft" style="min-height:28px;margin-top:14px;text-align:center" aria-live="polite">Можно стрелками ← →</p></section></div>`); bindQuit();
  const next = () => { const w = all[rnd(all.length)], ok = Math.random() < .5, o = ok ? w : shuffle(all.filter(x => x.ru !== w.ru && x.es !== w.es))[0]; cur = { w, ok }; $('#nb').innerHTML = `<div class="eq"><span lang="es">${esc(w.es)}</span><small>${esc(o.ru)}</small></div>`; };
  const pick = y => { const ok = y === cur.ok; beep(ok ? 'ok' : 'no'); ok ? (pts++, row++) : (bad++, row = 0); $('#msg').textContent = ok ? row > 2 ? `Серия: ${row}` : '¡Bien!' : `${cur.w.es} = ${cur.w.ru}`; $('#r').textContent = pts; next(); };
  $$('.yn button').forEach(b => b.onclick = () => pick(b.dataset.y === '1')); const key = e => { if (e.key === 'ArrowLeft') pick(true); if (e.key === 'ArrowRight') pick(false); }; addEventListener('keydown', key);
  const iv = setInterval(() => { $('#l').textContent = --left + ' с'; if (left <= 0) over(verdad, `Верно: ${pts}, ошибок: ${bad}.`, Math.max(0, pts - bad) * 4); }, 1000); stops.push(() => { clearInterval(iv); removeEventListener('keydown', key); }); next();
}
function escucha() {
  const list = shuffle(pool().length > 7 ? pool() : UNITS.flatMap(u => u.list)), all = [...list]; let n = 0, pts = 0, tm; stops.push(() => clearTimeout(tm));
  const next = () => {
    const w = list.pop(), opts = shuffle([w.ru, ...shuffle([...new Set(all.map(x => x.ru))].filter(r => r !== w.ru)).slice(0, 3)]);
    show(`<div class="play">${gameTop(`Слово ${n + 1} из 10`, pts)}<section class="card" style="text-align:center"><button class="mic" id="hear" aria-label="Послушать" data-say="${esc(w.es)}">${I.sound}</button><p class="soft" style="margin-top:12px">Послушай и выбери перевод</p><p class="big" id="wd" lang="es" style="min-height:1.4em"></p><div class="four">${opts.map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></section></div>`); bindQuit(); say(w.es); stops.push(() => clearTimeout(tm));
    $$('.four .opt').forEach(b => b.onclick = () => { const ok = b.dataset.v === w.ru; if (ok) pts++; else b.classList.add('wrong', 'shake'); beep(ok ? 'ok' : 'no'); $$('.four .opt').forEach(x => { x.disabled = true; if (x.dataset.v === w.ru) x.classList.add('good'); }); $('#wd').textContent = w.es; $('#r').textContent = pts; n++; tm = setTimeout(() => n < 10 && list.length ? next() : over(escucha, `Услышано верно: ${pts} из ${n}.`, pts * 6), ok ? 900 : 2200); });
  };
  next();
}
const art1 = (bg, x) => `<rect width="112" height="112" rx="18" fill="${bg}"/>${x}`;
const MORE_GAMES = [
  { f: globos, t: 'Бык на шариках', d: 'Угадай слово по буквам. Каждая ошибка лопает шарик.', a: art1('#5ab6ff', '<g stroke="#fff" stroke-width="2"><path d="M56 78L34 40M56 78V34M56 78l22-38"/></g><ellipse cx="34" cy="32" rx="14" ry="17" fill="#ff4a2e"/><ellipse cx="78" cy="32" rx="14" ry="17" fill="#2743e3"/><ellipse cx="56" cy="24" rx="14" ry="17" fill="#ffcf24"/><circle cx="56" cy="88" r="13" fill="#8a4424"/><path d="M45 80l-7-8M67 80l7-8" stroke="#fbf0d3" stroke-width="5" stroke-linecap="round"/><path d="M0 104h112v8H0z" fill="#1c2fb0"/>') },
  { f: sopa, t: 'Суп из букв', d: 'Найди шесть слов в сетке из букв.', a: art1('#2fae6a', '<ellipse cx="56" cy="64" rx="44" ry="30" fill="#fff"/><ellipse cx="56" cy="60" rx="36" ry="21" fill="#ff8a3c"/><g fill="#fff" font-family="Arial" font-weight="800" font-size="19"><text x="32" y="62">Ñ</text><text x="52" y="72">A</text><text x="68" y="60">O</text><text x="48" y="54">S</text></g><path d="M36 26q-7-8 0-16M56 24q-7-8 0-16M76 26q-7-8 0-16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>') },
  { f: tren, t: 'Поезд фраз', d: 'Собери фразу, пока поезд не ушёл.', a: art1('#ffb27a', '<path d="M0 88h112v24H0z" fill="#3a3d7c"/><rect x="8" y="40" width="52" height="40" rx="8" fill="#2743e3"/><path d="M62 40h12q30 8 30 40H62z" fill="#ff4a2e"/><path d="M76 48q14 4 19 16H76z" fill="#cfe8ff"/><g fill="#ffcf24"><rect x="16" y="49" width="14" height="13" rx="3"/><rect x="38" y="49" width="14" height="13" rx="3"/></g><g fill="#171a4a"><circle cx="24" cy="82" r="8"/><circle cx="46" cy="82" r="8"/><circle cx="82" cy="82" r="8"/></g>') },
  { f: verdad, t: 'Верно или нет', d: '45 секунд. Перевод правильный или бык хитрит?', a: art1('#8f7aff', '<rect x="10" y="30" width="44" height="52" rx="12" fill="#1f9458" transform="rotate(-7 32 56)"/><rect x="58" y="30" width="44" height="52" rx="12" fill="#e0361b" transform="rotate(7 80 56)"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 58l8 8 13-18M70 48l18 17M89 47L70 66"/></g>') },
  { f: escucha, t: 'Угадай на слух', d: 'Слушай слово и выбирай перевод.', need: () => canSpeak(), a: art1('#ff5fa0', '<path d="M24 62a32 32 0 0 1 64 0" fill="none" stroke="#171a4a" stroke-width="8"/><rect x="14" y="56" width="20" height="34" rx="9" fill="#ffcf24"/><rect x="78" y="56" width="20" height="34" rx="9" fill="#ffcf24"/><path d="M48 60v20M56 52v36M64 60v20" stroke="#fff" stroke-width="6" stroke-linecap="round"/>') }
];

/* ---------- три уровня в каждом уроке ---------- */
const pips = u => S.stars[u.id] || S.lv[u.id] ? `<span class="pips" style="margin-top:8px;--c:var(--pri)" role="img" aria-label="Уровень ${Math.max(1, S.lv[u.id] || 0)} из 3">${[1, 2, 3].map(i => `<i class="${i <= Math.max(1, S.lv[u.id] || 0) ? 'on' : ''}"></i>`).join('')}</span>` : '';
const typed = w => /^[\p{L} ¿?¡!]+$/u.test(w.es) && w.es.length <= 24;
const askWord = (u, w) => ({ u: u.id, k: 't', ru: 1, q: `${w.ru} = ___${/^(el|la|los|las) /.test(w.es) ? ' (с артиклем)' : ''}`, a: w.es, ask: 'Впиши слово по-испански', why: '' });
const hearIt = (s, u) => ({ u, k: 't', say: s, q: '', a: s.replace(/[«»]/g, ''), ask: 'Послушай и напиши', why: '' });
const phrases = u => u.grammar.flatMap(g => g.ex).filter(e => !/[—«/()…]/.test(e) && e.length < 60);
function levelTasks(u, lv) {
  const E = u.ex.map((e, i) => fromKey(u.id + ':' + i)), kind = k => shuffle(E.filter(t => t.k === k)), W = shuffle(u.list.filter(typed)), P = shuffle(phrases(u)), v = canSpeak(), r = t => ({ ...t, key: null, k: 'r' }), all = lv === 2 ? 12 : 15;
  const l = lv === 2 ? [...(v ? W.slice(0, 3).map(w => hearIt(w.es, u.id)) : []), ...W.slice(3, 6).map(w => askWord(u, w)), ...kind('t').slice(0, 3), ...kind('b').slice(0, 2).map(r), ...kind('c').slice(0, 2)]
    : [...kind('b').slice(0, 4).map(r), ...kind('e').slice(0, 2).map(t => ({ ...r(t), fix: 1, q: t.q.replace(/\*/g, '') })), ...(v ? P.slice(0, 3).map(s => hearIt(s, u.id)) : []), ...kind('t').slice(0, 3), ...W.slice(0, 4).map(w => askWord(u, w))];
  const spare = W.slice(6).map(w => askWord(u, w)); while (l.length < all && spare.length) l.push(spare.pop());
  return shuffle(l).slice(0, all);
}
function startLevel(u, lv) {
  start({ kind: 'lv', title: u.title, tasks: levelTasks(u, lv), done: (R, p) => {
    const ok = p >= .75, fresh = ok && (S.lv[u.id] || 0) < lv; if (ok) S.lv[u.id] = Math.max(S.lv[u.id] || 0, lv); if (p >= .95) did('perfect'); if (fresh) gain(lv * 20); else save(); award();
    endCard(ok, ok ? `Уровень ${lv} пройден` : 'Почти получилось', `Верно с первого раза: ${R.right} из ${R.total}.${ok ? '' : ' Для уровня нужно 75%.'}`, [[ok && lv < 3 ? 'Уровень ' + (lv + 1) : 'Ещё раз', () => startLevel(u, ok && lv < 3 ? lv + 1 : lv)], ['К уроку', () => unit(u, 2)]]);
  } });
}
function endCard(ok, h, line, acts) {
  show(`<div class="play"><section class="card end">${bull(ok ? 'happy' : 'sad')}<h2>${h}</h2><p class="lead" style="margin:12px auto 0">${line}</p><div class="row">${acts.map((a, i) => `<button class="btn ${i ? 'alt' : ''}" data-e="${i}">${a[0]}</button>`).join('')}</div></section></div>`);
  $$('[data-e]').forEach(b => b.onclick = () => acts[b.dataset.e][1]()); beep(ok ? 'win' : 'no'); if (ok) confetti();
}
function unitLevels(u, body) {
  const s = S.stars[u.id] || 0, lv = Math.max(s ? 1 : 0, S.lv[u.id] || 0), L = [[1, 'Уровень 1', 'Выбирай, соединяй пары, собирай фразы. 10 заданий.', true], [2, 'Уровень 2', 'Пиши слова сам и понимай на слух. 12 заданий.', s > 0], [3, 'Уровень 3', 'Без подсказок: фразы целиком и диктант. 15 заданий.', lv > 1]];
  body.innerHTML = `<div class="lv3">${L.map(([n, t, d, ok]) => `<section class="card ${ok ? '' : 'lock'}"><h3>${t}${lv >= n ? ' ✓' : ''}</h3>${n === 1 ? stars(s) : ''}<p>${d}</p>${ok ? `<button class="btn ${lv >= n ? 'alt' : ''}" data-l="${n}">Начать</button>` : `<span class="soft">${n === 2 ? 'Сначала получи звезду на уровне 1' : 'Сначала пройди уровень 2'}</span>`}</section>`).join('')}</div>`;
  $$('[data-l]', body).forEach(b => b.onclick = () => +b.dataset.l === 1 ? startUnit(u) : startLevel(u, +b.dataset.l));
}

/* ---------- свои уроки и тексты админа ---------- */
const safe = s => String(s ?? '').replace(/[<>&"`]/g, '').trim();
const parsePairs = t => String(t || '').split('\n').map(l => l.split(/\s*=\s*/).map(safe)).filter(p => p.length === 2 && p[0] && p[1]).map(([es, ru]) => ({ es, ru }));
// «Yo ___ estudiante = soy | eres | es»: первый ответ верный. Один ответ: ученик пишет сам. Без пропуска: перевод фразы.
const parseEx = t => String(t || '').split('\n').map(l => { const i = l.indexOf('='); if (i < 0) return null; const q = safe(l.slice(0, i)), a = l.slice(i + 1).split('|').map(safe).filter(Boolean); if (!q || !a.length) return null; return q.includes('___') ? [a.length > 1 ? 'c' : 't', q, a.join('|'), ''] : ['b', q, a.join('|'), '', '']; }).filter(Boolean);
function makeUnit(u) {
  const list = parsePairs(u.words), rule = String(u.rule || '').split('\n').map(safe).filter(Boolean), ex = String(u.examples || '').split('\n').map(safe).filter(Boolean);
  return { title: safe(u.title), ru: safe(u.ru), tint: safe(u.tint), list, words: '', grammar: [{ t: 'Правило', x: rule.join('<br>') || 'Прочитай примеры и послушай их.', ex }], ex: parseEx(u.ex), talk: [{ q: `¿Qué sabes decir sobre «${safe(u.title)}»?`, easy: 'Di tres frases con las palabras de la lección.', start: list.slice(0, 3).map(w => w.es).join(', ') + '…' }] };
}
function makeStory(s) {
  const w = parsePairs(s.words); for (const x of w) if (!/\s/.test(x.es)) GL[low(x.es)] ||= { ru: x.ru, syn: '', base: '' };
  return { t: safe(s.t), d: safe(s.d), by: safe(s.by), lv: +s.lv === 2 ? 2 : 1, c: '#2743e3', p: String(s.text || '').split('\n').map(safe).filter(Boolean), ru: String(s.tr || '').split('\n').map(safe).filter(Boolean), phr: w.filter(x => /\s/.test(x.es)).map(x => x.es + '=' + x.ru), q: String(s.q || '').split('\n').map(l => { const i = l.indexOf('='); return i < 0 ? null : [safe(l.slice(0, i)), l.slice(i + 1).split('|').map(safe).filter(Boolean).join('|')]; }).filter(x => x && x[0] && x[1].includes('|')) };
}
