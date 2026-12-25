'use strict';
// Быстрые игры: картинка по кусочкам, гонка, бомба, учитель спрашивает, слово дня. Без 3D, поэтому идут на любом телефоне.

/* ---------- картинки для игры «Что там?» ---------- */
const PICS = (() => {
  const B = '#2743e3', R = '#ff4a2e', Y = '#ffcf24', G = '#2fae6a', K = '#ff5fa0', V = '#8a63d8', C = '#38c6e8', I1 = '#171a4a', W = '#fff', M = '#8a4424', O = '#ff8a3c';
  const p = (c, d) => `<path d="${d}" fill="${c}"/>`, o = (c, x, y, r, s = r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${s}" fill="${c}"/>`, r = (c, x, y, w, h, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"/>`, l = (c, w, d) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ray = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n} 60 60)">${f(i)}</g>`).join('');
  return [
    ['la casa', 'дом', C, r(Y, 26, 54, 68, 50) + p(R, 'M60 14l48 42H12z') + r(B, 51, 74, 20, 30, 3) + r(W, 33, 64, 12, 12, 2) + r(W, 77, 64, 12, 12, 2)],
    ['el sol', 'солнце', C, ray(8, () => r(O, 56, 8, 8, 18, 4)) + o(Y, 60, 60, 28) + o(I1, 50, 56, 3.5) + o(I1, 70, 56, 3.5) + l(I1, 4, 'M50 68q10 9 20 0')],
    ['la luna', 'луна', I1, p(Y, 'M72 14a48 48 0 1 0 34 66A40 40 0 0 1 72 14z') + o(W, 96, 30, 3) + o(W, 106, 50, 2) + o(W, 88, 50, 2)],
    ['el pez', 'рыба', B, p(O, 'M84 60l28-24v48z') + o(Y, 54, 60, 40, 26) + l(O, 5, 'M56 38q14 22 0 44') + o(W, 32, 54, 8) + o(I1, 30, 54, 4)],
    ['el árbol', 'дерево', C, r(M, 53, 66, 14, 42, 3) + o(G, 38, 56, 24) + o(G, 82, 56, 24) + o(G, 60, 36, 28) + o(R, 44, 50, 5) + o(R, 66, 30, 5) + o(R, 80, 58, 5)],
    ['el helado', 'мороженое', '#bfeeff', p(O, 'M34 58h52l-26 54z') + l(M, 3, 'M44 66l22 28M76 66L54 94') + o(K, 44, 48, 19) + o(W, 76, 48, 19) + o(R, 60, 28, 19)],
    ['la guitarra', 'гитара', Y, `<g transform="rotate(38 60 60)">${r(M, 55, 4, 10, 54, 3) + r(I1, 51, 0, 18, 14, 3) + o(R, 60, 66, 21) + o(R, 60, 90, 29, 26) + o(I1, 60, 72, 9) + r(I1, 46, 94, 28, 6, 3)}</g>`],
    ['el avión', 'самолёт', C, `<g transform="rotate(45 60 60)">${p(R, 'M60 38l52 34v12L60 72 8 84V72z') + p(R, 'M60 88l22 16v8l-22-6-22 6v-8z') + r(W, 51, 6, 18, 102, 9) + p(B, 'M52 24q8-6 16 0v8H52z')}</g>`],
    ['la sandía', 'арбуз', Y, p(G, 'M6 40a54 54 0 0 0 108 0z') + p(W, 'M14 40a46 46 0 0 0 92 0z') + p(R, 'M19 40a41 41 0 0 0 82 0z') + [[40, 52], [60, 52], [80, 52], [50, 66], [70, 66]].map(a => o(I1, a[0], a[1], 3, 4.500)).join('')],
    ['la manzana', 'яблоко', '#d2f5df', o(R, 44, 70, 28, 34) + o(R, 76, 70, 28, 34) + l(M, 6, 'M60 42q0-16 8-26') + p(G, 'M68 28q12-20 32-14-8 20-32 14z') + o('#ff9a86', 34, 58, 6, 10)],
    ['el plátano', 'банан', B, p(Y, 'M22 20c-6 50 30 88 84 74 4-1 4-8 0-9C70 86 44 60 38 18c-1-6-15-6-16 2z') + p(M, 'M21 12h17v10H21z') + p(M, 'M104 84l8 3-3 9-6-1z')],
    ['las uvas', 'виноград', '#fff3b0', l(M, 5, 'M60 28V10') + p(G, 'M60 22q18-18 36-4-14 16-36 4z') + [[36, 40], [60, 40], [84, 40], [48, 60], [72, 60], [60, 80]].map(a => o(V, a[0], a[1], 14) + o('#c3a4ff', a[0] - 4, a[1] - 5, 3)).join('')],
    ['la naranja', 'апельсин', G, o('#ff9b2e', 60, 60, 46) + o('#ffe9c4', 60, 60, 39) + ray(8, () => p('#ff9b2e', 'M60 55l-11-27q11-9 22 0z'))],
    ['el limón', 'лимон', C, `<g transform="rotate(-24 60 60)">${o(Y, 60, 60, 44, 31) + o(Y, 104, 60, 9, 8) + o(Y, 16, 60, 9, 8) + o('#fff3b0', 44, 46, 12, 5)}</g>`],
    ['la zanahoria', 'морковь', '#bfeeff', p(G, 'M78 40Q72 8 86 6q4 12 2 24 10-16 24-12-4 18-26 26z') + p('#ff7a2e', 'M90 34Q104 48 88 60L18 108q-10 4-6-6L62 32q12-14 28 2z') + l('#c25a00', 3, 'M66 44l12 10M50 62l12 9M36 82l8 6')],
    ['el queso', 'сыр', R, p(Y, 'M10 62L84 26q26 6 26 36z') + p('#ffb300', 'M10 62h100v34H10z') + o('#d98a00', 34, 78, 8) + o('#d98a00', 70, 84, 6) + o('#d98a00', 92, 72, 7) + o('#e8a512', 74, 48, 8, 5)],
    ['el huevo', 'яйцо', B, p(W, 'M22 40C40 10 66 26 86 28c26 4 28 38 14 54-16 18-34 8-52 18C22 108 4 76 22 40z') + o(Y, 58, 62, 20) + o('#fff0a0', 51, 55, 6)],
    ['la pizza', 'пицца', G, p('#c8894e', 'M8 26Q60 2 112 26l-6 14Q60 18 14 40z') + p(Y, 'M14 38Q60 18 106 38L60 114z') + o(R, 48, 48, 9) + o(R, 74, 52, 9) + o(R, 60, 78, 8) + o(G, 62, 38, 3) + o(G, 44, 66, 3)],
    ['el café', 'кофе', O, r(W, 22, 50, 62, 50, 14) + `<path d="M84 60q22-2 18 16-4 12-20 10" fill="none" stroke="${W}" stroke-width="8"/>` + o(M, 53, 52, 28, 7) + l(W, 4, 'M40 38q-6-8 0-16M54 36q-6-8 0-16M68 38q-6-8 0-16') + r('#ffe9c4', 12, 100, 84, 8, 4)],
    ['la tarta', 'торт', C, r(K, 18, 56, 84, 44, 8) + p(W, 'M18 62q0-12 12-12h60q12 0 12 12v8q-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0-7 10-14 0z') + r(B, 56, 28, 8, 22, 2) + p(O, 'M60 10q10 12 0 18-10-6 0-18z') + r(W, 8, 100, 104, 6, 3)],
    ['el libro', 'книга', Y, p(B, 'M8 26h50v72H8zM62 26h50v72H62z') + p(W, 'M14 20q24-6 44 8v62q-20-12-44-6zM106 20q-24-6-44 8v62q20-12 44-6z') + l(O, 3.5, 'M22 36q14-2 26 6M22 50q14-2 26 6M22 64q14-2 26 6M98 36q-14-2-26 6M98 50q-14-2-26 6M98 64q-14-2-26 6')],
    ['el lápiz', 'карандаш', K, `<g transform="rotate(45 60 60)">${r(Y, 50, 18, 20, 66) + r('#e8a512', 63, 18, 7, 66) + r(R, 50, 4, 20, 12, 5) + r('#c7cde8', 50, 14, 20, 7) + p('#ffe9c4', 'M50 84h20l-10 26z') + p(I1, 'M56 100h8l-4 11z')}</g>`],
    ['la mochila', 'рюкзак', '#fff3b0', `<path d="M44 26q0-16 16-16t16 16" fill="none" stroke="${I1}" stroke-width="6"/>` + r(R, 24, 22, 72, 86, 22) + r('#c22d18', 34, 62, 52, 36, 8) + r(Y, 34, 44, 52, 7, 3) + r(Y, 55, 70, 10, 12, 3)],
    ['las tijeras', 'ножницы', C, l('#c7cde8', 10, 'M34 12L68 72M86 12L52 72') + `<g fill="none" stroke="${R}" stroke-width="9"><circle cx="40" cy="90" r="16"/><circle cx="80" cy="90" r="16"/></g>` + o(I1, 60, 60, 4)],
    ['el ordenador', 'компьютер', V, r(I1, 14, 18, 92, 62, 8) + r(C, 21, 25, 78, 48, 3) + p('#c7cde8', 'M50 80h20l4 16H46z') + r('#c7cde8', 34, 94, 52, 8, 4) + l(W, 5, 'M34 40h34M34 52h48M34 62h22')],
    ['el móvil', 'телефон', Y, r(I1, 34, 6, 52, 108, 12) + r(C, 39, 17, 42, 82, 3) + r(R, 45, 24, 13, 13, 4) + r(Y, 62, 24, 13, 13, 4) + r(G, 45, 42, 13, 13, 4) + r(W, 62, 42, 13, 13, 4) + o(W, 60, 106, 4)],
    ['la llave', 'ключ', B, `<g transform="rotate(-45 60 60)"><circle cx="28" cy="60" r="17" fill="none" stroke="${Y}" stroke-width="11"/>${r(Y, 46, 55, 66, 11, 3) + r(Y, 88, 60, 9, 20, 2) + r(Y, 103, 60, 9, 16, 2)}</g>`],
    ['el reloj', 'часы', R, o(I1, 60, 60, 50) + o(W, 60, 60, 42) + ray(12, () => r(I1, 58.5, 21, 3, 7)) + l(I1, 6, 'M60 60V36') + l(R, 5, 'M60 60l20 12') + o(I1, 60, 60, 5)],
    ['el paraguas', 'зонт', C, l(M, 6, 'M60 14v78q0 14-13 14-10 0-11-10') + p(R, 'M8 62Q12 16 60 16t52 46q-9-9-17 0-9-9-18 0-9-9-17 0-9-9-17 0-9-9-18 0-9-9-17 0z') + p(Y, 'M43 62Q44 26 60 16q16 10 17 46-9-9-17 0-9-9-17 0z')],
    ['la lámpara', 'лампа', I1, p('#fff3b055', 'M36 56h48l28 60H8z') + p(Y, 'M42 16h36l16 40H26z') + r('#c7cde8', 56, 56, 8, 42) + r(R, 38, 98, 44, 9, 4)],
    ['la cama', 'кровать', '#ffd6e6', r(M, 8, 26, 9, 76, 3) + r(M, 103, 56, 9, 46, 3) + r('#a8643e', 8, 78, 104, 13, 2) + r(W, 20, 50, 28, 18, 8) + p(B, 'M46 58q30-10 58 0v22H46z') + r(Y, 46, 62, 58, 6)],
    ['la silla', 'стул', G, r(M, 32, 10, 9, 98, 3) + r(M, 76, 62, 9, 46, 3) + r(Y, 32, 14, 9, 44) + r(Y, 36, 20, 8, 34, 2) + r(R, 28, 56, 62, 13, 5) + r(M, 36, 82, 44, 6)],
    ['la puerta', 'дверь', Y, r(M, 28, 8, 64, 104, 4) + r(R, 35, 15, 50, 97, 2) + r('#c22d18', 42, 24, 36, 32, 3) + r('#c22d18', 42, 66, 36, 36, 3) + o(Y, 78, 62, 4.500)],
    ['el coche', 'машина', '#bfeeff', p(R, 'M8 84V66q0-8 10-9l14-3 14-20q3-5 10-5h26q6 0 9 5l10 20 6 2q7 2 7 10v18z') + p(C, 'M42 54l11-15h12v15zM71 54V39h11q2 0 4 4l6 11z') + o(I1, 34, 86, 13) + o(I1, 86, 86, 13) + o(W, 34, 86, 5) + o(W, 86, 86, 5) + o(Y, 12, 68, 4)],
    ['la bicicleta', 'велосипед', '#d2f5df', `<g fill="none" stroke="${I1}" stroke-width="6"><circle cx="28" cy="78" r="21"/><circle cx="92" cy="78" r="21"/></g>` + l(R, 6, 'M28 78l18-36h34L56 78zM46 42l10 36M92 78L78 32h12') + l(I1, 6, 'M38 38h16')],
    ['el barco', 'корабль', C, r(M, 57, 12, 5, 62) + p(W, 'M66 14q32 26 28 54H66z') + p(Y, 'M53 24Q32 44 26 68h27z') + p(R, 'M12 74h96l-16 26H28z') + p(B, 'M0 98q10-8 20 0t20 0 20 0 20 0 20 0 20 0v22H0z')],
    ['el tren', 'поезд', G, r(R, 24, 12, 72, 78, 16) + r(C, 34, 26, 52, 28, 6) + r(W, 24, 62, 72, 6) + o(Y, 40, 78, 6) + o(Y, 80, 78, 6) + r(I1, 34, 90, 52, 7, 2) + l(I1, 5, 'M40 98l-10 14M80 98l10 14M34 106h52')],
    ['el gato', 'кот', B, p(O, 'M24 50V14l22 14h28l22-14v36q8 52-36 52T24 50z') + o(W, 60, 78, 20, 14) + o(I1, 44, 56, 5, 7) + o(I1, 76, 56, 5, 7) + p(K, 'M54 70h12l-6 7z') + l(I1, 3, 'M60 77v5q-5 6-10 2M60 82q5 6 10 2M16 70l22 4M16 82l22-2M104 70l-22 4M104 82l-22-2')],
    ['el perro', 'собака', Y, o('#c98a4e', 60, 60, 36, 40) + p(M, 'M30 26q-22-2-20 30 2 22 16 16 8-26 4-46zM90 26q22-2 20 30-2 22-16 16-8-26-4-46z') + o('#fff0dc', 60, 78, 20, 17) + o(I1, 46, 54, 5) + o(I1, 74, 54, 5) + o(I1, 60, 70, 8, 6) + p(K, 'M54 86h12v8q-6 8-12 0z')],
    ['el pájaro', 'птица', '#d2f5df', p('#1c2fb0', 'M88 66l26-12-8 28z') + o(B, 60, 64, 36, 28) + o(B, 36, 44, 20) + p(O, 'M18 40L4 48l15 5z') + o(W, 32, 40, 6) + o(I1, 31, 40, 3) + p(C, 'M52 62q24-14 34 6-14 20-34-6z') + l(O, 4, 'M54 92v14M68 92v14')],
    ['la flor', 'цветок', '#bfeeff', l(G, 7, 'M60 62v50') + p(G, 'M60 100q-26 2-30-18 24-2 30 18zM60 92q24 0 28-18-24-2-28 18z') + `<g transform="translate(0 -18)">${ray(6, () => o(K, 60, 36, 12, 16)) + o(Y, 60, 60, 13)}</g>`],
    ['el zapato', 'ботинок', Y, p(M, 'M18 34q16 8 30 0l14 24 36 10q14 4 14 20H16q-6-28 2-54z') + r(I1, 14, 86, 98, 10, 4) + l(W, 4, 'M48 48l10-6M54 58l10-6M62 66l8-8')],
    ['la camiseta', 'футболка', G, p(W, 'M40 14L8 32l12 26 14-6v56h52V52l14 6 12-26-32-18q-20 16-40 0z') + l(R, 7, 'M34 66h52M34 82h52')],
    ['las gafas', 'очки', O, o(I1, 34, 62, 26) + o(I1, 86, 62, 26) + o(C, 34, 62, 18) + o(C, 86, 62, 18) + l(I1, 7, 'M56 58q4-6 8 0M10 54L4 44M110 54l6-10') + l(W, 4, 'M26 56l8-7M78 56l8-7')],
    ['el corazón', 'сердце', '#ffd6e6', p(R, 'M60 108C6 68 4 38 18 24q22-20 42 8 20-28 42-8c14 14 12 44-42 84z') + o('#ff9a86', 34, 42, 8, 11)],
    ['la estrella', 'звезда', B, p(Y, 'M60 8l15 34 37 4-28 25 8 37-32-19-32 19 8-37L8 46l37-4z') + o(I1, 50, 60, 4) + o(I1, 70, 60, 4) + l(I1, 4, 'M50 72q10 8 20 0')],
    ['la pelota', 'мяч', G, o(W, 60, 60, 46) + p(I1, 'M60 42l17 12-7 20H50l-7-20z') + l(I1, 4, 'M60 42V16M77 54l24-10M70 74l15 23M50 74l-15 23M43 54L19 44')],
    ['la maleta', 'чемодан', C, `<path d="M44 34V18h32v16" fill="none" stroke="${I1}" stroke-width="7"/>` + r(R, 10, 32, 100, 70, 12) + r(Y, 26, 32, 9, 70) + r(Y, 85, 32, 9, 70) + r(I1, 52, 60, 16, 10, 3)],
    ['la nieve', 'снег', B, ray(6, () => l(W, 6, 'M60 60V12M60 28l-10-9M60 28l10-9M60 42l-9-8M60 42l9-8')) + o(W, 60, 60, 7)],
    ['la lluvia', 'дождь', '#5b7cff', o(W, 40, 46, 22) + o(W, 66, 36, 26) + o(W, 88, 50, 18) + r(W, 28, 46, 70, 22, 11) + l(C, 6, 'M36 80l-6 14M56 80l-6 14M76 80l-6 14M96 80l-6 14M46 100l-4 9M70 100l-4 9')],
    ['la montaña', 'гора', C, p('#5a63b8', 'M50 106L84 40l36 66z') + p(B, 'M0 106L46 20l46 86z') + p(W, 'M46 20l16 30-9-4-7 9-7-9-9 4z') + p(G, 'M0 100h120v20H0z') + o(Y, 98, 22, 11)],
    ['el cuchillo', 'нож', Y, `<g transform="rotate(40 60 60)">${p('#c7cde8', 'M50 6q22 10 20 60H50z') + p(W, 'M50 6q8 20 8 60h-8z') + r(R, 48, 66, 20, 46, 8) + o(W, 58, 78, 3) + o(W, 58, 98, 3)}</g>`]
  ].map(([es, ru, bg, a]) => ({ es, ru, svg: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M0 0h120v120H0z" fill="${bg}"/>${a}</svg>` }));
})();

/* ---------- общие детали ---------- */
// цифры 1–4 на клавиатуре нажимают варианты ответа
const keyPick = () => { const k = e => { if (/^[1-4]$/.test(e.key) && !e.target.matches?.('input,textarea')) $$('.four .opt,.three .opt')[e.key - 1]?.click(); }; addEventListener('keydown', k); stops.push(() => removeEventListener('keydown', k)); };
const comboHtml = n => n > 1 ? `<b class="combo">COMBO x${n}</b>` : '';
const showAns = (box, good, b) => { $$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.v === good) x.classList.add('good'); }); if (b && b.dataset.v !== good) b.classList.add('wrong', 'shake'); };
const optsHtml = l => l.map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('');
const words8 = () => { const l = pool(); return l.length > 7 ? l : UNITS.flatMap(u => u.list); };
const wrongs = (l, w, k, n) => shuffle([...new Set(l.filter(x => x.es !== w.es && x.ru !== w.ru).map(x => x[k]))]).slice(0, n);

/* ---------- Что там? ---------- */
function foto() {
  const N = 10, SEC = 9, list = shuffle(PICS).slice(0, N); let i = 0, pts = 0, row = 0, hit = 0, tm, iv; stops.push(() => { clearTimeout(tm); clearInterval(iv); });
  const round = () => {
    const w = list[i], opts = shuffle([w.es, ...wrongs(PICS, w, 'es', 3)]), order = shuffle([...Array(25).keys()]); let left = SEC, shut = false;
    show(`<div class="play">${gameTop(`Картинка ${i + 1} из ${N}`, pts)}<div class="foto"><div class="pic1">${w.svg}<div class="cov">${order.map(() => '<i></i>').join('')}</div></div>${comboHtml(row)}</div><div class="fuse"><i></i></div><div class="four" lang="es" data-ntr>${optsHtml(opts)}</div><p class="soft fotor" id="msg" aria-live="polite">Чем раньше угадаешь, тем больше очков</p></div>`); bindQuit(); keyPick(); stops.push(() => { clearTimeout(tm); clearInterval(iv); });
    const cov = $$('.cov i'), bar = $('.fuse i');
    const end = b => {
      if (shut) return; shut = true; clearInterval(iv); const ok = b?.dataset.v === w.es; cov.forEach(c => c.classList.add('off')); showAns(app, w.es, b);
      if (ok) { row++; hit++; pts += 20 + Math.round(80 * left / SEC) + (row > 1 ? row * 10 : 0); } else row = 0; beep(ok ? 'ok' : 'no'); $('#r').textContent = pts; $('#msg').innerHTML = `<b lang="es">${esc(w.es)}</b> = ${esc(w.ru)}`; say(w.es);
      tm = setTimeout(() => ++i < N ? round() : over(foto, `Угадано: ${hit} из ${N}. Счёт: ${pts}.`, Math.round(pts / 12)), ok ? 1500 : 2300);
    };
    $$('.four .opt').forEach(b => b.onclick = () => end(b));
    iv = setInterval(() => { left -= .1; bar.style.transform = `scaleX(${Math.max(0, left / SEC)})`; const n = Math.floor((SEC - left) / SEC * 27); for (let k = 0; k < n && k < 25; k++) cov[order[k]].classList.add('off'); if (left <= 0) end(null); }, 100);
  };
  round();
}

/* ---------- Гонка ---------- */
function carrera() {
  const all = words8(), goal = 14, me = 0, R1 = [{ n: S.nick || 'Tú', lk: myLook(), p: 0 }, { n: 'Paco', lk: { c: 'negro', s: 'verde', h: 'gorra' }, p: 0, t: 40 }, { n: 'Lola', lk: { c: 'rosa', s: 'azul', h: 'flor' }, p: 0, t: 52 }, { n: 'Nico', lk: { c: 'menta', s: 'negra', h: 'boina' }, p: 0, t: 66 }].map((x, i) => i ? { ...x, t: x.t + rnd(7) } : x);
  let row = 0, bad = 0, done = false, wait1 = false, tm, iv, t0 = 0, cur;
  show(`<div class="play">${gameTop('Приготовься', `0 / ${goal}`)}<div class="race" lang="es">${R1.map((x, i) => `<div class="lane ${i ? '' : 'me1'}"><span class="rn" data-ntr>${esc(x.n)}</span><div class="rr1">${ART.rider(x.lk)}</div></div>`).join('')}</div><section class="card" id="rq"><p class="big c321" lang="es">3</p></section></div>`); bindQuit(); keyPick(); stops.push(() => { done = true; clearTimeout(tm); clearInterval(iv); });
  const el = $$('.rr1'), put = i => { const w = $('.race').clientWidth - el[i].clientWidth - 8; el[i].style.transform = `translateX(${Math.min(1, R1[i].p) * w}px)`; };
  const place = () => 1 + R1.slice(1).filter(x => x.p > R1[me].p).length;
  const finish = () => { if (done) return; done = true; clearInterval(iv); const pl = place(); beep('win'); if (pl === 1) confetti(); tm = setTimeout(() => over(carrera, `${['Первое место! Кубок твой.', 'Второе место. Чуть-чуть не хватило.', 'Третье место.', 'Четвёртое место. Попробуй ещё раз.'][pl - 1]} Ошибок: ${bad}.`, [90, 65, 45, 20][pl - 1]), 1300); };
  const next = () => {
    if (done) return; const rev = Math.random() < .5, w = all[rnd(all.length)], k = rev ? 'es' : 'ru'; cur = w[k]; wait1 = false;
    $('#rq').innerHTML = `<div class="head"><p class="big" ${rev ? '' : 'lang="es"'}>${esc(rev ? w.ru : w.es)}</p>${row > 2 ? '<b class="combo">TURBO</b>' : comboHtml(row)}</div><div class="three" ${rev ? 'lang="es"' : ''}>${optsHtml(shuffle([cur, ...wrongs(all, w, k, 2)]))}</div>`;
    $$('#rq .opt').forEach(b => b.onclick = () => {
      if (done || wait1) return; wait1 = true; const ok = b.dataset.v === cur; showAns($('#rq'), cur, b); beep(ok ? 'ok' : 'no');
      if (ok) { row++; R1[me].p += (row > 3 ? 1.4 : 1) / goal; } else { row = 0; bad++; } put(me); el[me].classList.toggle('turbo', row > 3); $('#r').textContent = `${Math.min(goal, Math.round(R1[me].p * goal))} / ${goal}`;
      if (R1[me].p >= .999) return finish(); tm = setTimeout(next, ok ? 260 : 1500);
    });
  };
  const go = n => { if (done) return; if (n) { $('.c321').textContent = n; beep('tap'); tm = setTimeout(() => go(n - 1), 700); return; }
    t0 = Date.now(); beep('coin'); next(); iv = setInterval(() => { const s = (Date.now() - t0) / 1000; R1.forEach((x, i) => { if (i) { x.p = Math.min(1.01, s / x.t + Math.sin(s / 2 + i * 2) * .012); put(i); } }); $('#l').textContent = `Место: ${place()}`; if (R1.slice(1).every(x => x.p >= 1)) finish(); }, 400); };
  go(3);
}

/* ---------- Бомба ---------- */
function bomba() {
  const all = words8(), names = Object.keys(VERBS), nouns = all.map(w => w.es.match(/^(el|la) (.+)/)).filter(Boolean); let left = 20, pts = 0, row = 0, over1 = false, tm, busy = false;
  show(`<div class="play">${gameTop('Правильных: 0', '20 с')}<div class="bombw"><svg class="bomb" viewBox="0 0 200 170" aria-hidden="true"><path d="M118 42q18-30 52-22" fill="none" stroke="#c88a4e" stroke-width="7" stroke-linecap="round"/><g class="spark1"><path d="M170 2l5 12 13-2-8 10 8 11-13-3-5 12-5-12-13 3 8-11-8-10 13 2z" fill="#ffcf24"/><circle cx="170" cy="21" r="6" fill="#ff4a2e"/></g><rect x="84" y="34" width="34" height="20" rx="5" fill="#3a3f78" transform="rotate(14 101 44)"/><circle cx="92" cy="104" r="60" fill="#171a4a"/><ellipse cx="68" cy="80" rx="14" ry="20" fill="#4a50a0" transform="rotate(28 68 80)"/><circle cx="78" cy="106" r="7" fill="#fff"/><circle cx="110" cy="106" r="7" fill="#fff"/><circle cx="80" cy="107" r="3.500" fill="#171a4a"/><circle cx="108" cy="107" r="3.500" fill="#171a4a"/><path class="mouth" d="M82 128q12 9 24 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg><p class="dt" id="dt" aria-live="polite"></p></div><div class="fuse"><i></i></div><section class="card" id="bq"></section></div>`); bindQuit(); keyPick();
  const make = () => {
    const t = rnd(nouns.length > 5 ? 4 : 3), w = all[rnd(all.length)];
    if (t === 0) return { q: w.es, es: 1, a: w.ru, o: wrongs(all, w, 'ru', 3), h: 'Что это значит?' };
    if (t === 1) return { q: w.ru, a: w.es, o: wrongs(all, w, 'es', 3), h: 'Как это по-испански?', oe: 1 };
    if (t === 2) { const v = names[rnd(names.length)], f = VERBS[v].split(' '), p = rnd(6); return { q: `${PEOPLE[p]} + ${v}`, es: 1, a: f[p], o: shuffle([...new Set(f)].filter(x => x !== f[p])).slice(0, 3), h: 'Выбери форму глагола', oe: 1 }; }
    const m = nouns[rnd(nouns.length)]; return { q: `… ${m[2]}`, es: 1, a: m[1], o: [m[1] === 'el' ? 'la' : 'el'], h: 'El или la?', oe: 1 };
  };
  const next = () => {
    if (over1) return; const t = make(); busy = false; $('#bq').innerHTML = `<p class="soft">${t.h}</p><div class="head"><p class="big" ${t.es ? 'lang="es"' : ''}>${esc(t.q)}</p>${comboHtml(row)}</div><div class="four" ${t.oe ? 'lang="es"' : ''}>${optsHtml(shuffle([t.a, ...t.o]))}</div>`;
    $$('#bq .opt').forEach(b => b.onclick = () => { if (over1 || busy) return; busy = true; const ok = b.dataset.v === t.a, d = ok ? Math.max(1.5, 3 - pts * .06) : -4; showAns($('#bq'), t.a, b); beep(ok ? 'ok' : 'no'); if (ok) { pts++; row++; } else row = 0; left = Math.min(25, left + d); $('#dt').textContent = `${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(d % 1 ? 1 : 0)} с`; $('#dt').className = 'dt ' + (ok ? 'up' : 'dn'); $('#l').textContent = `Правильных: ${pts}`; tm = setTimeout(next, ok ? 250 : 900); });
  };
  const B1 = $('.bomb'), bar = $('.fuse i'), iv = setInterval(() => { if (over1) return; left -= .1; $('#r').textContent = Math.max(0, Math.ceil(left)) + ' с'; bar.style.transform = `scaleX(${Math.max(0, Math.min(1, left / 20))})`; B1.classList.toggle('hot', left < 6); if (left <= 0) { over1 = true; B1.classList.add('bum'); beep('no'); tm = setTimeout(() => over(bomba, `Бомба взорвалась. Правильных ответов: ${pts}.`, Math.min(120, pts * 4)), 1100); } }, 100);
  stops.push(() => { over1 = true; clearInterval(iv); clearTimeout(tm); }); next();
}

/* ---------- Учитель спрашивает ---------- */
// реплика учителя = перевод = верный ответ = два неподходящих
const PROFE = `¿Por qué llegas tarde?=Почему ты опаздываешь?=He perdido el autobús.=Son las tres y media.=Me gusta el café.
¿Has hecho los deberes?=Ты сделал домашку?=Sí, aquí están.=Sí, tengo frío.=No, soy de Tashkent.
¿Dónde está tu libro?=Где твоя книга?=Lo he olvidado en casa.=Es de color azul.=Voy en metro.
¿Entiendes la pregunta?=Ты понимаешь вопрос?=No, ¿puede repetir, por favor?=Sí, son las dos.=No, no tengo hermanos.
¿Quién falta hoy?=Кого сегодня нет?=Falta Aziza, está enferma.=Falta una silla azul.=Hoy es jueves.
¿Alguna pregunta?=Есть вопросы?=Sí, ¿qué significa esta palabra?=Sí, me llamo Timur.=Sí, muy bien, gracias.
¿Qué te pasa?=Что с тобой?=Me duele la cabeza.=Me gusta la música.=Tengo veinte años.
¿Por qué no has venido esta semana?=Почему тебя не было на этой неделе?=He estado enfermo.=Voy a la playa.=Es muy interesante.
¿Quieres empezar tú?=Хочешь начать первым?=Vale, empiezo yo.=Vale, dos euros.=Vale, es rojo.
¿Con quién trabajas?=С кем ты работаешь в паре?=Trabajo con Bobur.=Trabajo en casa.=Trabajo a las ocho.
¿Has terminado el ejercicio?=Ты закончил упражнение?=Todavía no, necesito cinco minutos.=Todavía no, tengo dos gatos.=Sí, en Madrid.
¿En qué página estamos?=На какой мы странице?=En la página treinta.=En la biblioteca.=En treinta minutos.
¿Me oyes bien?=Ты меня хорошо слышишь?=No, no se oye nada.=No, no me gusta nada.=No, no es nada caro.
¿Puedes leer el texto?=Можешь прочитать текст?=Sí, claro. ¿Desde el principio?=Sí, claro. Soy estudiante.=Sí, claro. Hace calor.
¿Cómo se dice «книга» en español?=Как по-испански «книга»?=Se dice «libro».=Se dice a las diez.=Se llama María.
¿Tienes un bolígrafo?=У тебя есть ручка?=Sí, tengo dos.=Sí, tengo sueño.=Sí, tengo razón.
¿Por qué estás cansado?=Почему ты такой уставший?=Porque he dormido poco.=Porque es mi hermano.=Porque está a la derecha.
¿Cuándo es el examen?=Когда экзамен?=Es el lunes a las nueve.=Es muy difícil.=Está en el aula cinco.
¿Estás de acuerdo?=Ты согласен?=No, yo pienso otra cosa.=No, yo soy alto.=No, yo como en casa.
¿Qué haces con el móvil?=Что ты делаешь с телефоном?=Perdón, busco una palabra.=Perdón, soy de Samarcanda.=Perdón, cuesta mucho.
¿Podemos empezar la clase?=Можем начинать урок?=Un momento, por favor.=Un café, por favor.=Un billete, por favor.
¿Qué has aprendido hoy?=Что нового ты сегодня узнал?=He aprendido diez palabras nuevas.=He comprado diez manzanas.=He viajado diez veces.`.split('\n').map(l => l.split('='));
function profe() {
  const N = 8, SEC = 14, list = shuffle(PROFE).slice(0, N); let i = 0, ok1 = 0, hearts = 3, pts = 0, tm, iv; stops.push(() => { clearTimeout(tm); clearInterval(iv); });
  const round = () => {
    const [q, ru, a, ...no] = list[i]; let left = SEC, shut = false;
    show(`<div class="play">${gameTop(`Терпение: ${'❤️'.repeat(hearts)}${'🤍'.repeat(3 - hearts)}`, `${i + 1} / ${N}`)}<section class="card profe"><div class="pfw">${bull('', { g: 'redondas', k: 'pajarita', c: 'gris' })}<div class="bub"><p class="big" lang="es">${esc(q)}</p><button class="ps" data-say="${esc(q)}" aria-label="Послушать">${I.sound}</button><button class="link" id="pru">Перевод</button></div></div><div class="fuse"><i></i></div><div class="three one" lang="es">${optsHtml(shuffle([a, ...no]))}</div><p id="msg" class="soft fotor" aria-live="polite"></p></section></div>`); bindQuit(); keyPick(); stops.push(() => { clearTimeout(tm); clearInterval(iv); }); say(q);
    $('#pru').onclick = e => { e.target.outerHTML = `<span class="soft">${esc(ru)}</span>`; };
    const end = b => {
      if (shut) return; shut = true; clearInterval(iv); const ok = b?.dataset.v === a; showAns(app, a, b); beep(ok ? 'ok' : 'no'); if (ok) { ok1++; pts += 6 + Math.round(4 * left / SEC); } else hearts--; const bl = $('.profe .bull'); bl.classList.add(ok ? 'happy' : 'sad');
      $('#msg').textContent = ok ? '¡Muy bien!' : b ? 'Этот ответ не подходит к вопросу.' : 'Время вышло.'; say(a);
      tm = setTimeout(() => ++i < N && hearts ? round() : over(profe, hearts ? `Учитель доволен. Верных ответов: ${ok1} из ${N}.` : `У учителя кончилось терпение. Верных ответов: ${ok1}.`, pts), ok ? 2300 : 3200);
    };
    $$('.three .opt').forEach(b => b.onclick = () => end(b));
    iv = setInterval(() => { left -= .1; $('.fuse i').style.transform = `scaleX(${Math.max(0, left / SEC)})`; if (left <= 0) end(null); }, 100);
  };
  round();
}

/* ---------- Слово дня ---------- */
const PAL = 'gente люди|mundo мир|playa пляж|verde зелёный|negro чёрный|queso сыр|leche молоко|carne мясо|fruta фрукты|arroz рис|pollo курица|cenar ужинать|comer есть|beber пить|vivir жить|salir выходить|hacer делать|poder мочь|saber знать|tener иметь|jugar играть|abril апрель|enero январь|junio июнь|julio июль|lunes понедельник|nieve снег|calor жара|noche ночь|tarde вечер, поздно|campo поле, деревня|calle улица|plaza площадь|banco банк|hotel гостиница|avión самолёт|barco корабль|coche машина|metro метро|reloj часы|libro книга|clase урок|silla стул|padre отец|madre мать|hijos дети|primo двоюродный брат|amigo друг|novio парень, жених|perro собака|radio радио|móvil мобильный|bolso сумка|falda юбка|gafas очки|largo длинный|corto короткий|nuevo новый|viejo старый|joven молодой|feliz счастливый|guapo красивый|rubio светловолосый|serio серьёзный|lento медленный|fácil лёгкий|limón лимон|pasta макароны|huevo яйцо|pizza пицца|tarta торт|dulce сладкий|cerca близко|lejos далеко|sobre на, о|antes раньше|ahora сейчас|nunca никогда|donde где|cinco пять|siete семь|nueve девять|mejor лучше|menos меньше|otoño осень|señor господин|baile танец|museo музей|fecha дата|letra буква|papel бумага|lápiz карандаш|color цвет|brazo рука|dolor боль|ducha душ|salud здоровье|cielo небо|árbol дерево|costa побережье|norte север|jamón ветчина|chica девушка|mujer женщина|trece тринадцать|abrir открывать|poner класть|venir приходить|mucho много|tener иметь|bueno хороший|fuera снаружи|igual одинаковый|sitio место|suelo пол|techo потолок|turno очередь|zumos соки|traje костюм'.split('|').map(x => { const i = x.indexOf(' '); return { es: x.slice(0, i), ru: x.slice(i + 1) }; }).filter((x, i, a) => a.findIndex(y => y.es === x.es) === i);
const wordDay = () => Math.floor(Date.parse(iso() + 'T00:00:00Z') / 864e5), dayWord = () => PAL[wordDay() * 47 % PAL.length];
const wdOf = () => S.wd.k === iso() ? S.wd : { k: iso(), g: [], end: 0 };
// g на месте, y есть в слове, x нет; повторы букв считаем как в обычной игре
function marks(g, w) { const r = [...'xxxxx'], rest = []; [...w].forEach((c, i) => g[i] === c ? r[i] = 'g' : rest.push(c)); [...g].forEach((c, i) => { if (r[i] === 'g') return; const k = rest.indexOf(c); if (k >= 0) { r[i] = 'y'; rest.splice(k, 1); } }); return r; }
function palabra(free) {
  free = free === true; const W = free ? PAL[rnd(PAL.length)] : dayWord(), w = flat(W.es); let T = free ? { g: [], end: 0 } : wdOf(), cur = '';
  show(`<div class="play">${gameTop(free ? 'Тренировка' : 'Слово дня', `${T.g.length} / 6`)}<section class="card pal"><p class="soft">Угадай испанское слово из 5 букв. Ударения писать не надо.</p><div class="grid5" lang="es" data-ntr></div><p id="msg" class="fotor" aria-live="polite"></p><div class="kb" lang="es">${['qwertyuiop', 'asdfghjklñ', '⏎zxcvbnm⌫'].map(r => `<div>${[...r].map(c => `<button data-k="${c}" ${c === '⏎' ? 'aria-label="Проверить"' : c === '⌫' ? 'aria-label="Стереть"' : 'data-ntr'}>${c}</button>`).join('')}</div>`).join('')}</div><p class="legend soft"><i class="g"></i> <span>буква на месте</span> <i class="y"></i> <span>буква есть, но не тут</span> <i class="x1"></i> <span>буквы нет</span></p></section></div>`); bindQuit();
  const draw = pop => {
    $('.grid5').innerHTML = [...Array(6)].map((_, r) => { const g = T.g[r], m = g && marks(g, w), s = g || (r === T.g.length && !T.end ? cur : ''); return [...Array(5)].map((_, i) => `<i class="${m ? m[i] === 'x' ? 'x1' : m[i] : s[i] ? 'f' : ''} ${m && r === T.g.length - 1 && pop ? 'flip' : ''}" style="--i:${i}">${s[i] || ''}</i>`).join(''); }).join(''); $('#r').textContent = `${T.g.length} / 6`;
    const best = {}; for (const g of T.g) marks(g, w).forEach((m, i) => { if ('xyg'.indexOf(m) > 'xyg'.indexOf(best[g[i]] || '')) best[g[i]] = m; }); $$('.kb button').forEach(b => { b.className = best[b.dataset.k] === 'x' ? 'x1' : best[b.dataset.k] || ''; });
    if (T.end) finish();
  };
  const finish = () => {
    const win = T.g.at(-1) === w, sq = T.g.map(g => marks(g, w).map(m => ({ g: '🟩', y: '🟨', x: '⬜' })[m]).join('')).join('\n'), txt = `¡Vamos, UWED! ${free ? '' : 'Palabra del día '}${win ? T.g.length : 'X'}/6\n${sq}`, plaza = !free && canChat() && cloud.social && !T.sent;
    $('.kb').innerHTML = `<div class="palend"><p class="big"><span lang="es">${esc(W.es)}</span> <button class="ps" data-say="${esc(W.es)}" aria-label="Послушать">${I.sound}</button></p><p>${esc(W.ru)}</p><p class="soft">${free ? '' : win ? 'Готово! Завтра будет новое слово.' : 'Не получилось, но слово ты запомнишь. Завтра будет новое.'}</p><div class="row"><button class="btn" id="pf">${free ? 'Ещё слово' : 'Тренировка с другими словами'}</button>${plaza ? '<button class="btn alt" id="pp">Показать в La plaza</button>' : ''}<button class="btn alt" id="pc">Скопировать результат</button></div></div>`;
    $('#pf').onclick = () => palabra(true); $('#pc').onclick = e => copy(txt, e.target); if ($('#pp')) $('#pp').onclick = async e => { e.target.disabled = true; try { await cloud.chat.send('plaza', txt); T.sent = 1; save(); location.hash = 'chat-plaza'; } catch (x) { e.target.disabled = false; $('#msg').textContent = chatErr(x); } };
  };
  const press = k => {
    if (T.end) return; if (k === '⌫') cur = cur.slice(0, -1); else if (k !== '⏎') { if (cur.length < 5) cur += k; } else {
      if (cur.length < 5) { $('#msg').textContent = 'Нужно 5 букв.'; beep('no'); return; }
      T.g.push(cur); const win = cur === w; cur = ''; if (win || T.g.length === 6) T.end = win ? 1 : 2; $('#msg').textContent = ''; draw(true); if (!T.end) beep('tap');
      if (!free) { S.wd = T; save(); }
      if (T.end) { did('games'); say(W.es); beep(win ? 'win' : 'no'); if (win) { confetti(); const n = free ? 15 : 90 - T.g.length * 10; if (!free) { S.bonus += 20; newBest('palabra', n); } gain(n); $('#msg').textContent = free ? `Очки: +${n}` : `Очки: +${n}, монеты: +20`; } else save(); }
      return;
    } $('#msg').textContent = ''; draw();
  };
  const kb = e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key === 'Enter' ? '⏎' : e.key === 'Backspace' ? '⌫' : flat(e.key); if (k.length === 1 && (LET.includes(k) || '⏎⌫'.includes(k))) { if (T.end && k === '⏎') return; e.preventDefault(); press(k); } }; addEventListener('keydown', kb); stops.push(() => removeEventListener('keydown', kb));
  $$('.kb button').forEach(b => b.onclick = () => { b.blur(); press(b.dataset.k); }); draw();
}
const copy = async (t, b) => { const was = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Скопировано'; } catch { b.textContent = 'Не скопировалось'; } setTimeout(() => { b.textContent = was; }, 1600); };

MORE_GAMES.unshift(
  { f: foto, t: 'Что там?', d: 'Картинка открывается по кусочкам. Угадай её раньше, чем кончится время.', a: art1('#ffcf24', '<g transform="translate(16 16) scale(.667)"><rect width="120" height="120" rx="10" fill="#38c6e8"/><rect x="26" y="54" width="68" height="50" fill="#fff"/><path d="M60 14l48 42H12z" fill="#ff4a2e"/><rect x="51" y="74" width="20" height="30" fill="#2743e3"/></g><g fill="#171a4a"><path d="M16 16h27v27H16zM69 16h27v27H69zM42 69h27v27H42zM69 42h27v27H69z"/></g><g fill="#fff" font-family="Arial" font-weight="800" font-size="20" text-anchor="middle"><text x="29" y="37">?</text><text x="82" y="63">?</text></g>') },
  { f: carrera, t: 'Гонка на мопедах', d: 'Отвечай быстро и обгони Paco, Lola и Nico. Серия ответов включает турбо.', a: art1('#3a3f78', '<path d="M0 34h112M0 78h112" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><g fill="#171a4a"><circle cx="34" cy="68" r="9"/><circle cx="72" cy="68" r="9"/><circle cx="50" cy="28" r="7"/><circle cx="80" cy="28" r="7"/><circle cx="26" cy="104" r="7"/><circle cx="56" cy="104" r="7"/></g><path d="M26 64l6-16h12l4 10h14l4-18h8l4 24z" fill="#ff4a2e"/><path d="M44 26l5-12h9l3 8h9l3-13h6l3 17z" fill="#ffcf24"/><path d="M20 102l5-12h9l3 8h9l3-13h6l3 17z" fill="#38c6e8"/><path d="M96 0h8v112h-8z" fill="#fff"/><path d="M96 0h4v8h-4zM100 8h4v8h-4zM96 16h4v8h-4zM100 24h4v8h-4zM96 32h4v8h-4zM100 40h4v8h-4zM96 48h4v8h-4zM100 56h4v8h-4zM96 64h4v8h-4zM100 72h4v8h-4zM96 80h4v8h-4zM100 88h4v8h-4zM96 96h4v8h-4zM100 104h4v8h-4z" fill="#171a4a"/>') },
  { f: bomba, t: 'Бомба', d: 'Верный ответ даёт секунды, ошибка отнимает. Сколько продержишься?', a: art1('#ff8a3c', '<path d="M66 34q10-18 28-12" fill="none" stroke="#8a4424" stroke-width="5" stroke-linecap="round"/><path d="M94 8l4 8 9-1-6 7 5 8-9-3-4 8-3-9-9 1 7-6-4-8 8 3z" fill="#ffcf24"/><circle cx="50" cy="64" r="34" fill="#171a4a"/><ellipse cx="36" cy="50" rx="8" ry="12" fill="#4a50a0" transform="rotate(28 36 50)"/><circle cx="43" cy="66" r="4.500" fill="#fff"/><circle cx="61" cy="66" r="4.500" fill="#fff"/><path d="M44 80q8 6 16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>') },
  { f: profe, t: 'Учитель спрашивает', d: 'Ответь учителю, пока у него есть терпение.', a: art1('#2fae6a', '<rect x="12" y="14" width="88" height="54" rx="8" fill="#14533a" stroke="#c88a4e" stroke-width="5"/><g fill="#fff" font-family="Arial" font-weight="800" font-size="24" text-anchor="middle"><text x="56" y="49">¿Qué?</text></g><circle cx="30" cy="90" r="12" fill="#ffcf24"/><circle cx="56" cy="94" r="12" fill="#ff5fa0"/><circle cx="82" cy="90" r="12" fill="#38c6e8"/>') },
  { f: palabra, t: 'Слово дня', d: 'Пять букв, шесть попыток. Каждый день одно слово для всех.', a: art1('#171a4a', '<g><rect x="12" y="22" width="26" height="26" rx="6" fill="#2fae6a"/><rect x="43" y="22" width="26" height="26" rx="6" fill="#ffcf24"/><rect x="74" y="22" width="26" height="26" rx="6" fill="#4a50a0"/><rect x="12" y="58" width="26" height="26" rx="6" fill="#2fae6a"/><rect x="43" y="58" width="26" height="26" rx="6" fill="#2fae6a"/><rect x="74" y="58" width="26" height="26" rx="6" fill="#2fae6a"/></g><g fill="#fff" font-family="Arial" font-weight="800" font-size="18" text-anchor="middle"><text x="25" y="41">S</text><text x="56" y="41" fill="#171a4a">O</text><text x="87" y="41">L</text><text x="25" y="77">O</text><text x="56" y="77">L</text><text x="87" y="77">É</text></g>') }
);
