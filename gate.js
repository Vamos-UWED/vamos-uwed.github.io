'use strict';
// Первый экран (регистрация, вход, режим призрака), настройки и рейтинг.
const inKey = 'vamos-in', isIn = () => { try { return +localStorage.getItem(inKey) || 0; } catch { return 0; } }, setIn = v => { try { v ? localStorage.setItem(inKey, Date.now()) : localStorage.removeItem(inKey); } catch {} };
const allowed = () => cloud.mode === 'supabase' ? !!cloud.user : isIn() > (mine.kick || 0);
let gateStep = 'start';
function gate(step) {
  if (step) gateStep = step; let g = $('#gate');
  const close = () => { gateStep = 'start'; g?.remove(); app.inert = false; $('#side').inert = false; $('#dock').inert = false; };
  if (cloud.mode === 'supabase' && cloud.user && mine.kick > cloud.user.since) { mine = {}; cloud.signOut(); return; }
  if (cloud.mode !== 'supabase' && isIn() && mine.kick >= isIn()) setIn(0);
  // прогресс из старой версии платформы: человек уже занимался, второй раз не спрашиваем
  if (cloud.mode !== 'supabase' && !ghost && !isIn() && !mine.kick && S.xp > 0 && !step) setIn(1);
  if (cloud.recover) gateStep = 'newpass'; else if (mine.block && !cloud.admin) gateStep = 'blocked'; else if (gateStep === 'blocked' || gateStep === 'newpass') gateStep = 'start';
  if (gateStep !== 'blocked' && gateStep !== 'newpass' && !step && (ghost || allowed() || location.hash === '#admin')) return close();
  if (!g) { g = document.createElement('div'); g.id = 'gate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-label', '¡Vamos, UWED!'); g.innerHTML = `${ART.road()}<div class="box"></div>`; document.body.append(g); }
  app.inert = $('#side').inert = $('#dock').inert = true;
  const box = $('.box', g), web = cloud.mode === 'supabase', c = cloud.cfg, s = site(), logo = '<img class="logo" src="logo.svg" alt="">', bk = '<button class="back" data-go="start">← Назад</button>';
  const social = web ? `${c.google ? `<button class="btn alt" data-in="google">${G_ICON} <span>Войти через Google</span></button>` : ''}${c.apple ? '<button class="btn alt" data-in="apple"><span>Войти через Apple</span></button>' : ''}` : '';
  const pass = (auto, min) => `<label for="gp">Пароль</label><input type="password" id="gp" autocomplete="${auto}-password" required minlength="${min}" maxlength="72">`;
  const nameF = `<label for="gn">Имя, которое видят другие</label><input type="text" id="gn" required maxlength="24" autocomplete="nickname" value="${esc(S.nick)}">`;
  const V = {
    start: () => `${logo}<h1>¡Hola!</h1><p class="lead">Бык уже завёл мопед. Как поедем?</p><div class="stack">${s.reg ? '<button class="btn red" data-go="reg">Регистрация</button>' : ''}<button class="btn" data-go="login">Войти</button>${s.ghost ? `<button class="gst" data-go="ghost">${ART.ghost}<span>Режим призрака</span></button>` : ''}</div>`,
    reg: () => `${bk}<h1>Регистрация</h1>${web ? `<div class="stack">${social}</div>` : ''}<form>${nameF}${web ? `<label for="ge">Почта</label><input type="email" id="ge" required autocomplete="email">${pass('new', 8)}<p class="soft" style="margin-top:6px">Пароль от 8 символов.</p>` : `<p class="soft" style="margin-top:14px">Аватарка</p><div class="avs">${AV.slice(0, FREE_AV).map((_, i) => `<button type="button" data-a="a${i}" aria-label="${i + 1}" aria-pressed="${(S.avatar || 'a0') === 'a' + i}">${avatarHtml('a' + i)}</button>`).join('')}</div><p class="soft" style="margin-top:12px">${cloud.mode === 'claude' ? 'Прогресс сохранится в твоём аккаунте Claude.' : 'Профиль и прогресс сохранятся в этом браузере.'}</p>`}<div class="stack"><button class="btn red">Создать профиль</button></div></form>`,
    login: () => web ? `${bk}<h1>Вход</h1><div class="stack">${social}</div><form><label for="ge">Почта</label><input type="email" id="ge" required autocomplete="email">${pass('current', 1)}<div class="stack"><button class="btn">Войти</button><button type="button" class="link" data-go="forgot">Забыл пароль</button></div></form>` : `${bk}<h1>Вход</h1><p class="lead">${cloud.mode === 'claude' ? 'Ты войдёшь через свой аккаунт Claude. Прогресс из него загрузится сам.' : 'Прогресс возьмём из этого браузера.'}</p><div class="stack"><button class="btn" id="cont">Продолжить</button></div>`,
    forgot: () => `${bk}<h1>Новый пароль</h1><p class="lead">Пришлём ссылку на почту.</p><form><label for="ge">Почта</label><input type="email" id="ge" required autocomplete="email"><div class="stack"><button class="btn">Прислать ссылку</button></div></form>`,
    newpass: () => `<h1>Новый пароль</h1><form>${pass('new', 8)}<div class="stack"><button class="btn">Сохранить</button></div></form>`,
    ghost: () => `${bk}<div class="gh">${ART.ghost}</div><h1>Ты будешь призраком</h1><p class="lead">Всё можно пробовать, но прогресс не сохранится: закроешь вкладку, и он исчезнет. В рейтинге тебя не будет. Сам рейтинг смотреть можно.</p><div class="stack"><button class="btn" id="boo">Понятно, продолжить</button>${s.reg ? '<button class="gst" data-go="reg">Лучше зарегистрируюсь</button>' : ''}</div>`,
    blocked: () => `${logo}<h1>Доступ закрыт</h1><p class="lead">Админ закрыл этот аккаунт. Если это ошибка, напиши преподавателю или админу.</p>${web ? '<div class="stack"><button class="btn alt" id="bye">Выйти</button></div>' : ''}`
  };
  box.innerHTML = V[gateStep]() + '<p class="err" aria-live="polite"></p>'; box.style.animation = 'none'; void box.offsetWidth; box.style.animation = ''; g.scrollTop = 0;
  const err = (t, ok) => { const e = $('.err', box); e.textContent = t; e.classList.toggle('good1', !!ok); };
  const why = e => err(/already|registered/i.test(e?.message) ? 'Такая почта уже есть. Нажми «Войти».' : e?.status === 400 || e?.status === 422 ? /password/i.test(e.message) && gateStep !== 'login' ? 'Пароль слишком простой. Придумай длиннее.' : /confirm/i.test(e.message) ? 'Сначала подтверди почту: открой ссылку из письма.' : 'Почта или пароль не подходят.' : e?.status === 429 ? 'Слишком много попыток. Подожди пару минут.' : 'Не получилось. Проверь интернет и попробуй ещё раз.');
  $$('[data-go]', box).forEach(b => b.onclick = () => gate(b.dataset.go));
  $$('[data-in]', box).forEach(b => b.onclick = () => { err('Открываю вход…', 1); cloud.signIn(b.dataset.in).catch(why); });
  $$('[data-a]', box).forEach(b => b.onclick = () => $$('[data-a]', box).forEach(x => x.setAttribute('aria-pressed', x === b)));
  const enter = () => { ghost = false; sessionStorage.removeItem('vamos-ghost'); setIn(1); gateStep = 'start'; close(); };
  if ($('#cont', box)) $('#cont', box).onclick = () => { const was = ghost ? ghostRead() : null; enter(); if (was) S = merge(was, readLocal()); sessionStorage.removeItem('vamos-tmp'); save(); drawMenu(); route(); };
  if ($('#bye', box)) $('#bye', box).onclick = () => cloud.signOut();
  if ($('#boo', box)) $('#boo', box).onclick = () => { ghost = true; sessionStorage.setItem('vamos-ghost', '1'); S = fix(ghostRead() || { lang: S.lang, theme: S.theme }); gateStep = 'start'; close(); drawMenu(); route(); };
  const form = $('form', box); if (!form) return $('button', box)?.focus({ preventScroll: true });
  form.onsubmit = async e => {
    e.preventDefault(); const v = id => $(id, box)?.value.trim() || '', p = $('#gp', box)?.value || '', b = $('.stack .btn', form);
    if (gateStep === 'reg' && !web) { const was = ghost ? ghostRead() : null, nick = v('#gn').slice(0, 24), av = $('[data-a][aria-pressed=true]', box)?.dataset.a || 'a0'; enter(); if (was) S = merge(was, readLocal()); sessionStorage.removeItem('vamos-tmp'); S.nick = nick; S.avatar = av; S.joined ||= Date.now(); save(); drawMenu(); route(); return toast(ART.medal(true, QIC.perfect), `¡Hola, ${nick}!`, 'Профиль готов. Поехали!'); }
    b.disabled = true; err('');
    try {
      if (gateStep === 'reg') { S.nick = v('#gn').slice(0, 24); if (!await cloud.signUp(v('#ge'), p, S.nick)) err('Почти готово. Открой ссылку в письме, которое пришло на почту.', 1); }
      else if (gateStep === 'login') await cloud.signInPass(v('#ge'), p);
      else if (gateStep === 'forgot') { await cloud.forgot(v('#ge')); err('Письмо отправлено. Открой ссылку из него.', 1); }
      else if (gateStep === 'newpass') { await cloud.newPass(p); gateStep = 'start'; gate(); toast(ART.medal(true, QIC.tasks), 'Готово', 'Пароль изменён'); }
    } catch (x) { why(x); }
    if (b.isConnected) b.disabled = false;
  };
  $('input', form)?.focus({ preventScroll: true });
}
const ghostBar = () => ghost ? `<div class="gwarn">${ART.ghost}<span>Режим призрака: прогресс не сохраняется, в рейтинге тебя нет.</span><button class="btn sun" id="unghost">Сохранить прогресс</button></div>` : '';
document.addEventListener('click', e => { if (e.target.closest?.('#unghost')) gate(site().reg ? 'reg' : 'login'); });
// раз в две минуты проверяем: не закрыт ли доступ, нет ли нового сообщения или объявления
setInterval(async () => { if (document.hidden || cloud.mode === 'local' || live.run) return; const m = cloud.user && !ghost ? await cloud.mine().catch(() => undefined) : {}; if (m !== undefined) { mine = m || {}; if (synced) arrive(); if (mine.block || mine.kick) gate(); } await loadSite(); }, 120000);

/* ---------- настройки ---------- */
const FREE_AV = 12; // дальше идут аватарки из магазина
const PREFS = ['lang', 'theme', 'skin', 'rate', 'anim', 'goal', 'sfx', 'auto', 'size', 'hide', 'strict', 'bg', 'voice', 'dm', 'msgs', 'lastin'];
function settings() {
  const m = cloud.mode, u = cloud.user, pick = (k, list) => `<div class="chips inv" data-k="${k}">${list.map(([v, t]) => `<button data-v="${v}" aria-pressed="${String(S[k] ?? list[0][0]) === v}">${t}</button>`).join('')}</div>`, row = (t, k, l) => `<p class="soft" style="margin-top:14px">${t}</p>${pick(k, l)}`;
  let vs = []; try { vs = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).slice(0, 12); } catch {}
  const acc = ghost ? '<p>Ты в режиме призрака. Зарегистрируйся, и прогресс останется.</p><div class="row next"><button class="btn red" data-gate="reg">Регистрация</button><button class="btn alt" data-gate="login">Войти</button></div>'
    : `<p>${m === 'supabase' ? u ? `<span>Ты вошёл как</span> <b data-ntr>${esc(u.email)}</b>` : 'Войди, чтобы прогресс был на всех устройствах.' : m === 'claude' && u ? 'Ты вошёл через аккаунт Claude. Прогресс сохраняется в нём.' : 'Прогресс хранится в этом браузере.'}</p><div class="row next">${m === 'supabase' && !u ? '<button class="btn" data-gate="login">Войти</button>' : '<button class="btn alt" id="out">Выйти</button>'}${m === 'supabase' && u?.byPass ? '<button class="btn alt" id="npw">Сменить пароль</button>' : ''}</div>`;
  show(`<h1>Настройки</h1><div class="set">
  <section class="card"><h3>Профиль</h3><div class="row prof">${avatarHtml(S.avatar, S.nick, myLook())}<div style="flex:1;min-width:200px"><label for="nick" class="soft">Имя, которое видят другие</label><input type="text" id="nick" maxlength="24" autocomplete="nickname" value="${esc(S.nick)}"></div></div>
    <p class="soft" style="margin-top:18px">Аватарка</p><div class="avs">${AV.map((x, i) => i < FREE_AV || S.own.includes('a' + i) ? `<button data-a="a${i}" aria-label="${i + 1}" aria-pressed="${S.avatar === 'a' + i}">${avatarHtml('a' + i)}</button>` : '').join('')}</div>
    <div class="row next"><label class="btn alt" tabindex="0" id="upl"><span>Загрузить фото</span><input type="file" id="file" accept="image/*" hidden></label><a class="link" href="#shop">Ещё аватарки, рамки и теги</a><span id="saved" class="soft" aria-live="polite"></span></div></section>
  <section class="card"><h3>Аккаунт</h3>${acc}${row('Показывать меня в рейтинге', 'hide', [['off', 'Да'], ['on', 'Нет']])}${m === 'supabase' ? row('Кто может написать мне первым', 'dm', [['on', 'Все'], ['off', 'Никто']]) + row('Показывать другим, когда я на сайте', 'lastin', [['on', 'Да'], ['off', 'Нет']]) : ''}${row('Звук новых сообщений', 'msgs', [['on', 'Включён'], ['off', 'Выключен']])}</section>
  <section class="card"><h3>Язык</h3>${pick('lang', LANGS)}<p class="soft" style="margin-top:12px">Меняется язык меню, кнопок и ответов AI. Правила и переводы слов пока на русском.</p></section>
  <section class="card"><h3>Учёба</h3>${row('Цель на день', 'goal', [['60', '60 очков'], ['30', '30 очков'], ['100', '100 очков'], ['150', '150 очков'], ['300', '300 очков']])}${row('Проверка ударений', 'strict', [['off', 'Мягкая'], ['on', 'Строгая']])}<p class="soft" style="margin-top:8px">Строгая: ответ без ударений и ñ считается ошибкой.</p></section>
  <section class="card"><h3>Вид</h3>${row('Цвета', 'skin', [['', 'Азулехо'], ['flamenco', 'Фламенко'], ['mar', 'Море'], ['selva', 'Сельва']])}${row('Тема карточек', 'theme', [['auto', 'Как в системе'], ['light', 'Светлая'], ['dark', 'Тёмная']])}${row('Размер текста', 'size', [['m', 'Обычный'], ['s', 'Мелкий'], ['l', 'Крупный'], ['xl', 'Очень крупный']])}${row('Анимация', 'anim', [['on', 'Включена'], ['off', 'Выключена']])}${row('Буквы на фоне', 'bg', [['on', 'Летают'], ['off', 'Убрать']])}</section>
  <section class="card"><h3>Звук</h3>${row('Звуки ответов', 'sfx', [['on', 'Включены'], ['off', 'Выключены']])}${row('Произносить фразы самому', 'auto', [['some', 'Только на слух'], ['on', 'Всегда'], ['off', 'Никогда']])}${row('Скорость речи', 'rate', [['0.88', 'Обычная'], ['0.7', 'Медленная'], ['0.55', 'Очень медленная']])}${vs.length ? `<label class="soft" for="vo" style="display:block;margin-top:14px">Испанский голос</label><div class="f"><select id="vo"><option value="">Голос сайта</option>${vs.map(v => `<option value="${esc(v.voiceURI)}" ${S.voice === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></div>` : ''}<div class="row next"><button class="btn alt" data-say="¡Hola! ¿Qué tal? Vamos a estudiar español.">Проверить голос</button></div><p class="soft" style="margin-top:14px;font-size:14px" data-ntr>Voz: Piper, <a href="https://datashare.ed.ac.uk/handle/10283/574" target="_blank" rel="noopener">Sharvard Corpus</a>, CC BY 3.0</p></section>
  <section class="card"><h3>Мои данные</h3><p>Очки, уроки, ошибки и план. Удалить их можно в любой момент, вернуть нельзя.</p><div class="row next"><button class="btn alt" id="exp">Скачать прогресс</button><button class="btn alt" id="wipe">Начать прогресс заново</button>${m === 'supabase' && u ? '<button class="btn alt" id="del">Удалить аккаунт</button>' : ''}</div><p id="werr" class="soft" aria-live="polite"></p>${m === 'claude' ? '' : '<p style="margin-top:12px"><a href="privacy.html" style="color:inherit">Политика конфиденциальности</a></p>'}</section></div>`);
  const saved = () => { save(); drawMe(); $('.prof .pf').outerHTML = avatarHtml(S.avatar, S.nick, myLook()); $('#saved').textContent = 'Сохранено'; };
  let t; $('#nick').oninput = e => { clearTimeout(t); t = setTimeout(() => { S.nick = e.target.value.trim().slice(0, 24); if ($('#nick')) saved(); else { save(); drawMe(); } }, 400); };
  $$('[data-a]').forEach(b => b.onclick = () => { S.avatar = b.dataset.a; $$('[data-a]').forEach(x => x.setAttribute('aria-pressed', x === b)); saved(); });
  $('#upl').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#file').click(); } };
  $('#file').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { S.avatar = await shrink(f); $$('[data-a]').forEach(x => x.setAttribute('aria-pressed', false)); saved(); } catch { $('#saved').textContent = 'Не удалось открыть картинку'; } };
  $$('[data-k] button').forEach(b => b.onclick = () => { S[b.parentNode.dataset.k] = b.dataset.v; save(); look(); beep('tap'); const y = scrollY; drawMenu(); settings(); app.firstChild.style.animation = 'none'; scrollTo(0, y); });
  $$('[data-gate]').forEach(b => b.onclick = () => gate(b.dataset.gate));
  if ($('#vo')) $('#vo').onchange = e => { S.voice = e.target.value; save(); say('¡Hola! ¿Qué tal?'); };
  if ($('#npw')) $('#npw').onclick = () => { cloud.recover = true; gate(); };
  if ($('#out')) $('#out').onclick = async () => { await flush().catch(() => {}); if (m === 'supabase') return cloud.signOut(); setIn(0); gate('start'); };
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' })); a.download = 'vamos-progreso.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  const twice = (id, text, f) => { const b = $(id); if (b) b.onclick = () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.classList.add('red'); b.textContent = text; return; } f(); }; };
  twice('#wipe', 'Точно удалить весь прогресс?', () => { S = { ...EMPTY(), ...Object.fromEntries(['nick', 'avatar', 'joined', 'rst', 'adjd', 'mail', 'gl', 'bell', 'chr', ...PREFS].filter(k => S[k] !== undefined).map(k => [k, S[k]])) }; if (BYKEY[S.avatar]) S.avatar = 'a0'; save(); location.hash = 'home'; });
  twice('#del', 'Точно удалить аккаунт?', () => cloud.deleteMe().catch(() => { $('#werr').textContent = 'Не получилось. Попробуй ещё раз.'; }));
}

/* ---------- рейтинг: неделя и всё время ---------- */
let weekly = true;
const CROWN = '<svg class="crown" viewBox="0 0 40 28" aria-hidden="true"><path d="M4 26L2 6l10 8 8-12 8 12 10-8-2 20z" fill="#ff4a2e" stroke="#171a4a" stroke-width="2.500" stroke-linejoin="round"/></svg>';
function board() {
  const end = new Date(cloud.monday() + 'T00:00:00Z').getTime() + 7 * 864e5 - Date.now(), dd = Math.floor(end / 864e5), hh = Math.floor(end % 864e5 / 36e5);
  show(`<h1>Рейтинг</h1><p class="lead">Очки даются за верные ответы, игры, чтение и разговор.</p>
  <div class="seg"><button data-w="1" aria-pressed="${weekly}">Эта неделя</button><button data-w="" aria-pressed="${!weekly}">Всё время</button></div><div id="last"></div><div id="bd"><p class="wait" style="margin-top:20px">Загружаю</p></div>`);
  $$('[data-w]').forEach(b => b.onclick = () => { weekly = !!b.dataset.w; board(); });
  const box = $('#bd'), now = weekly; if (now) lastWeek($('#last'));
  flush().catch(() => {}).then(() => cloud.board(now)).then(rows => {
    if (!box.isConnected) return;
    if (!rows) { box.innerHTML = '<section class="card" style="margin-top:18px"><p>Рейтинг появится, когда у платформы будет вход. Сейчас прогресс хранится только у тебя.</p></section>'; return; }
    const my = !ghost && rows.find(r => r.mine), top = rows.slice(0, 3), nm = r => nameHtml(r.nick, r.lk = r === my ? myLook() : lookOf(r.look)), who = r => r.pid && !ghost && cloud.user ? `data-who="${esc(r.pid)}" role="button" tabindex="0"` : '';
    const spot = i => { const r = top[i]; if (!r) return '<div></div>'; const n = nm(r); return `<div class="${r === my ? 'me1' : ''}" ${who(r)}>${i ? '' : CROWN}${avatarHtml(r.avatar, r.nick, r.lk)}<div class="nm">${n}</div><div class="tgs">${tagHtml(r.lk)}</div><div class="st" style="--h:${[150, 112, 84][i]}px"><span data-ntr>${i + 1}</span><small data-ntr>${r.xp}</small></div></div>`; };
    box.innerHTML = `<section class="cup ${now ? '' : 'all'}"><h2>${now ? 'Гонка недели' : 'Зал славы'}</h2><p>${now ? dd ? `До конца недели: ${dd} дн. ${hh} ч.` : `До конца недели: ${hh} ч.` : 'Все очки с первого дня.'}</p>${rows.length ? `<div class="podium">${spot(1)}${spot(0)}${spot(2)}</div>` : '<p style="padding:22px 0">Пока пусто. Сделай один урок и будешь первым.</p>'}</section>
    ${rows.length ? `<section class="card" style="margin-top:14px"><ol class="rank">${rows.map((r, i) => { const n = nm(r); return `${r === my && r.place > 100 ? '<li style="justify-content:center;background:none">…</li>' : ''}<li class="${r === my ? 'mine' : ''}" style="--i:${i}" ${r === my ? 'aria-current="true"' : ''} ${who(r)}><span class="pl">${r.place || i + 1}</span>${avatarHtml(r.avatar, r.nick, r.lk)}<span class="nm"><b>${n} ${tagHtml(r.lk)}${r === my ? '<span class="you">это ты</span>' : ''}</b><small><span>Уроков:</span> ${r.lessons}</small></span><b class="xp">${r.xp}</b></li>`; }).join('')}</ol></section>` : ''}
    ${my ? '' : `<p class="soft" style="margin-top:14px;color:inherit">${ghost ? 'Ты призрак, поэтому тебя тут нет.' : S.hide === 'on' ? 'Ты скрыт из рейтинга в настройках.' : 'Реши одно задание, и ты появишься здесь.'}</p>`}${S.nick || ghost ? '' : '<p style="margin-top:10px">Чтобы тебя узнали, <a href="#settings" style="color:inherit">впиши имя и выбери аватарку</a>.</p>'}`;
  }).catch(() => { if (box.isConnected) box.innerHTML = '<p class="card" style="margin-top:18px">Рейтинг сейчас не загрузился. Обнови страницу.</p>'; });
}
