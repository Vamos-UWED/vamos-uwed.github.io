'use strict';
// Внешность человека, карточка, магазин, подарок дня и пиньята. Сами вещи лежат в items.js.

/* ---------- внешность ---------- */
// S.look: что надето, по одной вещи каждого вида; шапка хранится отдельно в S.hat, аватарка в S.avatar
const myLook = () => { const w = prize()?.p.split(',')[0]; return { ...S.look, h: S.hat, ...(WINS[w] ? { w } : {}) }; };
const LOOK_KEYS = ['h', 'f', 't', 'n', 'b', 'g', 'k', 'c', 's', 'p', 'm'];
const lookStr = () => { const l = myLook(); return LOOK_KEYS.filter(k => l[k]).map(k => k + ':' + l[k]).join(','); };
// чужая внешность приходит с сервера: берём только коды вещей, которые есть в каталоге
const lookOf = s => { const o = {}; for (const x of String(s || '').split(',')) { const [k, v] = x.split(':'); if (k === 'w' && Object.hasOwn(WINS, v)) o.w = v; if (LOOK_KEYS.includes(k) && Object.hasOwn(BYKEY, itemKey(k, v)) && BYKEY[itemKey(k, v)].type === k) o[k] = v; } return o; };
const has = it => it.p === 0 || S.own.includes(it.key), wearing = it => it.type === 'a' ? S.avatar === it.id : it.type === 'h' ? S.hat === it.id : S.look[it.type] === it.id;
const itName = it => it.tr[S.lang] || it.tr.ru;

const isBull = a => /^a[0-3]$/.test(a || '');
function avatarHtml(a, nick, lk = {}) {
  const m = /^a(\d+)$/.exec(a || ''), x = m && AV[m[1]];
  const in1 = isPhoto(a) ? `<img class="av" src="${a}" alt="">` : !x ? `<span class="av" data-ntr>${esc([...(nick || '?').trim()][0]?.toUpperCase() || '?')}</span>`
    : `<span class="av" style="background:${x[0]}">${x[1] ? `<svg viewBox="0 0 64 64">${x[1]}</svg>` : `<svg viewBox="${lk.h && lk.h !== 'gafas' ? '-26 -54 252 226' : '-6 -8 212 190'}">${ART.bull(lk)}</svg>`}</span>`;
  const hat = lk.h && !isBull(a) && ART.HATS[lk.h]?.[2], helm = lk.h === 'astronauta';
  return `<span class="pf" aria-hidden="true">${in1}${lk.w ? `<svg class="fr win" viewBox="0 0 100 100">${WINS[lk.w].f}</svg>` : lk.f && FRAMES[lk.f] ? `<svg class="fr" viewBox="0 0 100 100">${FRAMES[lk.f]}</svg>` : ''}${hat ? `<svg class="ha ${helm ? 'helm' : ''}" viewBox="${helm ? '-10 -28 220 220' : '0 -60 200 110'}">${hat}</svg>` : ''}</span>`;
}
const nameHtml = (nick, lk = {}) => nick ? `<span data-ntr${lk.n || lk.w ? ` class="nc n-${lk.w ? WINS[lk.w].n : lk.n}"` : ''}>${esc(nick)}</span>` : '<span>Ученик</span>';
const tagHtml = (lk = {}, adm) => { const it = lk.t && BYKEY['t-' + lk.t]; return (adm ? '<span class="tg adm" data-ntr>ADMIN</span>' : '') + (lk.w ? `<span class="tg wt w-${lk.w}" lang="es" data-ntr>TOP 1</span> ` : '') + (it ? `<span class="tg r${NEEDS[it.key] ? 'x' : rarity(it.p)} t-${it.id}" lang="es" data-ntr title="${esc(itName(it))}">${it.es}</span>` : ''); };

/* ---------- карточка человека ---------- */
const sceneOf = lk => (BGS[lk.b] || BGS['']) + ART.rider(lk);
function cardHtml(p, extra = '') {
  const lk = p.lk, L = levelOf(p.xp || 0), st = (n, t) => `<span><span>${t}</span> <b data-ntr>${n}</b></span>`;
  return `<div class="pc"><div class="pcbg">${sceneOf(lk)}</div><div class="pcin">${avatarHtml(p.avatar, p.nick, lk)}<div class="pcn"><h2>${nameHtml(p.nick, lk)}</h2><p>${tagHtml(lk, p.adm)}${p.on ? '<span class="onl">в сети</span>' : p.seen !== undefined ? `<span class="onl off">${seenText(p)}</span>` : ''}</p></div>
  <p class="soft"><span>Уровень</span> <span data-ntr>${L.n},</span> <span lang="es">${L.name}</span></p><div class="pcs">${st(p.xp || 0, 'Очки')}${st(p.lessons || 0, 'Уроки')}${st(p.streak || 0, 'Дней подряд')}${st(p.ach || 0, 'Награды')}</div>${extra}</div></div>`;
}
const streakNow = () => S.day === today() || S.day === today(-1) || S.day === today(-2) && S.fz > 0 ? S.streak : 0;
const meCard = (over = {}) => ({ nick: S.nick || (ghost ? 'Призрак' : ''), avatar: S.avatar, lk: myLook(), xp: S.xp, lessons: starred(1), streak: streakNow(), ach: Object.keys(S.ach).length, adm: cloud.admin && cloud.mode === 'supabase', ...over });

// окно поверх страницы: карточка человека, подарок, пиньята
function modal(html, cls = '') {
  $('#modal')?.close(); const d = document.createElement('dialog'); d.id = 'modal'; d.className = cls; d.innerHTML = `<button class="x" aria-label="Закрыть">✕</button>${html}`;
  document.body.append(d); d.onclose = () => d.remove(); d.onclick = e => { if (e.target === d) d.close(); }; $('.x', d).onclick = () => d.close(); d.showModal(); return d;
}
addEventListener('hashchange', () => { $('#modal')?.close(); sheet = false; });
const shut = () => { sheet = false; pickKey = ''; $$('[data-good]').forEach(x => x.setAttribute('aria-pressed', false)); drawTry(); };
// на телефоне окно примерки закрывается и нажатием мимо него
document.addEventListener('click', e => { if (!sheet || view !== 'shop' || innerWidth > 899 || !e.isTrusted || !e.target.isConnected || e.target.closest('#try,[data-good],#modal,.toast,#dock')) return; e.preventDefault(); e.stopPropagation(); shut(); }, true);
addEventListener('keydown', e => { if (e.key === 'Escape' && sheet && view === 'shop') shut(); });

/* ---------- покупки ---------- */
const NOSALE = 200;
const sales = () => seedPick(ITEMS.filter(x => x.p >= NOSALE && !NEEDS[x.key]), 'oferta' + iso(), 3);
const price = it => Math.round(it.p * (perk('rebaja') ? .5 : sales().includes(it) ? .7 : 1)); // приз недели: всё за полцены
// почему пока нельзя купить; пустая строка: можно
function lockOf(it) {
  const a = NEEDS[it.key] && ACH.find(x => x[0] === NEEDS[it.key]);
  if (a && !S.ach[a[0]]) return ['Сначала награда:', a[2]];
  if (levelOf(S.xp).n < it.lv) return [`Откроется на уровне ${it.lv}`, ''];
  return '';
}
function wear(it, on = true) {
  if (it.type === 'a') S.avatar = it.id; else if (it.type === 'h') S.hat = on ? it.id : ''; else { S.look = { ...S.look }; if (on) S.look[it.type] = it.id; else delete S.look[it.type]; }
  save();
}
function buy(it) {
  const p = price(it); if (has(it) || lockOf(it) || coins() < p) return false;
  S.own.push(it.key); S.spent += p; wear(it); beep('coin'); confetti(it.type === 'x' ? it.id : undefined); award(); return true;
}

/* ---------- магазин ---------- */
const COIN = '<svg class="coin" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#d99400"/><circle cx="16" cy="15" r="13" fill="#ffcf24"/><path d="M10 10l6 13 6-13" fill="none" stroke="#a86a00" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PINATA = '<svg class="pinata" viewBox="0 0 160 130" aria-hidden="true"><path d="M80 0v18" stroke="#8a4b1f" stroke-width="4"/><path d="M42 44h70v36H42z" fill="#ff5fa0"/><path d="M42 56h70v12H42z" fill="#ffcf24"/><path d="M42 68h70v12H42z" fill="#38c6e8"/><path d="M42 80h14v36H42zM98 80h14v36H98z" fill="#8a63d8"/><path d="M42 104h14v12H42zM98 104h14v12H98z" fill="#ff4a2e"/><path d="M98 48l12-34h26l14 18-6 10h-22l-4 14z" fill="#ff5fa0"/><path d="M110 14l-4-14 12 10zM122 14l2-14 8 12z" fill="#ff4a2e"/><path d="M128 32l22 0-6 10h-20z" fill="#ffcf24"/><circle cx="126" cy="24" r="4" fill="#171a4a"/><path d="M42 48C24 44 20 60 24 76l10-8 4 10 6-12z" fill="#38c6e8"/></svg>';
let shopTab = 'a', pickKey = '', onlyMine = false, sheet = false;
const pic = it => {
  const { type: t, id } = it, lk = myLook();
  if (t === 'a') return avatarHtml(id); if (t === 'f') return avatarHtml(S.avatar || 'a0', S.nick, { f: id, ...(isBull(S.avatar || 'a0') ? { c: lk.c } : {}) }); if (t === 't') return tagHtml({ t: id });
  if (t === 'n') return `<b class="big1">${nameHtml(S.nick || 'Español', { n: id })}</b>`; if (t === 'b') return `<span class="bgp">${BGS[id]}</span>`; if (t === 'm') return `<span class="msg me b-${id}" lang="es" data-ntr>¡Hola!</span>`;
  if (t === 'p') return `<svg class="petp" viewBox="-6 0 80 108" aria-hidden="true">${ART.PET[id]}</svg>`; if (t === 's') return ART.rider({ s: id });
  if (t === 'x') return `<span class="fxp">${id === 'fuegos' ? '<svg viewBox="0 0 64 64" aria-hidden="true">' + ['#ff4a2e', '#ffcf24', '#4c6bff', '#2fae6a', '#ff5fa0', '#8a63d8', '#38c6e8', '#ff9b2e'].map((c, i) => `<path d="M32 22V6" stroke="${c}" stroke-width="5" stroke-linecap="round" transform="rotate(${i * 45} 32 32)"/>`).join('') + '</svg>' : [0, 1, 2].map(() => `<svg viewBox="0 0 16 16" aria-hidden="true">${bits(id)}</svg>`).join('')}</span>`;
  return bull('', { [t]: id });
};
function shop() {
  const list = ITEMS.filter(x => x.type === shopTab && (!onlyMine || has(x))), off = sales(), it = BYKEY[pickKey], claimed = S.gd === iso();
  const gn = S.gd === iso(-1) || claimed ? S.gn : 0, next = claimed ? gn : gn + 1;
  show(`<div class="head"><h1>Магазин</h1><p class="purse">${COIN}<b data-ntr>${coins()}</b><span class="soft">монет</span></p></div>
  ${cloud.admin ? '<p><a class="btn alt" href="#admin" id="mint">Добавить себе монеты</a></p>' : ''}${prize() ? `<p class="winbar">Приз недели ещё <b data-ntr>${leftTime(prize().till)}</b>${perk('rebaja') ? ' · всё за полцены' : ''}${perk('doble') ? ' · монеты вдвойне' : ''}</p>` : ''}
  <p class="lead">Монеты даются за учёбу: 10 очков = 1 монета. Нажми на вещь и сначала примерь её, это бесплатно.</p>
  <div class="deals"><section class="card gift1"><h2>Подарок дня</h2><div class="week" data-ntr>${GIFTS.map((n, i) => `<i class="${i < (next - 1) % 7 || claimed && i === (gn - 1) % 7 ? 'got' : i === (next - 1) % 7 ? 'now' : ''}">${n}</i>`).join('')}</div>${claimed ? '<p class="soft">Сегодняшний подарок уже у тебя. Приходи завтра, будет больше.</p>' : `<button class="btn sun" id="daily">Забрать: +${GIFTS[(next - 1) % 7]}</button>`}</section>
  <section class="card pin"><h2>Пиньята</h2><button class="pinb" id="pin" aria-label="Разбить пиньяту">${PINATA}</button><p class="soft">Внутри вещь, которой у тебя нет. Шансы: обычная 55%, редкая 33%, эпическая 12%.</p><button class="btn alt" id="pin2">Разбить: ${PIN_P}</button></section>
  <section class="card"><h2>Заморозка серии</h2><p class="soft">Если день пропущен, серия не сгорит. Срабатывает сама. Можно держать две.</p><p><span>У тебя есть:</span> <b data-ntr>${S.fz}</b></p><button class="btn alt" id="frz" ${S.fz >= 2 || coins() < FRZ_P ? 'disabled' : ''}>${S.fz >= 2 ? 'Больше двух нельзя' : `Купить: ${FRZ_P}`}</button></section></div>
  <section class="sec"><div class="head"><h2>Скидки дня</h2><p class="soft" style="color:inherit">Минус 30%, завтра будут другие вещи</p></div><div class="goods">${off.map(good).join('')}</div></section>
  <section class="sec"><div class="chips types" role="tablist" aria-label="Что купить">${TYPES.map(([k, t]) => `<button role="tab" data-type="${k}" aria-selected="${k === shopTab}" aria-pressed="${k === shopTab}">${t}</button>`).join('')}</div>
  <div class="shopw"><div><label class="mineb"><input type="checkbox" id="onlym" ${onlyMine ? 'checked' : ''}> <span>Только мои вещи</span></label><div class="goods" id="goods">${list.map(good).join('') || '<p>Здесь пока ничего твоего нет.</p>'}</div></div><aside class="try ${sheet && it ? 'up' : ''}" id="try" aria-live="polite"></aside></div></section>`);
  drawTry(); $$('[data-type]').forEach(b => b.onclick = () => { shopTab = b.dataset.type; pickKey = ''; again(shop); });
  $('#onlym').onchange = e => { onlyMine = e.target.checked; again(shop); };
  $$('[data-good]').forEach(b => b.onclick = () => { pickKey = b.dataset.good; sheet = true; beep('tap'); $$('[data-good]').forEach(x => x.setAttribute('aria-pressed', x.dataset.good === pickKey)); drawTry(); const g = BYKEY[pickKey]; if (g.type === 'x') confetti(g.id); });
  if ($('#daily')) $('#daily').onclick = () => { const n = GIFTS[(next - 1) % 7]; S.gn = next; S.gd = iso(); S.bonus += n; save(); beep('coin'); confetti(); again(shop); };
  $('#frz').onclick = () => { if (S.fz >= 2 || coins() < FRZ_P) return; S.fz++; S.spent += FRZ_P; save(); beep('coin'); again(shop); };
  if ($('#mint')) $('#mint').onclick = () => { atab = 'gifts'; giftTo = 'me'; };
  $('#pin').onclick = $('#pin2').onclick = smash;
}
const GIFTS = [5, 10, 15, 20, 25, 30, 60], PIN_P = 300, FRZ_P = 200;
const again = f => { const y = scrollY; f(); const v = app.firstChild; v.classList.add('quick'); scrollTo(0, y); };
const good = it => { const own = has(it), on = wearing(it), lk = !own && lockOf(it), p = price(it); return `<button class="good r${rarity(it.p)} ${lk ? 'lock' : ''}" data-good="${it.key}" aria-pressed="${it.key === pickKey}"><span class="gp g-${it.type}">${pic(it)}</span><b lang="es" data-ntr>${it.es}</b><small data-ntr>${esc(itName(it))}</small><span class="pr">${on ? '<span class="on1">Надето</span>' : own ? '<span class="on1">Твоё</span>' : lk ? `<span>${NEEDS[it.key] && !S.ach[NEEDS[it.key]] ? 'За награду' : `Уровень ${it.lv}`}</span>` : `${COIN}<b data-ntr>${p}</b>${p < it.p ? `<s data-ntr>${it.p}</s>` : ''}`}</span></button>`; };
// примерка: карточка с выбранной вещью, как её увидят другие
function drawTry() {
  const box = $('#try'), it = BYKEY[pickKey], lk = myLook(); if (!box) return;
  const over = !it ? {} : it.type === 'a' ? { avatar: it.id } : { lk: { ...lk, [it.type]: it.id } }, own = it && has(it), lock = it && !own && lockOf(it), p = it && price(it), left = it && p - coins();
  const extra = !it ? '<p class="soft" style="margin-top:12px">Так тебя видят другие. Выбери вещь и примерь.</p>' : `${it.type === 'm' ? `<div class="msgs"><p class="msg me b-${it.id}" lang="es" data-ntr>¿Qué tal? 😀</p></div>` : ''}<div class="deal"><p><b lang="es" data-ntr>${it.es}</b> <button class="ps" data-say="${esc(it.es)}" aria-label="Послушать: ${esc(it.es)}">${I.sound}</button><br><span data-ntr>${esc(itName(it))}</span> <span class="rr r${rarity(it.p)}">${RAR[rarity(it.p)][1]}</span></p>
    ${own ? `<button class="btn ${wearing(it) ? 'alt' : ''}" id="wear" ${wearing(it) && it.type === 'a' ? 'disabled' : ''}>${wearing(it) ? it.type === 'a' ? 'Надето' : 'Снять' : 'Надеть'}</button>` : lock ? `<p class="lk">${lock[0]} ${lock[1]}</p>` : `<button class="btn sun" id="buy" ${left > 0 ? 'disabled' : ''}>Купить: ${p}</button>`}</div>${!own && left > 0 ? `<p class="soft">Не хватает монет: ${left}. Это ${left * 10} очков.</p>` : ''}`;
  box.innerHTML = `<button class="x" id="tryx" aria-label="Закрыть">✕</button>${cardHtml(meCard(over), extra)}`; box.classList.toggle('up', sheet && !!it);
  $('#tryx').onclick = shut;
  if ($('#buy')) $('#buy').onclick = () => { if (buy(it)) { again(shop); toast(ART.medal(true, QIC.perfect), '¡Es tuyo!', itName(it)); } };
  if ($('#wear')) $('#wear').onclick = () => { wear(it, !wearing(it)); beep('tap'); again(shop); };
}
function pinataPick() {
  const pool = ITEMS.filter(x => !has(x) && !NEEDS[x.key] && x.p < 1200), by = [0, 1, 2].map(r => pool.filter(x => rarity(x.p) === r)), roll = Math.random();
  const want = roll < .55 ? 0 : roll < .88 ? 1 : 2, l = [want, 1, 0, 2].map(r => by[r]).find(x => x.length); return l && l[rnd(l.length)];
}
function smash() {
  const it = pinataPick(); if (!it) return toast(ART.medal(true, QIC.perfect), 'Пиньята пустая', 'У тебя уже есть всё, что в ней бывает.');
  if (coins() < PIN_P) return toast(MAIL_IC, 'Не хватает монет', `Нужно ${PIN_P}, а у тебя ${coins()}.`);
  S.own.push(it.key); S.spent += PIN_P; save();
  const d = modal(`<div class="boom"><div class="shake">${PINATA}</div><div class="prize" hidden><h2 lang="es">¡Sorpresa!</h2><span class="gp g-${it.type}">${pic(it)}</span><p><b lang="es" data-ntr>${it.es}</b><br><span data-ntr>${esc(itName(it))}</span> <span class="rr r${rarity(it.p)}">${RAR[rarity(it.p)][1]}</span></p><button class="btn sun" id="pw">Надеть</button></div></div>`, 'small');
  const open1 = () => { if (!d.isConnected) return; $('.shake', d).remove(); $('.prize', d).hidden = false; beep('win'); confetti(); award(); }; calm || S.anim === 'off' ? open1() : setTimeout(open1, 1300);
  $('#pw', d).onclick = () => { wear(it); d.close(); }; d.addEventListener('close', () => { if (view === 'shop') again(shop); });
}
