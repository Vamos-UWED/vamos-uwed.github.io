'use strict';
// Тренажёр: задания придумываются каждый раз заново, у каждого раздела 10 уровней сложности.

/* ---------- спряжение ---------- */
const PRON = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];
const VRU = Object.fromEntries('hablar:говорить,estudiar:учиться,trabajar:работать,cantar:петь,bailar:танцевать,cocinar:готовить,comprar:покупать,viajar:путешествовать,escuchar:слушать,mirar:смотреть,desayunar:завтракать,cenar:ужинать,llamar:звонить,llegar:приходить,buscar:искать,pagar:платить,nadar:плавать,visitar:навещать,llevar:носить,necesitar:нуждаться,usar:пользоваться,practicar:практиковать,comer:есть,beber:пить,leer:читать,aprender:учить,vender:продавать,correr:бегать,comprender:понимать,vivir:жить,escribir:писать,abrir:открывать,recibir:получать,subir:подниматься,compartir:делиться,ser:быть,estar:находиться,ir:идти,tener:иметь,hacer:делать,querer:хотеть,poder:мочь,saber:знать,poner:класть,salir:выходить,venir:приходить,decir:сказать,dar:давать,ver:видеть,traer:приносить,conocer:знакомиться,empezar:начинать,pensar:думать,cerrar:закрывать,entender:понимать,preferir:предпочитать,jugar:играть,dormir:спать,volver:возвращаться,costar:стоить,encontrar:находить,pedir:просить,servir:подавать,repetir:повторять'.split(',').map(x => x.split(':')));
const STEM = { empezar: 'e>ie', pensar: 'e>ie', cerrar: 'e>ie', entender: 'e>ie', preferir: 'e>ie', querer: 'e>ie', jugar: 'u>ue', dormir: 'o>ue', volver: 'o>ue', costar: 'o>ue', encontrar: 'o>ue', poder: 'o>ue', pedir: 'e>i', servir: 'e>i', repetir: 'e>i' };
const YO = { hacer: 'hago', saber: 'sé', poner: 'pongo', salir: 'salgo', dar: 'doy', ver: 'veo', traer: 'traigo', conocer: 'conozco' };
const FULL = { ser: 'soy eres es somos sois son', estar: 'estoy estás está estamos estáis están', ir: 'voy vas va vamos vais van', tener: 'tengo tienes tiene tenemos tenéis tienen', venir: 'vengo vienes viene venimos venís vienen', decir: 'digo dices dice decimos decís dicen', dar: 'doy das da damos dais dan', ver: 'veo ves ve vemos veis ven' };
const PAST = { ser: 'fu', ir: 'fu', estar: 'estuv', tener: 'tuv', hacer: 'hic', poder: 'pud', poner: 'pus', querer: 'quis', saber: 'sup', venir: 'vin', decir: 'dij', traer: 'traj' };
const PASTF = { ser: 'fui fuiste fue fuimos fuisteis fueron', ir: 'fui fuiste fue fuimos fuisteis fueron', dar: 'di diste dio dimos disteis dieron', ver: 'vi viste vio vimos visteis vieron', leer: 'leí leíste leyó leímos leísteis leyeron' };
const PART = { hacer: 'hecho', ver: 'visto', escribir: 'escrito', abrir: 'abierto', poner: 'puesto', decir: 'dicho', volver: 'vuelto', leer: 'leído', traer: 'traído' };
const GER = { decir: 'diciendo', leer: 'leyendo', ir: 'yendo', venir: 'viniendo', traer: 'trayendo', poder: 'pudiendo', pedir: 'pidiendo', servir: 'sirviendo', repetir: 'repitiendo', preferir: 'prefiriendo', dormir: 'durmiendo' };
const endOf = v => v.slice(-2), base = v => v.slice(0, -2);
const bend = v => { const [a, b] = STEM[v].split('>'), s = base(v), i = s.lastIndexOf(a); return s.slice(0, i) + b + s.slice(i + 1); };
const present = v => { if (FULL[v]) return FULL[v].split(' '); const e = { ar: 'o as a amos áis an', er: 'o es e emos éis en', ir: 'o es e imos ís en' }[endOf(v)].split(' '), f = e.map((x, i) => (STEM[v] && i !== 3 && i !== 4 ? bend(v) : base(v)) + x); if (YO[v]) f[0] = YO[v]; return f; };
const participle = v => PART[v] || base(v) + (endOf(v) === 'ar' ? 'ado' : 'ido');
const perfecto = v => 'he has ha hemos habéis han'.split(' ').map(h => h + ' ' + participle(v));
const gerundio = v => GER[v] || base(v) + (endOf(v) === 'ar' ? 'ando' : 'iendo');
const indef = v => {
  if (PASTF[v]) return PASTF[v].split(' ');
  if (PAST[v]) { const f = ['e', 'iste', 'o', 'imos', 'isteis', /j$/.test(PAST[v]) ? 'eron' : 'ieron'].map(x => PAST[v] + x); if (v === 'hacer') f[2] = 'hizo'; return f; }
  const ar = endOf(v) === 'ar', f = (ar ? 'é aste ó amos asteis aron' : 'í iste ió imos isteis ieron').split(' ').map(x => base(v) + x);
  if (ar) f[0] = f[0].replace(/gé$/, 'gué').replace(/cé$/, 'qué').replace(/zé$/, 'cé');
  if (/ir$/.test(v) && STEM[v]) { const s = base(v), a = STEM[v][0], i = s.lastIndexOf(a), t = s.slice(0, i) + (a === 'o' ? 'u' : 'i') + s.slice(i + 1); f[2] = t + 'ió'; f[5] = t + 'ieron'; }
  return f;
};
const ALLV = Object.keys(VRU), REG = ALLV.filter(v => !STEM[v] && !YO[v] && !FULL[v]), IRR = ['ser', 'estar', 'ir', 'tener', 'hacer', 'decir', 'venir', 'poner', 'salir', 'saber', 'dar', 'ver', 'traer', 'conocer'], SV = Object.keys(STEM);
const one = a => a[rnd(a.length)];
const pick3 = (good, all) => [good, ...shuffle([...new Set(all)].filter(x => x !== good)).slice(0, 3)].join('|');
const TIME = { p: ['Настоящее время', present], f: ['Прошедшее: he + причастие', perfecto], i: ['Прошедшее: pretérito indefinido', indef], g: ['Сейчас: estar + gerundio', v => present('estar').map(e => e + ' ' + gerundio(v))] };
function verbTask(list, tm, write) {
  let v = one(list); if (tm !== 'p') while (['costar', 'saber', 'conocer', 'poder', 'querer', 'ser'].includes(v) && list.length > 6) v = one(list); if (tm === 'g') while (['ir', 'venir', 'tener', 'estar', 'dar'].includes(v)) v = one(ALLV);
  const [name, f] = TIME[tm], all = f(v), p = v === 'costar' ? one([2, 5]) : rnd(6), t = { q: `${v === 'costar' ? ['', '', 'el libro', '', '', 'los libros'][p] : PRON[p]} ___ (${v})`, ask: name, why: `${v} = ${VRU[v]}. ${all.join(', ')}` };
  return write ? { ...t, k: 't', a: all[p] } : { ...t, k: 'c', a: pick3(all[p], [...all, ...(tm === 'f' ? 'he has ha hemos han'.split(' ').map(h => h + ' ' + base(v) + 'ando') : [])]) };
}
const verbGen = n => [() => verbTask(REG.filter(v => /ar$/.test(v)), 'p'), () => verbTask(REG, 'p'), () => verbTask(IRR, 'p'), () => verbTask(REG, 'p', 1), () => verbTask(SV, 'p'), () => verbTask([...IRR, ...SV], 'p', 1), () => verbTask(ALLV, 'g', rnd(2)), () => verbTask(ALLV, 'f', rnd(2)), () => verbTask(ALLV, 'i'), () => verbTask(ALLV, one(['p', 'f', 'i', 'i', 'g']), 1)][n - 1]();

/* ---------- числа, время, даты ---------- */
const N0 = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '), N10 = ',,,treinta,cuarenta,cincuenta,sesenta,setenta,ochenta,noventa'.split(','), N100 = ',ciento,doscientos,trescientos,cuatrocientos,quinientos,seiscientos,setecientos,ochocientos,novecientos'.split(',');
function num(n) {
  if (n < 30) return N0[n]; if (n < 100) return N10[n / 10 | 0] + (n % 10 ? ' y ' + N0[n % 10] : ''); if (n === 100) return 'cien';
  if (n < 1000) return N100[n / 100 | 0] + (n % 100 ? ' ' + num(n % 100) : ''); if (n === 1000000) return 'un millón';
  const k = n / 1000 | 0, h = k === 1 ? '' : num(k).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un') + ' '; return h + 'mil' + (n % 1000 ? ' ' + num(n % 1000) : '');
}
const NMAX = [10, 20, 50, 100, 100, 500, 1000, 2100, 10000, 100000];
function numGen(n) {
  const max = NMAX[n - 1], from = n > 4 ? NMAX[n - 3] : 0, x = from + rnd(max - from + 1), w = num(x), near = [...new Set([x + 1, Math.max(0, x - 1), x + 10, Math.max(0, x - 10), +String(x).split('').reverse().join(''), x * 10].filter(y => y !== x && y <= 1000000))], m = rnd(canSpeak() ? 4 : 3);
  if (m === 3) return { k: 't', say: w, q: '', a: String(x), ask: 'Послушай и напиши цифрами', why: `${x} = ${w}` };
  if (m === 0) return { k: 'c', q: String(x), a: [w, ...shuffle(near).slice(0, 3).map(num)].join('|'), ask: 'Как это сказать?', why: `${x} = ${w}` };
  if (m === 1 || n < 4) return { k: 'c', q: w, a: [x, ...shuffle(near).slice(0, 3)].join('|'), ask: 'Какое это число?', why: `${x} = ${w}` };
  return { k: 't', q: String(x), a: w, ask: 'Напиши число словами', why: `${x} = ${w}` };
}
const HR = 'una dos tres cuatro cinco seis siete ocho nueve diez once doce'.split(' ');
function clockSay(h, m) { const up = m > 30, H = HR[(h - 1 + (up ? 1 : 0)) % 12], r = up ? 60 - m : m, tail = !r ? ' en punto' : r === 30 ? ' y media' : (up ? ' menos ' : ' y ') + (r === 15 ? 'cuarto' : N0[r]); return (H === 'una' ? 'Es la ' : 'Son las ') + H + tail; }
function clockGen(n) {
  const M = [[0], [0, 30], [0, 15, 30], [15, 30, 45], [5, 10, 20, 25, 30], [35, 40, 45, 50, 55], [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]][Math.min(n, 7) - 1], h = 1 + rnd(12), m = one(M), s = clockSay(h, m), dig = h + ':' + String(m).padStart(2, '0'), alt = shuffle([[h % 12 + 1, m], [(h + 10) % 12 + 1, m], [h, (m + 30) % 60], [h, (60 - m) % 60], [h % 12 + 1, (60 - m) % 60]]);
  const why = `${dig} = ${s}`, acc = m ? s : s + '|' + s.replace(' en punto', '');
  if (n >= 8 && rnd(2) && canSpeak()) return { k: 't', say: s, q: '', a: dig + '|' + dig.replace(':', ' '), ask: 'Послушай и напиши время цифрами, например 7:30', why };
  if (n >= 5 && rnd(2) || n >= 8) return { k: 't', pic: ART.clock(h, m), q: '', a: acc, ask: '¿Qué hora es? Напиши словами', why };
  return { k: 'c', pic: ART.clock(h, m), q: '', a: [s, ...[...new Set(alt.map(x => clockSay(...x)))].filter(x => x !== s).slice(0, 3)].join('|'), ask: '¿Qué hora es?', why };
}
const DAYS = 'lunes martes miércoles jueves viernes sábado domingo'.split(' '), DRU = 'понедельник вторник среда четверг пятница суббота воскресенье'.split(' '), MON = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '), MRU = 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ');
function dateGen(n) {
  const d = rnd(7), m = rnd(12), day = 1 + rnd(28), full = `${day === 1 ? 'uno' : num(day)} de ${MON[m]}`, w = day === 1 ? full + `|primero de ${MON[m]}` : full;
  if (n === 1) return { k: 'c', q: DAYS[d], a: pick3(DRU[d], DRU), ask: 'Что это значит?', why: `${DAYS[d]} = ${DRU[d]}` };
  if (n === 2) return { k: 'c', q: `Hoy es ${DAYS[d]}. Mañana es ___`, a: pick3(DAYS[(d + 1) % 7], DAYS), ask: 'Какой день завтра?', why: DAYS.join(', ') };
  if (n === 3) return { k: 'c', q: `Después de ${MON[m]} viene ___`, a: pick3(MON[(m + 1) % 12], MON), ask: 'Какой месяц следующий?', why: MON.join(', ') };
  if (n === 4) return { k: 't', q: `Hoy es ${DAYS[d]}. Ayer fue ___`, a: DAYS[(d + 6) % 7], ask: 'Какой день был вчера? Напиши', why: DAYS.join(', ') };
  if (n < 7) return { k: 'c', ru: 1, q: `${day} ${MRU[m]}`, a: [w.split('|')[0], `${num(day % 28 + 1)} de ${MON[m]}`, `${w.split('|')[0].split(' de ')[0]} de ${MON[(m + 1) % 12]}`, `${num(day % 28 + 1)} de ${MON[(m + 1) % 12]}`].join('|'), ask: 'Выбери дату', why: `${day} ${MRU[m]} = ${full}` };
  if (n === 7 || !canSpeak() && n < 9) return { k: 't', q: `Antes de ${MON[m]} está ___`, a: MON[(m + 11) % 12], ask: 'Какой месяц раньше? Напиши', why: MON.join(', ') };
  if (n === 8) return { k: 't', say: full, q: '', a: `${day} de ${MON[m]}|${w}`, ask: 'Послушай и напиши дату', why: `${day} ${MRU[m]} = ${full}` };
  const y = 1950 + rnd(80); return n === 9 ? { k: 't', ru: 1, q: `${day} ${MRU[m]} = ___`, a: w, ask: 'Напиши дату словами', why: '' } : { k: 't', ru: 1, q: `${day} ${MRU[m]} ${y} = ___`, a: w.split('|').map(x => `${x} de ${num(y)}`).join('|'), ask: 'Напиши дату словами, с годом', why: '' };
}

/* ---------- артикли и множественное число ---------- */
const FEM = new Set(['mano', 'foto', 'moto', 'radio']);
let nounCache = null;
const nouns = () => nounCache ||= UNITS.slice(0, OWN_FROM).flatMap(u => u.list).map(w => ({ m: w.es.match(/^(el|la) ([a-záéíóúñü]+)$/), ru: w.ru })).filter(x => x.m && !/s$|[íú]$|[^áéíóú]?en$|^(agua|hambre|gente|mañana|jersey|calor|frío|norte|sur|dinero|leche|arroz|tráfico|baloncesto|mediodía|pelo|barba|nieve|aceite|azúcar|infancia|gazpacho|basura|espalda)$/.test(x.m[2])).map(x => ({ a: x.m[1], n: x.m[2], ru: x.ru })).filter((x, i, l) => l.findIndex(y => y.n === x.n) === i);
const plural = n => /z$/.test(n) ? n.slice(0, -1) + 'ces' : /[aeioué]$|[áó]$/.test(n) ? n + 's' : n.replace(/([áéíóú])([ns])$/, (_, v, c) => flat(v) + c) + 'es';
const ADJ = [['rojo', 'красный'], ['blanco', 'белый'], ['pequeño', 'маленький'], ['bonito', 'красивый'], ['barato', 'дешёвый'], ['nuevo', 'новый'], ['viejo', 'старый']];
function artGen(n) {
  const { a, n: w, ru } = one(nouns()), f = a === 'la', pl = plural(w), [ad, adr] = one(ADJ), A = (fem, many) => (fem ? ad.slice(0, -1) + 'a' : ad) + (many ? 's' : ''), why = `${a} ${w} = ${ru}, ${f ? 'las' : 'los'} ${pl}`;
  const c = (q, good, all, ask) => ({ k: 'c', q, a: pick3(good, all), ask, why });
  if (n === 1) return c(`___ ${w}`, a, ['el', 'la'], 'Выбери артикль');
  if (n === 2) return c(`___ ${w}`, f ? 'una' : 'un', ['un', 'una'], 'Выбери артикль');
  if (n === 3) return c(`___ ${pl}`, f ? 'las' : 'los', ['el', 'la', 'los', 'las'], 'Выбери артикль');
  if (n === 4) return c(`${a} ${w} → ${f ? 'las' : 'los'} ___`, pl, [w + 's', w + 'es', w + 'ses', w.slice(0, -1) + 'es'], 'Сделай множественное число');
  if (n === 5) return { k: 't', q: `${a} ${w} → ${f ? 'las' : 'los'} ___`, a: pl, ask: 'Напиши множественное число', why };
  if (n === 6) return c(`${a} ${w} ___`, A(f, 0), [A(0, 0), A(1, 0), A(0, 1), A(1, 1)], `Выбери форму: ${adr}`);
  if (n === 7) return c(`${f ? 'las' : 'los'} ${pl} ___`, A(f, 1), [A(0, 0), A(1, 0), A(0, 1), A(1, 1)], `Выбери форму: ${adr}`);
  if (n === 8) return { k: 't', q: `${f ? 'las' : 'los'} ${pl} ___ (${ad})`, a: A(f, 1), ask: 'Поставь слово в нужную форму', why };
  if (n === 9) return { k: 't', q: `${a} ${w} ${A(f, 0)} → ___`, a: `${f ? 'las' : 'los'} ${pl} ${A(f, 1)}`, ask: 'Всё во множественное число', why };
  return { k: 't', q: `${f ? 'unas' : 'unos'} ${pl} ${A(f, 1)} → ___`, a: `${f ? 'una' : 'un'} ${w} ${A(f, 0)}`, ask: 'Всё в единственное число', why };
}

/* ---------- фразы и диктант ---------- */
const byLen = (l, n, len) => { const s = [...l].sort((a, b) => len(a) - len(b)), k = s.length / 10; return s.slice(Math.floor(Math.max(0, n - 2) * k), Math.ceil((n + 1) * k)); };
function dictGen(n) { const U = open(UNITS); if (n < 4) { const l = byLen(U.flatMap(u => u.list.filter(typed)), n * 3, w => w.es.length), w = one(l); return { ...hearIt(w.es), why: `${w.es} = ${w.ru}` }; } return hearIt(one(byLen([...new Set(U.flatMap(phrases))], n, s => s.length))); }
function transGen(n) { const l = open(UNITS).flatMap(u => u.ex.map((e, i) => e[0] === 'b' ? u.id + ':' + i : 0).filter(Boolean)).map(fromKey), t = { ...one(byLen(l, n, x => x.a.split('|')[0].length)), key: null }; if (n < 5) return t; if (n < 7) { const has = words(t.a), extra = shuffle(['el', 'la', 'es', 'son', 'de', 'en', 'muy', 'no', 'un', 'una', 'con', 'está']).filter(w => !has.includes(w)).slice(0, 2); return { ...t, x: [t.x, ...extra].filter(Boolean).join(' ') }; } return { ...t, k: 'r' }; }

const DRILLS = [
  ['verb', 'Глаголы', '60 глаголов, 4 времени. От hablar до прошедшего.', 'yo', '#e0361b', verbGen], ['num', 'Числа', 'От 1 до 100 000. Читай, слушай, пиши.', '123', '#2743e3', numGen], ['time', 'Который час', 'Живые часы и фразы про время.', '7:30', '#1f9458', clockGen],
  ['art', 'Артикли', 'El, la, los, las, множественное число и прилагательные.', 'el/la', '#7a4fd6', artGen], ['date', 'Даты', 'Дни недели, месяцы, годы.', '24', '#0f7f9c', dateGen], ['trans', 'Перевод', 'Собирай, потом пиши фразы целиком.', 'ABC', '#b5480a', transGen], ['dict', 'Диктант', 'Слушай и пиши: слова, фразы, предложения.', '“ ”', '#c2307a', dictGen]
];
const drills = () => DRILLS.filter(d => d[0] !== 'dict' || canSpeak());
const uniq = f => { const seen = new Set(), l = []; for (let i = 0; l.length < 10 && i < 200; i++) { const t = f(), k = (t.q || t.say) + t.a.split('|')[0] + (t.pic ? t.a : ''); if (!seen.has(k) || i > 60) { seen.add(k); l.push(t); } } return l; };
function runDrill(id, n) {
  const D = DRILLS.find(d => d[0] === id), max = S.dr[id] || 1; n ||= max;
  start({ kind: 'drill', title: D[1], tasks: uniq(() => D[5](n)), done: (R, p) => {
    const ok = p >= .75, up = ok && n === max && max < 10; if (up) S.dr[id] = max + 1; else S.dr[id] ||= 1; did('drill'); if (up) gain(15); else save(); award();
    endCard(ok, up ? `Открыт уровень ${n + 1}` : ok ? '¡Muy bien!' : 'Ещё раз, и получится', `Верно с первого раза: ${R.right} из ${R.total}.${ok ? '' : ' Для следующего уровня нужно 75%.'}`, [[up ? 'Следующий уровень' : 'Ещё 10 заданий', () => runDrill(id, up ? n + 1 : n)], ['Все тренажёры', drill]]);
  } });
}
function survival() {
  const make = i => { const lv = Math.min(10, 1 + Math.floor(i / 4)), D = one(drills()); return { ...D[5](Math.max(1, lv - rnd(3))) }; }; let i = 1;
  start({ kind: 'sur', title: 'Без остановки', tasks: [make(0)], lives: 3, more: () => make(i++), done: R => { const best = newBest('survival', R.right); did('drill'); save(); endCard(R.right > 4, `${R.right} верных ответов`, best ? 'Новый рекорд!' : `Рекорд: ${S.best.survival || 0}`, [['Ещё раз', survival], ['Все тренажёры', drill]]); } });
}

/* ---------- карточки с повторением: чем лучше помнишь, тем реже слово ---------- */
const GAP = [0, 1, 2, 4, 9, 21], dayN = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
let cardUnit = -1;
const deck = () => { const l = cardUnit === -2 ? S.words.map(([es, ru]) => ({ es, ru })) : cardUnit < 0 ? open(UNITS).filter(u => S.stars[u.id] || u.id < 3).flatMap(u => u.list) : UNITS[cardUnit].list; return l.filter((w, i) => l.findIndex(x => x.es === w.es) === i); };
const due = l => l.filter(w => S.srs[w.es] && S.srs[w.es][1] <= dayN());
function cards() {
  const l = deck(), old = due(l), fresh = l.filter(w => !S.srs[w.es]);
  show(`<a class="back" href="#drill" id="bk">← Тренажёр</a><h1>Карточки</h1><p class="lead">Слово возвращается через день, два, четыре, девять и двадцать один день. Так оно остаётся в памяти.</p>
  <section class="card"><div class="kpi"><span><span>Пора повторить:</span> <b data-ntr>${old.length}</b></span><span><span>Новых:</span> <b data-ntr>${fresh.length}</b></span></div><div class="row next"><button class="btn red" id="go" ${old.length + fresh.length ? '' : 'disabled'}>Начать: ${Math.min(15, old.length + fresh.length)} карточек</button></div></section>
  <h2 style="margin-top:28px">Какие слова учить</h2><div id="gu"><div class="chips" style="margin-top:12px"><button data-u="-1" aria-pressed="${cardUnit === -1}">Пройденные уроки</button>${S.words.length ? `<button data-u="-2" aria-pressed="${cardUnit === -2}">Мои слова из текстов</button>` : ''}</div>${chipRows(id => cardUnit === id)}</div>`);
  $('#bk').onclick = e => { e.preventDefault(); drill(); }; $$('#gu button').forEach(b => b.onclick = () => { cardUnit = +b.dataset.u; const y = scrollY; cards(); scrollTo(0, y); });
  $('#go').onclick = () => runCards([...shuffle(old), ...shuffle(fresh)].slice(0, 15));
}
function runCards(list) {
  const total = list.length; let ok = 0, n = 0; const again = [];
  const next = () => {
    const w = list.shift() || again.shift(); if (!w) { gain(ok * 3 + 5); return endCard(true, 'Карточки готовы', `Сразу вспомнил: ${ok} из ${total}.`, [['Ещё карточки', cards], ['Все тренажёры', drill]]); }
    const es = Math.random() < .6 || w.back; let up = false;
    show(`<div class="play"><div class="row" style="flex-wrap:nowrap"><button class="back" id="quit">✕ Выйти</button><div class="bar" role="progressbar" aria-valuenow="${n}" aria-valuemax="${total}"><i style="width:${n / total * 100}%"></i></div></div><button class="flash" id="fl"><div><span ${es ? 'lang="es"' : ''}>${esc(es ? w.es : w.ru)}</span><small>Вспомни и нажми</small></div></button><div class="yn" id="yn" hidden><button data-y="1">Помню</button><button class="no" data-y="0">Ещё раз</button></div></div>`);
    $('#quit').onclick = cards; if (es && S.auto !== 'off') say(w.es);
    $('#fl').onclick = () => { if (up) return say(w.es); up = true; $('#fl').classList.add('up'); $('#fl div').innerHTML = `<span lang="es">${esc(w.es)}</span><small>${esc(w.ru)}</small>`; $('#yn').hidden = false; if (!es) say(w.es); };
    const mark1 = y => { if (!up) return; const s = S.srs[w.es] || [0, 0]; if (!w.back) { const b = y ? Math.min(5, s[0] + 1) : 0; S.srs[w.es] = [b, dayN() + GAP[b]]; if (y) ok++; n++; did('cards'); } beep(y ? 'ok' : 'no'); if (!y && !(w.back > 2)) again.push({ ...w, back: (w.back || 0) + 1 }); save(); next(); };
    $$('#yn button').forEach(b => b.onclick = () => mark1(b.dataset.y === '1'));
    const key = e => { if (!up && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); $('#fl').click(); } else if (e.key === '1' || e.key === 'ArrowLeft') mark1(true); else if (e.key === '2' || e.key === 'ArrowRight') mark1(false); }; addEventListener('keydown', key); stops.push(() => removeEventListener('keydown', key));
  };
  next();
}
function drill() {
  const n = due(deck()).length;
  show(`<h1>Тренажёр</h1><p class="lead">Задания каждый раз новые, они не заканчиваются. 75% верных ответов открывают следующий уровень.</p><div class="grid">
  <section class="drill" style="--i:0;--c:#e2a400"><span class="di" style="color:#171a4a">✦</span><h3>Карточки</h3><p>Умное повторение слов. ${n ? `Пора повторить: ${n}` : 'Начни с новых слов.'}</p><button class="btn" id="cards">Повторять</button></section>
  <section class="drill" style="--i:1;--c:#171a4a"><span class="di">∞</span><h3>Без остановки</h3><p><span>Всё вперемешку, три жизни.</span> <span>Рекорд: ${S.best.survival || 0}</span></p><button class="btn red" id="sur">Играть</button></section>
  ${drills().map(([id, t, d, i, c], k) => { const m = S.dr[id] || 1; return `<section class="drill" style="--i:${k + 2};--c:${c}"><span class="di" data-ntr style="font-size:${i.length > 3 ? 16 : 21}px">${i}</span><h3>${t}</h3><p>${d}</p><div class="pips" role="img" aria-label="Уровень ${m} из 10">${[...Array(10)].map((_, j) => `<i class="${j < m ? 'on' : ''}"></i>`).join('')}</div><div class="row"><button class="btn alt" data-dr="${id}">Уровень ${m}</button>${m > 1 ? `<button class="link" data-low="${id}">Легче</button>` : ''}</div></section>`; }).join('')}</div>`);
  $('#cards').onclick = cards; $('#sur').onclick = survival;
  $$('[data-dr]').forEach(b => b.onclick = () => runDrill(b.dataset.dr)); $$('[data-low]').forEach(b => b.onclick = () => runDrill(b.dataset.low, S.dr[b.dataset.low] - 1));
}
