'use strict';
// Где хранятся аккаунт и прогресс. Три режима с одинаковыми функциями:
//   claude   — страница открыта в Claude;  supabase — настоящий сайт с входом;  local — только этот браузер.
const cloud = (() => {
  const cfg = window.VAMOS || {}, inClaude = !!window.claude?.use, web = !inClaude && !!cfg.supabaseUrl && !!cfg.supabaseKey;
  const C = { mode: inClaude ? 'claude' : web ? 'supabase' : 'local', cfg, user: null, admin: false, onChange: () => {} };
  const row = r => ({ id: r.id, nick: r.nick || '', avatar: r.avatar || '', look: r.look || '', pid: r.pid || '', xp: +r.xp || 0, week: +(r.week_xp ?? r.week) || 0, lessons: +r.lessons || 0, place: +r.place || 0, mine: !!r.mine, ctl: r.ctl || {}, email: r.email || '', data: r.data || {}, created: r.created_at || '', seen: r.seen_at || r.at || '' });
  const monday = (n = 0) => { const d = new Date(); d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7 + n); return d.toISOString().slice(0, 10); };
  C.monday = monday;

  if (C.mode === 'local') return Object.assign(C, { ready: Promise.resolve(), load: async () => null, save: async () => {}, board: async () => null, champions: async () => [], users: async () => [], site: async () => null, mine: async () => null });

  if (C.mode === 'claude') {
    let db, me;
    C.ready = (async () => {
      const [d, u] = await Promise.all(['db', 'user'].map(n => Promise.resolve(window.claude.use(n)).catch(() => null)));
      me = await u?.id?.(); if (!d || !me) return;
      db = d; C.user = { id: me, name: '', email: '' }; C.admin = !!(await u.isOwner?.().catch(() => false));
    })().catch(() => {});
    C.load = async () => { if (!db) return null; const s = await db.doc(`data/users/${me}/progress`).get(); return s.exists ? JSON.parse(JSON.stringify(s.data())) : null; };
    C.save = async S => {
      if (!db) return;
      const pub = { nick: S.nick || '', avatar: /^a\d+$/.test(S.avatar) ? S.avatar : '', look: lookStr(), xp: S.xp, week: S.wxp || 0, wk: S.wk || '', lxp: S.lxp || 0, lwk: S.lwk || '', lessons: Object.keys(S.stars).length, hide: S.hide === 'on' };
      await db.doc(`data/users/${me}/progress`).set(S);
      await db.doc(`board/${me}`).set(pub);
      await db.doc(`stats/${me}`).set({ ...pub, at: new Date().toISOString(), data: S });
    };
    // второй замок админки: в личных данных владельца лежит только хеш логина и пароля
    const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    const hash = async (l, p, salt) => { const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(l.toLowerCase() + '\n' + p), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: new TextEncoder().encode(salt) }, k, 256)); };
    const lockDoc = () => db.doc(`data/users/${me}/adminlock`);
    C.getLock = async () => { const s = await lockDoc().get(); return s.exists ? { salt: s.data().salt, hash: s.data().hash } : null; };
    C.setLock = async (l, p) => { const salt = hex(crypto.getRandomValues(new Uint8Array(16))); await lockDoc().set({ salt, hash: await hash(l, p, salt) }); };
    C.checkLock = async (lock, l, p) => await hash(l, p, lock.salt) === lock.hash;
    const all = async n => (await db.collection(n).get()).docs.map(d => ({ id: d.id, ...d.data() }));
    const plainOf = s => s.exists ? JSON.parse(JSON.stringify(s.data())) : null;
    C.site = async () => db ? plainOf(await db.doc('site/config').get()) : null;
    C.saveSite = async (s, note) => { await db.doc('site/config').set(s); await jot(note); };
    C.mine = async () => db ? plainOf(await db.doc(`ctl/${me}`).get()) : null;
    const jot = text => db.doc('alog/' + Date.now()).set({ at: new Date().toISOString(), text });
    C.log = async () => (await all('alog')).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 200);
    // управление учеником: личный документ ctl/<id> он может только читать
    C.act = async (kind, id, value, note) => {
      const ref = db.doc(`ctl/${id}`), c = plainOf(await ref.get()) || {}, now = Date.now();
      if (kind === 'coins') c.coins = (+c.coins || 0) + value; else if (kind === 'prize') c.prize = value ? { p: value, till: now + 6048e5 } : null;
      else if (kind === 'adj') c.adj = (+c.adj || 0) + value; else if (kind === 'mail') c.mail = [...(c.mail || []), { at: now, text: value }].slice(-20);
      else if (kind === 'reset') Object.assign(c, { reset: now, adj: 0, coins: 0 }); else if (kind === 'kick') c.kick = now; else c[kind] = value;
      await ref.set(c);
      if (kind === 'block' || kind === 'hide') { const s = await C.site() || {}, off = new Set(s.off || []); c.block || c.hide ? off.add(id) : off.delete(id); await db.doc('site/config').set({ ...s, off: [...off] }); }
      // корону должны видеть все, а ctl видит только сам ученик, поэтому призы лежат ещё и в настройках сайта
      if (kind === 'prize') { const s = await C.site() || {}, w = Object.fromEntries(Object.entries(s.prizes || {}).filter(([k, x]) => k !== id && x.till > now)); if (c.prize) w[id] = { w: value.split(',')[0], till: c.prize.till }; await db.doc('site/config').set({ ...s, prizes: w }); }
      if (kind === 'reset') for (const n of ['board', 'stats']) await db.doc(`${n}/${id}`).delete();
      if (kind === 'name') for (const n of ['board', 'stats']) { const d = plainOf(await db.doc(`${n}/${id}`).get()); if (d) await db.doc(`${n}/${id}`).set({ ...d, nick: '', avatar: '' }); }
      await jot(note);
    };
    const ranked = async xpOf => {
      if (!db) return null; const s = await C.site().catch(() => null) || {}, off = s.off || [], pr = s.prizes || {};
      return (await all('board')).filter(r => !r.hide && !off.includes(r.id)).map(r => row({ ...r, look: String(r.look || '').replace(/(^|,)w:[^,]*/g, '') + (pr[r.id]?.till > Date.now() ? ',w:' + pr[r.id].w : ''), xp: xpOf(r) })).filter(r => r.xp > 0).sort((a, b) => b.xp - a.xp).map((r, i) => ({ ...r, place: i + 1, mine: r.id === me })).filter(r => r.place <= 100 || r.mine);
    };
    const lastXp = r => r.wk === monday(-7) ? r.week : r.lwk === monday(-7) ? r.lxp : 0;
    C.board = weekly => { const wk = monday(); return ranked(r => weekly ? (r.wk === wk ? r.week : 0) : r.xp); };
    C.champions = async () => (await ranked(lastXp) || []).slice(0, 3);
    C.users = async () => { const wk = monday(), [st, ct] = await Promise.all([all('stats'), all('ctl')]); return st.map(r => row({ ...r, week: r.wk === wk ? r.week : 0, ctl: (c => ({ ...c, prize: c.prize?.till > Date.now() ? c.prize.p : '', till: c.prize?.till, last: lastXp(r) }))(ct.find(c => c.id === r.id) || {}) })).sort((a, b) => b.seen.localeCompare(a.seen)); };
    return C;
  }

  // ---------- настоящий сайт ----------
  let sb; const ok = r => { if (r.error) throw r.error; return r.data; };
  const setUser = async s => {
    const u = s?.user; if (u?.id === C.user?.id) return false;
    C.user = u ? { id: u.id, email: u.email || '', since: Date.parse(u.last_sign_in_at) || 0, byPass: (u.app_metadata?.providers || []).includes('email'), name: u.user_metadata?.full_name || u.user_metadata?.name || '' } : null;
    C.admin = u ? await sb.rpc('is_admin').then(r => !!r.data, () => false) : false;
    return true;
  };
  C.ready = new Promise(res => { const s = document.createElement('script'); s.src = 'vendor/supabase.js'; s.onload = res; s.onerror = res; document.head.append(s); }).then(async () => {
    if (!window.supabase) return;
    sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, { auth: { flowType: 'pkce' } });
    await setUser((await sb.auth.getSession()).data.session);
    if (/[?&](code|error)=/.test(location.search)) history.replaceState(null, '', location.pathname + (location.hash || '#home'));
    sb.auth.onAuthStateChange((e, s) => setTimeout(async () => { const fresh = await setUser(s); if (e === 'PASSWORD_RECOVERY') C.recover = true; if (fresh || e === 'PASSWORD_RECOVERY') C.onChange(); }, 0));
  }).catch(e => console.error('Supabase', e));
  C.signIn = async p => { if (!sb) throw Error('offline'); ok(await sb.auth.signInWithOAuth({ provider: p, options: { redirectTo: location.origin + location.pathname } })); };
  C.signInEmail = async email => { if (!sb) throw Error('offline'); ok(await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } })); };
  // регистрация и вход по почте с паролем; пароль уходит только в Supabase
  const back = () => location.origin + location.pathname;
  C.signUp = async (email, password, nick) => { if (!sb) throw Error('offline'); const d = ok(await sb.auth.signUp({ email, password, options: { data: { full_name: nick }, emailRedirectTo: back() } })); return !!d.session; };
  C.signInPass = async (email, password) => { if (!sb) throw Error('offline'); ok(await sb.auth.signInWithPassword({ email, password })); };
  C.forgot = async email => { if (!sb) throw Error('offline'); ok(await sb.auth.resetPasswordForEmail(email, { redirectTo: back() })); };
  C.newPass = async password => { ok(await sb.auth.updateUser({ password })); C.recover = false; };
  C.signInAdmin = async (email, password) => {
    if (!sb) throw Error('offline'); const r = await sb.auth.signInWithPassword({ email, password });
    if (r.error) { if (r.error.status === 400) return false; throw r.error; }
    if ((await sb.rpc('is_admin')).data) return true; // дальше страницу откроет onChange
    await C.signOut(); return false;
  };
  C.signOut = async () => { await sb.auth.signOut({ scope: 'local' }); };
  C.load = async () => {
    if (!C.user) return null;
    const [g, p] = await Promise.all([sb.from('progress').select('data').eq('user_id', C.user.id).maybeSingle(), sb.from('profiles').select('nick,avatar').eq('user_id', C.user.id).maybeSingle()]);
    ok(g); ok(p); return g.data || p.data ? { ...(g.data?.data || {}), ...(p.data || {}) } : null;
  };
  let lastProfile = '';
  C.save = async S => {
    if (!C.user) return; const { nick, avatar, ...data } = S, look = C.social ? lookStr() : undefined, prof = JSON.stringify([C.user.id, nick, avatar, look]);
    ok(await sb.from('progress').upsert({ user_id: C.user.id, data }));
    if (prof !== lastProfile) { ok(await sb.from('profiles').upsert({ user_id: C.user.id, nick: (nick || '').slice(0, 24), avatar: avatar || '', ...(C.social ? { look } : {}) })); lastProfile = prof; }
  };
  // сообщения: таблицы закрыты, всё идёт через функции базы. social = false, пока новый schema.sql не выполнен
  C.social = false;
  C.pulse = async gifts => {
    if (!C.user) return null; const r = await sb.rpc('pulse', { p_gifts: gifts });
    if (r.error) { if (r.error.code === 'PGRST202') C.social = false; throw r.error; }
    C.social = true; return r.data;
  };
  const to = k => ROOMS[k] ? { p_room: k, p_peer: null } : { p_room: null, p_peer: k };
  C.chat = {
    home: async () => ok(await sb.rpc('chat_home')),
    people: async photo => { const r = await sb.rpc('chat_people', { p_photo: photo }); return r.error ? null : r.data; }, // null: новый schema.sql ещё не выполнен
    list: async (k, after = 0, before = 0) => ok(await sb.rpc('chat_list', { ...to(k), p_after: after, p_before: before })),
    send: async (k, body, { gift = '', re = null } = {}) => ok(await sb.rpc('chat_send', { ...to(k), p_body: body, p_gift: gift, p_re: re })),
    read: async (k, last) => ok(await sb.rpc('chat_read', k === 'bell' || ROOMS[k] ? { p_key: k, p_peer: null, p_last: last } : { p_key: null, p_peer: k, p_last: last })),
    person: async pid => ok(await sb.rpc('person', { p_pid: pid })),
    remove: async id => ok(await sb.rpc('chat_delete', { p_id: id })),
    block: async (pid, on) => ok(await sb.rpc('chat_block', { p_pid: pid, p_on: on })),
    report: async id => ok(await sb.rpc('chat_report', { p_id: id })),
    reports: async (close = null) => ok(await sb.rpc('chat_reports', { p_close: close }))
  };
  C.board = async weekly => sb ? ok(await sb.rpc('leaderboard', { weekly })).map(row) : null;
  C.champions = async () => { if (!sb) return []; const r = await sb.rpc('champions'); return r.error ? [] : r.data.map(row); }; // до нового schema.sql победителей просто не видно
  C.site = async () => sb ? ok(await sb.from('site').select('data').eq('id', 1).maybeSingle())?.data || null : null;
  C.saveSite = async (data, note) => ok(await sb.rpc('admin_save_site', { new_data: data, note }));
  C.mine = async () => C.user ? ok(await sb.rpc('my_state')) : null;
  C.act = async (kind, id, value, note) => ok(await sb.rpc('admin_act', { kind, target: id, val: String(value ?? ''), note }));
  C.log = async () => ok(await sb.rpc('admin_log_list'));
  C.users = async () => ok(await sb.rpc('admin_users')).map(row);
  // заходы: false значит, что новый schema.sql ещё не выполнен
  C.visit = async () => { const r = await sb.rpc('visit'); if (r.error) { if (r.error.code === 'PGRST202') return false; throw r.error; } return true; };
  C.visits = async () => { const r = await sb.rpc('admin_visits'); if (r.error?.code === 'PGRST202') return null; return ok(r).map(([id, a, b]) => ({ id, a: +a, b: +b })); };
  C.deleteMe = async () => { ok(await sb.rpc('delete_me')); await C.signOut(); };

  // AI через серверную функцию
  const ask = async prompt => {
    if (!C.user) throw { code: 'signed_out' };
    const { data, error } = await sb.functions.invoke('ai', { body: { prompt } });
    if (error) { let code = 'server'; try { code = (await error.context.json()).code || code; } catch {} throw { code }; }
    return data.text;
  };
  const sample = async (p, o) => { const text = await ask(p); o?.onText?.({ text }); return { text }; };
  sample.json = async p => { const t = await ask(p + '\nNo escribas nada fuera del JSON.'), a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a < 0) throw { code: 'server' }; return JSON.parse(t.slice(a, b + 1)); };
  if (cfg.ai) C.sample = sample; // включается в config.js, когда серверная функция ai готова
  return C;
})();

// Микрофон в обычном браузере (Chrome, Edge, Safari)
const webDictation = () => {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
  let r = null; const h = { p() {}, f() {}, s() {} };
  return {
    onPartial: f => { h.p = f; }, onFinal: f => { h.f = f; }, onState: f => { h.s = f; },
    start: ({ language }) => new Promise((ok, no) => {
      r?.abort(); const me = r = new R(); me.lang = language === 'es' ? 'es-ES' : language; me.interimResults = true; me.continuous = true;
      me.onstart = () => { h.s({ state: 'listening' }); ok(); };
      me.onresult = e => { let live = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) h.f({ text: t.trim() + ' ' }); else live += t; } if (live) h.p({ text: live }); };
      me.onerror = e => no({ code: /not-allowed|service-not-allowed/.test(e.error) ? 'not_granted' : e.error === 'aborted' ? 'stopped' : 'failed' });
      me.onend = () => { if (r === me) { r = null; h.s({ state: 'idle' }); } done?.(); done = null; };
      me.start();
    }),
    stop: () => new Promise(ok => { if (!r) return ok(); done = ok; r.stop(); setTimeout(ok, 1200); })
  };
  var done;
};
