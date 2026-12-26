'use strict';
// Колокольчик, общие комнаты, личные сообщения, подарки и карточка человека. Только текст и смайлики.
const ROOMS = { plaza: ['La plaza', 'Общий чат для всех', '🌞', '#ffcf24'], espanol: ['Solo español', 'Пишем только по-испански, ошибаться можно', '💃', '#ff5fa0'], ayuda: ['Ayuda', 'Вопросы по урокам и домашке', '🙋', '#4fcfa0'] };
const EMOJI = [
  ['😀', '😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😋 😛 😜 🤪 😎 🤓 🧐 🤩 🥳 😏 😒 😔 😟 🙁 😣 😫 🥺 😢 😭 😤 😠 😡 🤯 😳 🥵 🥶 😱 😨 😰 🤗 🤔 🤭 🤫 😶 😐 😬 🙄 😴 🤤 😷 🤒 🤠 👻 💀 🤖 👽 🎃'],
  ['👍', '👍 👎 👌 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 👇 ☝️ ✋ 👋 🤝 👏 🙌 🙏 💪 ✍️ 🫶 👀 🧠 💃 🕺 🤷 🤦 🙋 🙆 🙅 🏃 🧑‍🎓 🧑‍🏫 🧑‍💻 🥷'],
  ['❤️', '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💕 💖 💘 💯 ✅ ❌ ❓ ❗ ⭐ 🌟 ✨ 🔥 💥 💫 ⚡ 🎉 🎊 🎁 🏆 🥇 🎯 🔔 💬 💡 📌 ⏰ 👑'],
  ['🐂', '🐂 🐮 🐶 🐱 🦊 🐻 🐼 🐨 🐯 🦁 🐷 🐸 🐵 🐔 🐧 🦉 🦄 🐝 🦋 🐢 🐙 🐬 🦈 🐉 🌵 🌴 🌹 🌻 🌸 🍀 🌙 ☀️ 🌧️ ❄️ 🌈 🌍'],
  ['🥘', '🥘 🌮 🌯 🍕 🍔 🍟 🥪 🥗 🍝 🍜 🍞 🥐 🧀 🥚 🍗 🍉 🍊 🍓 🍇 🍎 🥑 🌶️ 🍫 🍦 🎂 🍩 ☕ 🍵 🥤 🧃 ⚽ 🏀 🎾 🎮 🎸 🎵 📚 ✏️ ✈️ 🚗 🛵 🏖️ 🏠 🏫 📱 💻 📷 💰']
];
const QUICK = ['¡Hola! ¿Qué tal?', '¡Muy bien, gracias!', '¿Me ayudas, por favor?', '¿Qué significa esta palabra?', '¿Quedamos mañana?', '¡Buena suerte!', '¡Nos vemos!'], MARKS = [...'ñáéíóúü¿¡'];
const CHAT_ERR = { slow: 'Слишком быстро. Подожди полминуты.', muted: 'Админ запретил тебе писать на один день.', closed: 'Этот человек не принимает сообщения.', wait: 'Подожди ответа, потом можно писать дальше.', off: 'Админ пока выключил сообщения.', noname: 'Сначала впиши имя в настройках.', gone: 'Этого человека больше нет на сайте.', blocked: 'Доступ закрыт.', empty: 'Напиши от 1 до 500 знаков.' };
const chatErr = e => CHAT_ERR[Object.keys(CHAT_ERR).find(k => String(e?.message) === k)] || 'Не отправилось. Проверь интернет и нажми ещё раз.';
const hm = at => { const d = new Date(+at), n = new Date(), p = x => String(x).padStart(2, '0'); return d.toDateString() === n.toDateString() ? p(d.getHours()) + ':' + p(d.getMinutes()) : p(d.getDate()) + '.' + p(d.getMonth() + 1); };
// точка у аватарки: зелёная = на сайте, серая = нет. Рядом текст, как в мессенджерах
const dot = (on, pid = '') => `<i class="odot ${on ? 'on' : ''}" ${pid ? `data-p="${esc(pid)}"` : ''} role="img" aria-label="${on ? 'в сети' : 'не в сети'}"></i>`;
const avDot = x => `<span class="avd">${avatarHtml(x.avatar, x.nick, lookOf(x.look))}${dot(x.on)}</span>`;
function seenText(p) {
  if (p.on) return 'в сети'; if (p.seen === undefined) return 'не в сети'; if (p.seen === null) return 'был(а) недавно'; if (!+p.seen) return 'был(а) давно';
  const d = new Date(+p.seen), m = Math.round((Date.now() - d) / 60000), t = d.toTimeString().slice(0, 5), y = new Date(); y.setDate(y.getDate() - 1);
  return m < 1 ? 'был(а) только что' : m < 60 ? `был(а) ${m} мин назад` : d.toDateString() === new Date().toDateString() ? `был(а) сегодня в ${t}` : d.toDateString() === y.toDateString() ? `был(а) вчера в ${t}` : `последний раз ${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')} ${t}`;
}
const canChat = () => cloud.mode === 'supabase' && !!cloud.user && !ghost && !mine.block;

/* ---------- колокольчик ---------- */
let tick0, news = null, newsFor = '', openKey = '', pulseBusy = false, lastSeen = 0;
const TITLE = document.title, dmSum = () => (news?.dm || []).reduce((a, x) => a + +x.n, 0);
// новости самого сайта: письма админа и награды за последние две недели
const ownNews = () => [...(mine.mail || []).map(m => ({ k: 'mail', at: +m.at, text: m.text })), ...Object.entries(S.ach).filter(([, at]) => Date.now() - at < 12096e5).map(([id, at]) => ({ k: 'ach', at, a: ACH.find(x => x[0] === id) })).filter(x => x.a)].sort((a, b) => b.at - a.at).slice(0, 12);
const bellSum = () => dmSum() + (news?.re.length || 0) + ownNews().filter(x => x.at > S.bell).length;
function drawBell() {
  const put = (el, n) => { if (!el) return; el.hidden = !n; el.textContent = n > 99 ? '99+' : n; }, n = ghost ? 0 : bellSum(), c = dmSum() + (news?.re.length || 0);
  $$('.bell').forEach(b => { put($('.cnt', b), n); b.classList.toggle('ring1', n > 0); b.onclick = () => bellPanel($('#bellp').hidden); });
  $$('.tab .cnt').forEach(e => put(e, c)); document.title = c ? `(${c}) ${TITLE}` : TITLE;
}
async function pollBell() {
  markVisit();
  if (!canChat()) { news = null; newsFor = ''; return drawBell(); }
  if (pulseBusy) return; pulseBusy = true; const id = cloud.user.id, was = cloud.social;
  try {
    const r = await cloud.pulse(S.gl); if (cloud.user?.id !== id || !r) return; const first = newsFor !== id; if (first) lastSeen = 0; newsFor = id; news = r;
    if (!was) save(); // внешность уходит на сервер, как только он её умеет
    takeGifts(r.gifts);
    if (tick0 !== undefined && !first && r.tick !== undefined && r.tick !== tick0) cloud.mine().then(m => { if (m && cloud.user?.id === id) { mine = m; arrive(); } }).catch(() => {}); tick0 = r.tick; // админ дал монеты, приз или написал
    const inbox = [...r.dm.map(x => ({ ...x, to: x.pid })), ...r.re.map(x => ({ ...x, to: x.room }))], fresh = inbox.filter(x => x.id > lastSeen && !(x.to === openKey && !document.hidden)); lastSeen = Math.max(lastSeen, ...inbox.map(x => x.id));
    if (fresh.length) first ? toast(MAIL_IC, 'Новые сообщения', `Непрочитанных: ${dmSum() + r.re.length}`) : ring1(fresh[0]);
    drawBell(); if (!$('#bellp').hidden) bellPanel(true); document.dispatchEvent(new Event('news'));
  } catch (e) { if (cloud.social) console.error(e); else drawBell(); } finally { pulseBusy = false; }
}
function ring1(x) {
  if (S.msgs !== 'off') beep('msg');
  if (document.hidden && window.Notification?.permission === 'granted') { try { const n = new Notification(x.nick || '¡Vamos, UWED!', { body: x.body, icon: 'logo.svg', tag: 'vamos' }); n.onclick = () => { focus(); location.hash = 'chat-' + x.to; n.close(); }; } catch {} } // в Chrome на Android так нельзя, там остаётся звук и цифра
  else toast(MAIL_IC, x.nick || 'Новое сообщение', x.body, 5000);
}
setInterval(() => { if (!document.hidden || window.Notification?.permission === 'granted' && Date.now() % 60000 < 25000) pollBell(); }, 25000);
addEventListener('visibilitychange', () => { if (!document.hidden) pollBell(); });
// отметка «я на сайте» для админки: только когда вкладка открыта и человек что-то делал последние 5 минут
let touched = Date.now(), visitAt = 0, visitFor = '', visitOff = false;
async function markVisit() {
  const id = cloud.user?.id; if (cloud.mode !== 'supabase' || !id || ghost || visitOff || document.hidden || Date.now() - touched > 3e5 || visitFor === id && Date.now() - visitAt < 40000) return;
  visitAt = Date.now() - (visitFor === id ? 0 : 30000); visitFor = id; try { // первый раз повторяем скоро: у нового ученика профиль ещё не создан
    visitOff = !await cloud.visit(); } catch {}
}
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(e => addEventListener(e, () => { touched = Date.now(); }, { passive: true, capture: true }));
setInterval(markVisit, 15000); addEventListener('visibilitychange', () => { if (!document.hidden) { touched = Date.now(); markVisit(); } });
function takeGifts(l) {
  if (!l?.length) return;
  for (const g of l) { const it = Object.hasOwn(BYKEY, g.gift) && BYKEY[g.gift]; if (!it || g.id <= S.gl) continue; const dup = has(it); dup ? S.bonus += Math.round(it.p / 2) : S.own.push(it.key); toast(`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="26" width="44" height="30" rx="5" fill="#ff4a2e"/><path d="M8 18h48v11H8zM28 18h8v38h-8z" fill="#ffcf24"/><path d="M32 18C20 4 12 12 20 18zM32 18C44 4 52 12 44 18z" fill="#ff5fa0"/></svg>`, `${g.nick}: подарок!`, dup ? `${it.es} уже есть, поэтому +${Math.round(it.p / 2)} монет` : `${it.es} (${itName(it)}). Надень в магазине.`, 6500); beep('win'); }
  S.gl = Math.max(S.gl, ...l.map(g => g.id)); save();
}
function bellPanel(on) {
  const p = $('#bellp'); $$('.bell').forEach(b => b.setAttribute('aria-expanded', on)); if (!on) { p.hidden = true; return; }
  const since = S.bell, row = (href, icon, title, text, at, n) => `<a class="nrow ${n ? 'new' : ''}" href="${href}">${icon}<span><b>${title}</b><small>${text}</small></span><time data-ntr>${hm(at)}</time></a>`;
  const list = [...(news?.dm || []).map(x => [x.at, row('#chat-' + x.pid, avatarHtml(x.avatar, x.nick, lookOf(x.look)), nameHtml(x.nick, lookOf(x.look)) + (x.n > 1 ? ` <i class="cnt" data-ntr>${x.n}</i>` : ''), `<span data-ntr>${esc(x.body)}</span>`, x.at, 1)]), ...(news?.re || []).map(x => [x.at, row('#chat-' + x.room, avatarHtml(x.avatar, x.nick, lookOf(x.look)), nameHtml(x.nick, lookOf(x.look)) + ` <span class="soft" data-ntr>· ${ROOMS[x.room][0]}</span>`, `<span>Ответ тебе:</span> <span data-ntr>${esc(x.body)}</span>`, x.at, 1)]),
    ...(ghost ? [] : ownNews()).map(x => [x.at, x.k === 'mail' ? row('#me', MAIL_IC, 'Сообщение от админа', `<span data-ntr>${esc(x.text)}</span>`, x.at, x.at > since) : row('#me', ART.medal(true, QIC[x.a[4]]), `<span lang="es">${x.a[1]}</span>`, x.a[2], x.at, x.at > since)])].sort((a, b) => b[0] - a[0]);
  const ask = canChat() && cloud.social && window.Notification?.permission === 'default';
  p.innerHTML = `<div class="head"><h2>Уведомления</h2><button class="x" aria-label="Закрыть">✕</button></div>${list.map(x => x[1]).join('') || '<p class="soft" style="padding:14px 6px">Пока тихо. Здесь появятся сообщения, ответы и награды.</p>'}<div class="row"><a class="btn" href="#chat">Все сообщения</a>${ask ? '<button class="link" id="nask">Показывать, когда я в другой вкладке</button>' : ''}</div>`;
  p.hidden = false; $('.x', p).onclick = () => bellPanel(false); $$('a', p).forEach(a => a.onclick = () => bellPanel(false));
  if ($('#nask')) $('#nask').onclick = async () => { await Notification.requestPermission(); bellPanel(true); };
  S.bell = Date.now(); save(); const last = Math.max(0, ...(news?.re || []).map(x => x.id)); if (last) cloud.chat.read('bell', last).catch(() => {}); if (news) news = { ...news, re: [] }; drawBell();
}
document.addEventListener('click', e => { const p = $('#bellp'); if (!p.hidden && !e.target.closest('#bellp,.bell')) bellPanel(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') bellPanel(false); });

/* ---------- карточка человека ---------- */
document.addEventListener('click', e => { const b = e.target.closest?.('[data-who]'); if (b) person(b.dataset.who); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('[data-who][tabindex]')) { e.preventDefault(); person(e.target.dataset.who); } });
async function person(pid) {
  if (!canChat() || !cloud.social) return; let r; try { r = await cloud.chat.person(pid); } catch (e) { return toast(MAIL_IC, 'Не получилось', chatErr(e)); }
  if (r.mine) return modal(cardHtml(meCard(), '<div class="row next"><a class="btn sun" href="#shop">Магазин</a><a class="btn alt" href="#settings">Настройки</a></div>'));
  const d = modal(cardHtml({ ...r, lk: lookOf(r.look) }, `<div class="row next">${r.shut ? '' : r.dm ? `<a class="btn" href="#chat-${esc(pid)}">Написать</a><button class="btn alt" id="gv">Подарить</button>` : '<p class="soft">Личные сообщения закрыты.</p>'}<button class="link" id="bl">${r.shut ? 'Разблокировать' : 'Заблокировать'}</button>${r.uid ? '<button class="link" id="ad">Открыть в админке</button>' : ''}</div>${r.shut ? '<p class="soft">Вы не видите сообщения друг друга.</p>' : ''}`));
  if ($('#gv', d)) $('#gv', d).onclick = () => giftBox(pid, r.nick);
  $('#bl', d).onclick = async e => { const b = e.target; if (!r.shut && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Точно заблокировать?'; return; } try { await cloud.chat.block(pid, !r.shut); d.close(); pollBell(); if (view.startsWith('chat')) route(); } catch (x) { toast(MAIL_IC, 'Не получилось', chatErr(x)); } };
  if ($('#ad', d)) $('#ad', d).onclick = () => { openId = r.uid; atab = 'users'; d.close(); location.hash = 'admin'; };
}
function giftBox(pid, nick) {
  const l = ITEMS.filter(x => x.p && !NEEDS[x.key] && x.p <= coins() && levelOf(S.xp).n >= x.lv).sort((a, b) => a.p - b.p), d = modal(`<h2><span>Подарок для</span> <span data-ntr>${esc(nick)}</span></h2><p class="purse sm">${COIN}<b data-ntr>${coins()}</b></p>${l.length ? `<div class="goods mini">${l.map(x => `<button class="good r${rarity(x.p)}" data-g="${x.key}"><span class="gp g-${x.type}">${pic(x)}</span><b lang="es" data-ntr>${x.es}</b><span class="pr">${COIN}<b data-ntr>${x.p}</b></span></button>`).join('')}</div><p class="err" aria-live="polite"></p><div class="row"><button class="btn sun" id="gsend" disabled>Выбери вещь</button></div>` : '<p style="margin-top:12px">Пока не хватает монет. Реши пару уроков и возвращайся.</p>'}`, 'wide');
  let it = null; $$('[data-g]', d).forEach(b => b.onclick = () => { it = BYKEY[b.dataset.g]; $$('[data-g]', d).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#gsend', d).disabled = false; $('#gsend', d).textContent = `Подарить за ${it.p}`; });
  if ($('#gsend', d)) $('#gsend', d).onclick = async e => { if (!it || coins() < it.p) return; e.target.disabled = true; try { await cloud.chat.send(pid, '🎁 ' + it.es, { gift: it.key }); S.spent += it.p; did('gift'); save(); beep('coin'); d.close(); location.hash === '#chat-' + pid ? route() : location.hash = 'chat-' + pid; } catch (x) { e.target.disabled = false; $('.err', d).textContent = chatErr(x); } };
}

/* ---------- страница сообщений ---------- */
function mensajes(key = '') {
  const card = (t, b = '') => show(`<h1>Сообщения</h1><section class="card" style="margin-top:20px"><p>${t}</p>${b ? `<div class="row next">${b}</div>` : ''}</section>`);
  if (cloud.mode !== 'supabase') return card('Общение работает на сайте в интернете, там у каждого свой аккаунт.', cloud.mode === 'claude' ? '<a class="btn" href="https://vamos-uwed.github.io/#chat" target="_blank" rel="noopener">Открыть сайт</a>' : '');
  if (!canChat()) return card('Войди или зарегистрируйся, чтобы писать другим.', '<button class="btn red" id="cg">Войти</button>'), $('#cg').onclick = () => gate('start');
  if (!news) { card('Загружаю'); const go = () => { if (view.startsWith('chat')) news ? mensajes(key) : card(cloud.social ? 'Сообщения сейчас не загрузились. Обнови страницу.' : cloud.admin ? 'Сообщения ещё не включены. Выполни новый schema.sql в Supabase, раздел SQL Editor.' : 'Сообщения скоро появятся.'); }; pulseBusy ? document.addEventListener('news', go, { once: true }) : pollBell().then(go); return; }
  if (!news.on && !cloud.admin) return card('Админ пока выключил сообщения.');
  const wide = matchMedia('(min-width:900px)').matches, shown = key || (wide ? 'plaza' : ''); if (key && !ROOMS[key] && !/^[0-9a-f-]{36}$/.test(key)) key = '';
  show(`<div class="chatw ${key ? 'one' : ''}"><aside class="clist"><h1>Сообщения</h1><div class="card" id="cl"><p class="wait">Загружаю</p></div></aside><section class="card conv" id="conv">${shown ? '' : '<p class="soft">Выбери комнату или человека.</p>'}</section></div>`);
  let folk = null, folkAt = 0; const pics = {};
  // список людей обновляем раз в 40 секунд, фото загружаем только первый раз
  const people = async () => { if (Date.now() - folkAt < 40000) return; folkAt = Date.now(); const l = await cloud.chat.people(!folk).catch(() => null); if (!l) return; if (!folk) l.forEach(x => { pics[x.pid] = x.avatar; }); folk = l.map(x => ({ ...x, avatar: x.avatar || pics[x.pid] || '' })); };
  const list = () => Promise.all([cloud.chat.home(), people()]).then(([h]) => { const box = $('#cl'); if (!box || !h) return; const rn = news?.rooms || {};
    box.innerHTML = Object.entries(ROOMS).map(([k, [t, d, e, c]]) => `<a class="crow" href="#chat-${k}" ${k === shown ? 'aria-current="true"' : ''}><span class="room" style="background:${c}" aria-hidden="true" data-ntr>${e}</span><span><b lang="es">${t}</b><small>${h.rooms[k] ? `<span data-ntr>${esc(h.rooms[k].nick)}: ${esc(h.rooms[k].last)}</span>` : d}</small></span>${rn[k] && k !== shown ? `<i class="cnt quiet" data-ntr>${rn[k]}</i>` : ''}</a>`).join('') + '<h2>Личные</h2>' + (h.dialogs.map(x => `<a class="crow" href="#chat-${x.pid}" ${x.pid === shown ? 'aria-current="true"' : ''}>${avDot(x)}<span><b>${nameHtml(x.nick, lookOf(x.look))}</b><small>${x.mine ? '<span>Ты:</span> ' : ''}<span data-ntr>${esc(x.last)}</span></small></span>${+x.n && x.pid !== shown ? `<i class="cnt" data-ntr>${x.n}</i>` : `<time data-ntr>${hm(x.at)}</time>`}</a>`).join('') || '<p class="soft" style="padding:6px">Пока пусто. Нажми на человека в рейтинге или в чате и напиши ему.</p>') + (folk?.length ? `<h2><span>Люди</span> <small class="soft"><span>на сайте:</span> <span data-ntr>${folk.filter(x => x.on).length}</span></small></h2>` + folk.map(x => `<button class="crow" data-who="${esc(x.pid)}">${avDot(x)}<span><b>${nameHtml(x.nick, lookOf(x.look))}</b><small>${seenText(x)}</small></span></button>`).join('') : ''); }).catch(e => { console.error(e); });
  list(); document.addEventListener('news', list); stops.push(() => { document.removeEventListener('news', list); openKey = ''; });
  if (shown) talk1(shown, list);
}
function talk1(key, relist) {
  const room = ROOMS[key], box = $('#conv'); openKey = key; let msgs = [], people = {}, peer = null, read = 0, re = null, busy = false, more = true, idle = 0;
  box.innerHTML = `<header class="chead"><a class="back" href="#chat" aria-label="Все сообщения">←</a><div class="cwho">${room ? `<span class="room" style="background:${room[3]}" aria-hidden="true" data-ntr>${room[2]}</span><span><b lang="es">${room[0]}</b><small>${room[1]}</small></span>` : ''}</div>${room ? '' : '<button class="btn alt" id="cgift">Подарить</button>'}</header><div class="cmsgs" id="cm" tabindex="0" role="log" aria-live="polite"><p class="wait">Загружаю</p></div><div id="ccomp"></div>`;
  const cm = $('#cm'), pow = () => box.isConnected && $('#cm') === cm;
  const draw = stick => {
    const from = cm.scrollHeight - cm.scrollTop, low = from - cm.clientHeight < 90; let day = '', prev = '', pt = 0;
    cm.innerHTML = (more && msgs.length >= 60 ? '<button class="link" id="cold">Показать раньше</button>' : '') + msgs.map(m => {
      const p = people[m.pid] || {}, lk = lookOf(p.look), d = new Date(m.at).toDateString(), sep = d !== day ? `<p class="cday" data-ntr>${new Date(m.at).toLocaleDateString(S.lang === 'en' ? 'en' : 'ru', S.lang === 'uz' ? { day: '2-digit', month: '2-digit' } : { day: 'numeric', month: 'long' })}</p>` : '', head = sep || prev !== m.pid || m.at - pt > 6e5; day = d; prev = m.pid; pt = m.at;
      const it = m.gift && Object.hasOwn(BYKEY, m.gift) && BYKEY[m.gift], big = !it && m.body.length < 16 && /\p{Extended_Pictographic}/u.test(m.body) && !/[\p{L}\p{N}.,!?]/u.test(m.body);
      return `${sep}<div class="cmsg ${m.mine ? 'mine' : ''} ${head ? 'hd' : ''}" data-id="${m.id}">${m.mine ? '' : head ? `<button class="cav" data-who="${esc(m.pid)}" aria-label="${esc(p.nick)}">${avatarHtml(p.avatar, p.nick, lk)}${dot(p.on, m.pid)}</button>` : '<span class="cav"></span>'}<div class="cbody">${head && !m.mine ? `<p class="cname">${nameHtml(p.nick, lk)} ${tagHtml(lk, p.adm)}</p>` : ''}<div class="msg ${m.mine ? 'me' : ''} ${big ? 'bigem' : lk.m ? 'b-' + lk.m : ''}">${m.re ? `<span class="cre"><b data-ntr>${esc(m.re.nick)}</b> <span data-ntr>${esc(m.re.body)}</span></span>` : ''}${it ? `<span class="cgi"><span class="gp g-${it.type}">${pic(it)}</span><span><b>Подарок</b><br><span lang="es" data-ntr>${it.es}</span></span></span>` : `<span data-ntr>${esc(m.body)}</span>`}</div><p class="cmeta"><time data-ntr>${new Date(m.at).toTimeString().slice(0, 5)}${m.mine && peer ? (m.id <= read ? ' ✓✓' : ' ✓') : ''}</time><button class="cdots" data-m="${m.id}" aria-label="Действия">⋯</button></p></div></div>`;
    }).join('') || '<p class="soft cempty">Здесь пока пусто. Начни разговор!</p>';
    if (stick || low) cm.scrollTop = cm.scrollHeight; else cm.scrollTop = cm.scrollHeight - from;
    $$('.cdots', cm).forEach(b => b.onclick = () => acts(b, msgs.find(m => m.id === +b.dataset.m)));
    if ($('#cold', cm)) $('#cold', cm).onclick = async () => { const r = await cloud.chat.list(key, 0, msgs[0].id).catch(() => null); if (!r || !pow()) return; more = r.msgs.length >= 60; msgs = [...r.msgs, ...msgs]; people = { ...r.people, ...people }; draw(); };
  };
  const acts = (b, m) => {
    const old = $('.cacts', cm), same = old?.previousElementSibling === b.parentNode; old?.remove(); if (same || !m) return; const d = document.createElement('div'); d.className = 'cacts';
    d.innerHTML = `${room ? '<button data-c="re">Ответить</button>' : ''}<button data-c="cp">Скопировать</button>${m.mine || cloud.admin && room ? '<button data-c="del">Удалить</button>' : ''}${m.mine ? '' : '<button data-c="rep">Пожаловаться</button>'}`; b.parentNode.after(d); d.scrollIntoView({ block: 'nearest' });
    $$('button', d).forEach(x => x.onclick = async () => { const c = x.dataset.c;
      try {
        if (c === 're') { re = m; draftRe(); $('#ctext')?.focus(); } else if (c === 'cp') await navigator.clipboard.writeText(m.body);
        else if (!x.dataset.sure) { x.dataset.sure = 1; x.textContent = c === 'del' ? 'Точно удалить?' : 'Отправить админу?'; return; }
        else if (c === 'del') { await cloud.chat.remove(m.id); msgs = msgs.filter(y => y !== m); draw(); relist(); } else { await cloud.chat.report(m.id); toast(ART.medal(true, QIC.tasks), 'Спасибо', 'Админ посмотрит это сообщение.'); }
        d.remove();
      } catch (e) { toast(MAIL_IC, 'Не получилось', chatErr(e)); } });
  };
  const pull = async stick => {
    if (busy) return; busy = true;
    try {
      const last = msgs.at(-1)?.id || 0, r = await cloud.chat.list(key, last); if (!pow()) return; const ids = new Set(r.ids), low1 = r.ids[0] || 0, n = msgs.length, was = read;
      msgs = msgs.filter(m => m.id < low1 && r.ids.length >= 60 || ids.has(m.id)); const gone = n !== msgs.length, add = r.msgs.filter(m => !msgs.some(x => x.id === m.id)); msgs.push(...add); people = { ...people, ...r.people }; read = +r.read || 0;
      if (r.now) for (const [k, on] of Object.entries(r.now)) { if (people[k]) people[k].on = on; $$('.odot', cm).forEach(e => { if (e.dataset.p === k && e.classList.contains('on') !== on) { e.classList.toggle('on', on); e.setAttribute('aria-label', on ? 'в сети' : 'не в сети'); } }); }
      if (r.peer) { const p = peer = { ...(peer || {}), ...r.peer, avatar: r.peer.avatar || peer?.avatar || '' }, lk = lookOf(p.look), h = `<button class="pbtn" data-who="${esc(p.pid)}">${avDot(p)}<span><b>${nameHtml(p.nick, lk)} ${tagHtml(lk, p.adm)}</b><small class="${p.on ? 'here' : ''}">${seenText(p)}</small></span></button>`, w = $('.cwho', box); if (w.dataset.h !== h) { w.dataset.h = h; w.innerHTML = h; } }
      if (!last || add.length || gone || was !== read) draw(!last || stick); idle = add.length ? 0 : idle + 1;
      if (!document.hidden && (add.length || !last)) { await cloud.chat.read(key, Math.max(0, ...r.ids)); if (news) { news.dm = news.dm.filter(x => x.pid !== key); news.re = news.re.filter(x => x.room !== key); if (room) news.rooms[key] = 0; } drawBell(); relist(); }
    } catch (e) { console.error(e); if (pow() && !msgs.length) cm.innerHTML = `<p class="soft cempty">${Object.hasOwn(CHAT_ERR, e?.message) ? chatErr(e) : 'Сообщения сейчас не загрузились. Обнови страницу.'}</p>`; } finally { busy = false; }
  };
  let turn = 0; const tm = setInterval(() => { if (!document.hidden && (idle < 30 || ++turn % 3 === 0)) pull(); }, 4000); stops.push(() => clearInterval(tm));
  const draftRe = () => { const x = $('#crebox'); if (!x) return; x.hidden = !re; x.innerHTML = re ? `<span><b data-ntr>${esc(people[re.pid]?.nick || '')}</b> <span data-ntr>${esc(re.body.slice(0, 80))}</span></span><button class="x" aria-label="Не отвечать">✕</button>` : ''; if (re) $('.x', x).onclick = () => { re = null; draftRe(); }; };
  const comp = () => {
    const c = $('#ccomp');
    if (!S.nick) { c.innerHTML = '<div class="crules"><p>Сначала впиши имя, чтобы тебя узнали.</p><a class="btn" href="#settings">Настройки</a></div>'; return; }
    if (!S.chr) { c.innerHTML = '<div class="crules"><p><b>Правила простые.</b> Пиши вежливо, без оскорблений и рекламы. Не отправляй пароли, адреса и номера карт. Комнаты читают все. Личную переписку в админке не видно, но если на сообщение пожаловались, админ его прочитает.</p><button class="btn" id="crule">Понятно</button></div>'; $('#crule').onclick = () => { S.chr = 1; save(); comp(); }; return; }
    c.innerHTML = `<div class="cre" id="crebox" hidden></div><div class="cemo" id="cemo" hidden></div><form class="cform"><button type="button" class="cbtn" id="cem" aria-label="Смайлики" aria-expanded="false" data-ntr>😀</button><textarea id="ctext" rows="1" maxlength="500" aria-label="Сообщение" placeholder="${key === 'espanol' ? 'Escribe en español…' : 'Сообщение…'}"></textarea><button class="cbtn send" aria-label="Отправить"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20l19-8L3 4v6l11 2-11 2z"/></svg></button></form><p class="err" aria-live="polite"></p>`;
    const t = $('#ctext'), grow = () => { t.style.height = 'auto'; t.style.height = Math.min(130, t.scrollHeight + 4) + 'px'; }, put = x => { const a = t.selectionStart, b = t.selectionEnd; if (t.value.length + x.length > 500) return; t.setRangeText(x, a, b, 'end'); grow(); };
    t.oninput = grow; t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && matchMedia('(pointer:fine)').matches) { e.preventDefault(); $('.cform').requestSubmit(); } };
    const em = $('#cemo'), openE = g => { let used = []; try { used = JSON.parse(localStorage.getItem('vamos-emo')) || []; } catch {}
      em.innerHTML = `<div class="cetabs">${EMOJI.map((x, i) => `<button type="button" data-eg="${i}" aria-pressed="${i === g}" data-ntr>${x[0]}</button>`).join('')}<button type="button" data-eg="q" aria-pressed="${g === 'q'}" data-ntr>¿ñ?</button></div><div class="cegrid ${g === 'q' ? 'q' : ''}" data-ntr>${g === 'q' ? MARKS.map(x => `<button type="button" data-e="${x}">${x}</button>`).join('') + QUICK.map(x => `<button type="button" class="ph" lang="es" data-e="${x} ">${x}</button>`).join('') : [...new Set([...(g ? [] : used), ...EMOJI[g][1].split(' ')])].map(x => `<button type="button" data-e="${x}">${x}</button>`).join('')}</div>`;
      $$('[data-eg]', em).forEach(b => b.onclick = () => openE(b.dataset.eg === 'q' ? 'q' : +b.dataset.eg)); $$('[data-e]', em).forEach(b => b.onclick = () => { put(b.dataset.e); if (g !== 'q') try { localStorage.setItem('vamos-emo', JSON.stringify([...new Set([b.dataset.e, ...used])].slice(0, 8))); } catch {} }); };
    $('#cem').onclick = e => { em.hidden = !em.hidden; e.currentTarget.setAttribute('aria-expanded', !em.hidden); if (!em.hidden) openE(0); };
    $('.cform').onsubmit = async e => { e.preventDefault(); const v = t.value.trim(), b = $('.send', box), er = $('.err', box); if (!v || b.disabled) return; b.disabled = true; er.textContent = '';
      try { await cloud.chat.send(key, v, { re: re?.id || null }); if (!pow()) return; t.value = ''; grow(); re = null; draftRe(); em.hidden = true; idle = 0; beep('tap'); while (busy) await new Promise(r => setTimeout(r, 60)); await pull(true); } catch (x) { if (er.isConnected) er.textContent = chatErr(x); } finally { b.disabled = false; if (matchMedia('(pointer:fine)').matches) t.focus(); } };
  };
  comp(); pull(true); if ($('#cgift')) $('#cgift').onclick = () => giftBox(key, peer?.nick || '');
}
