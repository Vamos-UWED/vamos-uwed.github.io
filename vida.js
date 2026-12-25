'use strict';
// Лайфхаки: готовые фразы для урока, сборщик объяснений, письма учителю, хитрости языка. Ниже приз победителю недели.

/* ---------- фразы ---------- */
// строка: испанский = русский = пометка (можно без неё)
const HACKS = [
  ['tarde', 'Опоздал на урок', 'Войти, извиниться и объяснить почему', '#ff4a2e', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M5 3L2 6M19 3l3 3"/>', `Perdón por llegar tarde.=Извините за опоздание.
¿Puedo pasar?=Можно войти?
He perdido el autobús.=Автобус ушёл без меня.
Había mucho tráfico.=Были большие пробки.
El metro ha tardado mucho.=Метро долго не приходило.
No ha sonado el despertador.=Будильник не прозвенел.
Me he quedado dormido.=Проспал.=Девушка говорит: Me he quedado dormida.
Me he quedado dormida.=Проспала.
He tenido que ir al médico.=Мне надо было к врачу.
He tenido un problema en casa.=Дома случилась проблема.
No encontraba el aula.=Не получалось найти аудиторию.
Hoy voy a llegar un poco tarde.=Сегодня я немного опоздаю.=Удобно написать учителю заранее.
Llego en cinco minutos.=Буду через пять минут.
No volverá a pasar.=Больше не повторится.
¿Qué me he perdido?=Что было без меня?`],
  ['nent', 'Не понимаю', 'Попросить повторить, сказать медленнее, объяснить', '#2743e3', '<path d="M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 17.500h.01"/><circle cx="12" cy="12" r="9"/>', `No entiendo.=Не понимаю.
No he entendido la pregunta.=Вопрос мне непонятен.
¿Puede repetir, por favor?=Повторите, пожалуйста.=Учителю на «вы»: puede. Другу на «ты»: puedes.
¿Puedes repetir, por favor?=Повтори, пожалуйста.=Так говорят другу.
Más despacio, por favor.=Помедленнее, пожалуйста.
¿Qué significa esta palabra?=Что значит это слово?
¿Cómo se dice esto en español?=Как это сказать по-испански?=Покажи на предмет или скажи слово по-русски.
¿Cómo se escribe?=Как это пишется?
¿Cómo se pronuncia?=Как это произносится?
¿Puede poner un ejemplo?=Можете привести пример?
¿Puede escribirlo en la pizarra?=Можете написать это на доске?
¿Es correcto así?=Так правильно?
¿Puede explicarlo otra vez?=Можете объяснить ещё раз?
Ahora lo entiendo.=Теперь понятно.`],
  ['profe', 'Спросить учителя', 'Про задания, оценки, экзамен и материалы', '#8a63d8', '<path d="M8 11V5.500a1.500 1.500 0 0 1 3 0V10M11 10V4.500a1.500 1.500 0 0 1 3 0V10M14 10.500V6a1.500 1.500 0 0 1 3 0v8a7 7 0 0 1-7 7c-3 0-4.500-1.500-6-4l-2-3.500a1.500 1.500 0 0 1 2.600-1.500L8 14V9"/>', `Tengo una pregunta.=У меня вопрос.
¿Puede ayudarme, por favor?=Можете мне помочь, пожалуйста?
¿En qué página estamos?=На какой мы странице?
¿Qué ejercicio hacemos?=Какое упражнение делаем?
¿Lo hacemos solos o en parejas?=Делаем это по одному или в парах?
¿Cuánto tiempo tenemos?=Сколько у нас времени?
¿Puede corregir mi texto, por favor?=Проверьте, пожалуйста, мой текст.
¿Esto entra en el examen?=Это будет на экзамене?
¿Cuándo es el examen?=Когда экзамен?
¿Qué tengo que estudiar?=Что мне надо выучить?
¿Qué nota tengo?=Какая у меня оценка?
¿Puedo repetir el examen?=Можно пересдать экзамен?
¿Puede subir las diapositivas a Moodle?=Можете выложить слайды в Moodle?
Muchas gracias por su ayuda.=Большое спасибо за помощь.=su: на «вы».`],
  ['deberes', 'Домашка', 'Узнать задание, сдать позже, честно признаться', '#2fae6a', '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13l2 2 4-4"/>', `¿Qué deberes hay para mañana?=Что задали на завтра?
¿Para cuándo es?=К какому дню это сдать?
He hecho los deberes.=Домашка готова.
No he podido hacer los deberes.=Не получилось сделать домашку.
He olvidado el cuaderno en casa.=Тетрадь осталась дома.
No sabía que había deberes.=Мне никто не сказал про домашку.=Дословно: «Не знал, что была домашка».
¿Puedo entregarlo mañana?=Можно сдать завтра?
¿Puedo enviarlo por correo?=Можно отправить по почте?
Este ejercicio es muy difícil.=Это упражнение очень трудное.
No he entendido el ejercicio tres.=Третье упражнение мне непонятно.
Todavía no he terminado.=Ещё не готово.
Ya he terminado.=Уже готово.`],
  ['salir', 'Выйти и отпроситься', 'Туалет, самочувствие, уйти раньше', '#ff8a3c', '<path d="M13 4H5v16h8M10 12h11M17 8l4 4-4 4"/>', `¿Puedo ir al baño?=Можно выйти в туалет?
¿Puedo salir un momento?=Можно выйти на минутку?
¿Puedo abrir la ventana?=Можно открыть окно?
¿Puedo sentarme aquí?=Можно здесь сесть?
Tengo que contestar una llamada.=Мне надо ответить на звонок.
No me encuentro bien.=Мне нехорошо.
Me duele la cabeza.=У меня болит голова.
Me duele el estómago.=У меня болит живот.
Tengo fiebre.=У меня температура.
Mañana no puedo venir a clase.=Завтра я не смогу прийти на урок.
Tengo que irme antes.=Мне надо уйти раньше.
Tengo cita con el médico.=У меня запись к врачу.`],
  ['examen', 'Устный экзамен', 'Выиграть время и не молчать', '#ff5fa0', '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', `A ver…=Так, посмотрим…=Самый простой способ не молчать.
Buena pregunta.=Хороший вопрос.
Déjeme pensar un momento.=Дайте подумать минутку.
¿Puede repetir la pregunta?=Можете повторить вопрос?=Пока повторяют, у тебя есть время подумать.
Perdón, empiezo otra vez.=Простите, начну ещё раз.
Creo que sí.=Думаю, да.
Creo que no.=Думаю, нет.
Depende.=Смотря как.
En mi opinión, es una buena idea.=По-моему, это хорошая идея.
Quiero decir que me gusta mucho.=Я хочу сказать, что мне это очень нравится.
No sé la palabra, pero es una cosa para beber.=Не знаю слова, но это вещь, из которой пьют.=Забылось слово? Опиши его: una cosa para + глагол.
Por ejemplo, los fines de semana.=Например, по выходным.
Me gusta porque es interesante.=Мне нравится, потому что это интересно.=Добавляй porque, и ответ станет длиннее.
Eso es todo.=Это всё.`],
  ['online', 'Онлайн-урок', 'Звук, камера, интернет, ссылка', '#38a0ff', '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4M10 8.500v5l4-2.500z"/>', `¿Se me oye bien?=Меня хорошо слышно?
No se oye nada.=Ничего не слышно.
Tu micrófono está apagado.=У тебя выключен микрофон.
Tengo problemas con internet.=У меня проблемы с интернетом.
Se ha cortado la conexión.=Связь прервалась.
Mi cámara no funciona.=У меня не работает камера.
No veo la pantalla.=Я не вижу экран.
¿Puede compartir la pantalla?=Можете показать экран?
¿Puede enviar el enlace?=Можете прислать ссылку?
Se ha ido la luz.=Отключили свет.
Vuelvo en un minuto.=Вернусь через минуту.
Lo escribo en el chat.=Напишу это в чате.`],
  ['pareja', 'В паре и в группе', 'Договориться, поспорить, попросить конспект', '#1f9e9e', '<circle cx="8" cy="8" r="3.500"/><circle cx="17" cy="9" r="2.800"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.500 6 5"/>', `¿Trabajamos juntos?=Поработаем вместе?
¿Empiezas tú o empiezo yo?=Ты начнёшь или я?
Te toca a ti.=Твоя очередь.
Me toca a mí.=Моя очередь.
¿Tú qué piensas?=А ты как думаешь?
Estoy de acuerdo.=Я за.
No estoy de acuerdo.=Я против.
¿Me dejas un bolígrafo?=Одолжишь ручку?
¿Me pasas los apuntes?=Скинешь конспект?
¿Cómo has hecho este ejercicio?=Как у тебя получилось это упражнение?
Espera un momento.=Подожди минутку.
¿Estudiamos juntos para el examen?=Подготовимся к экзамену вместе?
¡Buen trabajo!=Отличная работа!`]
].map(([id, t, d, c, i, l]) => ({ id, t, d, c, i, list: l.split('\n').map(x => { const [es, ru, n = ''] = x.split('='); return { es, ru, n }; }) }));
const HALL = HACKS.flatMap(h => h.list.map(x => ({ ...x, h: h.id })));

/* ---------- письма, объяснения, хитрости ---------- */
const CARTAS = [
  ['Опоздаю на урок', 'Buenos días, profesora:\nHoy voy a llegar un poco tarde. Hay mucho tráfico.\nLo siento mucho.\nUn saludo.', 'Доброе утро! Сегодня я немного опоздаю. Большие пробки. Мне очень жаль. С уважением.'],
  ['Не приду, болею', 'Buenos días, profesora:\nHoy no puedo ir a clase. Tengo fiebre y me duele la cabeza.\n¿Qué deberes hay para la próxima clase?\nMuchas gracias. Un saludo.', 'Доброе утро! Сегодня я не могу прийти на урок. У меня температура и болит голова. Что задали к следующему уроку? Большое спасибо. С уважением.'],
  ['Отправляю домашку', 'Buenas tardes, profesora:\nLe envío los deberes de hoy. El ejercicio cinco es muy difícil para mí.\n¿Puede ayudarme, por favor?\nMuchas gracias.', 'Добрый день! Отправляю вам сегодняшнюю домашку. Пятое упражнение для меня очень трудное. Можете мне помочь, пожалуйста? Большое спасибо.'],
  ['Вопрос про экзамен', 'Buenas tardes, profesora:\nTengo una pregunta. ¿Cuándo es el examen y qué tengo que estudiar?\nMuchas gracias por su ayuda.\nUn saludo.', 'Добрый день! У меня вопрос. Когда экзамен и что мне надо выучить? Большое спасибо за помощь. С уважением.']
];
const EXCUSA = [
  ['Начало', ['Perdón por llegar tarde.=Извините за опоздание.', 'Lo siento mucho, profesora.=Мне очень жаль, профессор (женщина).', 'Lo siento mucho, profesor.=Мне очень жаль, профессор (мужчина).', 'Buenos días, ¿puedo pasar?=Доброе утро, можно войти?']],
  ['Причина', ['Es que he perdido el autobús.=Дело в том, что автобус ушёл без меня.', 'Es que había mucho tráfico.=Дело в том, что были большие пробки.', 'Es que no ha sonado el despertador.=Дело в том, что будильник не прозвенел.', 'Es que se ha parado el ascensor.=Дело в том, что застрял лифт.', 'Es que he ayudado a mi abuela.=Дело в том, что бабушке нужна была моя помощь.', 'Es que mi gato se ha escapado.=Дело в том, что сбежал мой кот.', 'Es que un toro ha robado mi moto.=Дело в том, что бык угнал мой мопед.']],
  ['Конец', ['No volverá a pasar.=Больше не повторится.', 'Mañana voy a salir antes.=Завтра я выйду раньше.', '¿Qué me he perdido?=Что было без меня?', 'He traído café para todos.=Зато я с кофе для всех.']]
].map(([t, l]) => [t, l.map(x => x.split('='))]);
const TRUCOS = [
  ['Слова на -ción', 'Русское «-ция» это почти всегда испанское -ción. Такие слова всегда женского рода: la.', ['la información', 'la situación', 'la tradición']],
  ['Слова на -dad', 'Тоже всегда la. Часто это русское «-ость» или «-тет».', ['la universidad', 'la ciudad', 'la realidad']],
  ['Слова на -ma', 'Кончаются на -a, но многие из них мужского рода: el.', ['el problema', 'el tema', 'el idioma']],
  ['Забылось спряжение?', 'Поставь voy a, quiero, puedo или tengo que, а потом глагол в начальной форме. Ошибиться почти нельзя.', ['Voy a estudiar.', 'Quiero comer.', 'Tengo que salir.']],
  ['Es que…', 'Так испанцы начинают любое объяснение. По-русски: «дело в том, что…».', ['Es que no entiendo.', 'Es que estoy cansado.']],
  ['Чем заполнить паузу', 'Вместо «э-э-э» скажи одно из этих слов. Сразу звучишь как испанец.', ['Bueno…', 'Pues…', 'A ver…', 'O sea…']],
  ['Me gusta или me gustan', 'Одна вещь или действие: gusta. Несколько вещей: gustan.', ['Me gusta el café.', 'Me gusta leer.', 'Me gustan los gatos.']],
  ['Слова-обманки', 'La familia это семья, а не фамилия. La carta это письмо или меню, а не карта. La goma это ластик, а не гам.', ['la familia', 'el apellido', 'la carta', 'el mapa']],
  ['Не говори «я» каждый раз', 'Окончание глагола уже показывает, кто это делает.', ['Estudio español.', 'Vivimos en Tashkent.']],
  ['¿ и ¡', 'Вопрос и восклицание начинаются с перевёрнутого знака. Без него в письменной работе снимут балл.', ['¿Qué hora es?', '¡Qué bien!']]
];

/* ---------- страницы ---------- */
const hic = h => `<span class="hic" style="background:${h.c}">${ic(h.i)}</span>`;
const favBtn = es => `<button class="fav" data-fav="${esc(es)}" aria-pressed="${S.hf.includes(es)}" aria-label="В избранное"><svg viewBox="0 0 24 24" aria-hidden="true">${I.star}</svg></button>`;
const phRow = x => `<div class="ph">${sayBtn(x.es, x.ru)}${favBtn(x.es)}${x.n ? `<p class="soft">${esc(x.n)}</p>` : ''}</div>`;
const bindFav = redraw => $$('[data-fav]').forEach(b => b.onclick = () => { const k = b.dataset.fav, on = !S.hf.includes(k); S.hf = on ? [k, ...S.hf].slice(0, 100) : S.hf.filter(x => x !== k); save(); beep('tap'); b.setAttribute('aria-pressed', on); redraw?.(); });
let exc = [0, 0, 0];
function hacks(id) {
  if (id === 'cartas') return cartas(); if (id === 'trucos') return trucos(); if (id === 'mis') return hackList({ id, t: 'Мои фразы', d: 'То, что ты отметил звёздочкой', c: '#ffcf24', i: '', list: HALL.filter((x, i, a) => S.hf.includes(x.es) && a.findIndex(y => y.es === x.es) === i) });
  const H = HACKS.find(h => h.id === id); if (H) return hackList(H);
  show(`<h1>Лайфхаки</h1><p class="lead">Самые нужные фразы для урока. Нажми и послушай, потом потренируйся.</p>
  <input type="search" id="hq" placeholder="Найти фразу, например «туалет» или «examen»" aria-label="Найти фразу"><div id="hres"></div>
  <div id="hall"><section class="card exc"><div class="head"><h2>Почему опоздал?</h2><button class="btn sun" id="erand">Случайное объяснение</button></div><div class="excw">${bull('happy')}<div class="bub" id="ebub" aria-live="polite"></div></div>
  ${EXCUSA.map(([t, l], k) => `<label for="e${k}">${t}</label><select id="e${k}" lang="es" data-ntr>${l.map((x, i) => `<option value="${i}">${esc(x[0])}</option>`).join('')}</select>`).join('')}</section>
  <div class="pick g3 hk">${HACKS.map((h, i) => `<a class="card hcard" style="--i:${i}" href="#hacks-${h.id}">${hic(h)}<span><h3>${h.t}</h3><p>${h.d}</p>${S.hk[h.id] ? `<small><span>Тренировка:</span> <span data-ntr>${S.hk[h.id]}%</span></small>` : ''}</span></a>`).join('')}
  <a class="card hcard" href="#hacks-cartas"><span class="hic" style="background:#e8371c">${ic('<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>')}</span><span><h3>Написать учителю</h3><p>Готовые письма: скопируй и отправь</p></span></a>
  <a class="card hcard" href="#hacks-trucos"><span class="hic" style="background:#171a4a">${ic('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>')}</span><span><h3>Хитрости языка</h3><p>Как говорить больше, зная меньше</p></span></a>
  ${S.hf.length ? `<a class="card hcard" href="#hacks-mis"><span class="hic" style="background:#d99400"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${I.star}</svg></span><span><h3>Мои фразы</h3><p><span>Отмечено:</span> <span data-ntr>${S.hf.length}</span></p></span></a>` : ''}</div></div>`);
  const bub = () => { const p = EXCUSA.map(([, l], k) => l[exc[k]]), es = p.map(x => x[0]).join(' '); $('#ebub').innerHTML = `<p class="big" lang="es">${esc(es)}</p><p class="soft">${esc(p.map(x => x[1]).join(' '))}</p><div class="row"><button class="btn" data-say="${esc(es)}">Послушать</button><button class="btn alt" id="ecp">Скопировать</button></div>`; $('#ecp').onclick = e => copy(es, e.target); EXCUSA.forEach((_, k) => { $('#e' + k).value = exc[k]; }); };
  EXCUSA.forEach((_, k) => { $('#e' + k).onchange = e => { exc[k] = +e.target.value; bub(); }; });
  $('#erand').onclick = () => { const was = exc.join(); do exc = EXCUSA.map(([, l]) => rnd(l.length)); while (exc.join() === was); bub(); beep('tap'); say(EXCUSA.map(([, l], k) => l[exc[k]][0]).join(' ')); }; bub();
  $('#hq').oninput = e => { const q = plain(e.target.value), l = q.length < 2 ? [] : HALL.filter(x => plain(x.es + ' ' + x.ru).includes(q)); $('#hall').hidden = q.length > 1; $('#hres').innerHTML = q.length < 2 ? '' : `<section class="card" style="margin-top:14px">${l.map(phRow).join('') || '<p>Такой фразы пока нет.</p>'}</section>`; bindFav(); };
}
function hackList(H) {
  if (!H.list.length) { location.hash = 'hacks'; return; }
  show(`<a class="back" href="#hacks">← Лайфхаки</a><h1>${H.t}</h1><p class="lead">${H.d}</p><div class="row"><button class="btn sun" id="ht">Тренировка</button><button class="btn alt" id="hp">Послушать всё</button></div><section class="card phl">${H.list.map(phRow).join('')}</section>`);
  bindFav(); $('#ht').onclick = () => hackTrain(H); let on = false; stops.push(() => { on = false; });
  $('#hp').onclick = async e => { if (on) { on = false; hush(); return; } on = true; const b = e.target, R1 = $$('.ph'); b.textContent = 'Остановить'; for (let i = 0; i < H.list.length && on; i++) { R1[i].classList.add('now'); R1[i].scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); await say(H.list[i].es); R1[i].classList.remove('now'); if (on) await wait(500); } on = false; if (b.isConnected) b.textContent = 'Послушать всё'; };
}
// тренировка: ситуация и выбор фразы, потом на слух, потом собрать самому
function hackTrain(H) {
  const uniq = (l, w, k) => shuffle([...new Set(l.filter(x => x.es !== w.es && x.ru !== w.ru).map(x => x[k]))]).slice(0, 2), L = shuffle(H.list), near = w => H.list.length > 3 ? H.list : HALL, at = i => L[i % L.length];
  const pickEs = w => ({ k: 'w', ru: 1, q: w.ru, a: [w.es, ...uniq(near(w), w, 'es')].join('|'), es: w.es, why: w.n || '', ask: 'Что ты скажешь?' }), hear = w => ({ k: 'w', say: w.es, q: '', a: [w.ru, ...uniq(near(w), w, 'ru')].join('|'), es: w.es, why: `${w.es} = ${w.ru}`, ask: 'Послушай и выбери перевод' }), build = w => ({ k: 'b', q: w.ru, a: w.es.replace(/…/g, ''), x: '', why: w.n || '' });
  const long = L.filter(w => w.es.split(' ').length > 2), n = Math.min(4, L.length), tasks = [...L.slice(0, n).map(pickEs), ...(canSpeak() ? [0, 1, 2].map(i => hear(at(n + i))) : []), ...(long.length ? long : L).slice(0, 4).map(build)];
  start({ kind: 'hack', title: H.t, tasks, done: (R, p) => { const v = Math.round(p * 100); if (HACKS.includes(H)) S.hk[H.id] = Math.max(S.hk[H.id] || 0, v); save(); award(); const nx = HACKS[(HACKS.indexOf(H) + 1) % HACKS.length]; endCard(p >= .6, p >= .8 ? 'Теперь не растеряешься' : p >= .6 ? 'Хорошо' : 'Ещё раз, и запомнишь', `Верно с первого раза: ${R.right} из ${R.total}.`, [['Ещё раз', () => hackTrain(H)], ['К фразам', () => hacks(H.id)], [`Дальше: ${nx.t}`, () => { location.hash = 'hacks-' + nx.id; }]]); } });
}
function cartas() {
  show(`<a class="back" href="#hacks">← Лайфхаки</a><h1>Написать учителю</h1><p class="lead">Скопируй письмо, впиши своё имя в конце и отправь. Если учитель мужчина, замени profesora на profesor.</p><div class="set wideset">${CARTAS.map(([t, es, ru], i) => `<section class="card"><h2>${t}</h2><p class="carta" lang="es">${esc(es)}</p><details><summary>Перевод</summary><p class="soft">${esc(ru)}</p></details><div class="row"><button class="btn" data-cp="${i}">Скопировать</button><button class="btn alt" data-say="${esc(es.replace(/:/g, '.').replace(/\n/g, ' '))}">Послушать</button></div></section>`).join('')}</div>`);
  $$('[data-cp]').forEach(b => b.onclick = () => copy(CARTAS[b.dataset.cp][1], b));
}
function trucos() {
  show(`<a class="back" href="#hacks">← Лайфхаки</a><h1>Хитрости языка</h1><p class="lead">Маленькие правила, которые сразу помогают.</p><div class="rules">${TRUCOS.map(([t, x, l]) => `<section class="card"><h3 data-ntr>${t}</h3><p data-ntr>${x}</p>${l.map(e => sayBtn(e)).join('')}</section>`).join('')}</div>`);
}

/* ---------- на главной: фраза и слово дня ---------- */
const hoyPh = () => HALL[(wordDay() * 31) % HALL.length];
function hoy() {
  const h = !site().hideTabs.includes('hacks'), g = !site().hideTabs.includes('games') && !site().hideGames.includes('palabra'), w = wdOf(), x = hoyPh(); if (!h && !g) return '';
  return `<div class="hoy">${h ? `<section class="card"><div class="head"><h2>Фраза дня</h2><a class="link" href="#hacks">Все лайфхаки</a></div>${sayBtn(x.es, x.ru)}</section>` : ''}${g ? `<section class="card"><div class="head"><h2>Слово дня</h2><span class="mini5" aria-hidden="true">${[...Array(5)].map((_, i) => `<i class="${w.end === 1 ? 'g' : w.g.length ? marks(w.g.at(-1), flat(dayWord().es))[i] : ''}"></i>`).join('')}</span></div><div class="row"><p>${w.end === 1 ? 'Ты угадал слово! Завтра новое.' : w.end ? 'Завтра будет новое слово.' : w.g.length ? `Осталось попыток: ${6 - w.g.length}` : 'Одно слово для всех, шесть попыток.'}</p><button class="btn ${w.end ? 'alt' : 'sun'}" id="palgo">${w.end ? 'Посмотреть' : 'Угадать'}</button></div></section>` : ''}</div>`;
}
const bindHoy = () => { if ($('#palgo')) $('#palgo').onclick = () => { history.pushState(null, '', '#games'); view = 'games'; markTab(); palabra(); }; };

/* ---------- приз победителю недели ---------- */
const WINS = (() => {
  const leaf = (a, c) => `<path d="M50 11C42 8 42-1 47-6 55-3 57 5 50 11z" fill="${c}" transform="rotate(${a} 50 50)"/>`, side = c => [-150, -128, -106, -84, -62, -40].map((a, i) => leaf(a, c[i % 2])).join(''), both = c => side(c) + `<g transform="translate(100 0) scale(-1 1)">${side(c)}</g>`;
  const crown = (a, b, g) => `<g class="wcr"><path d="M28 8L22-22l15 11L50-30l13 19 15-11-6 30z" fill="${a}"/><path d="M28 8h44l-1.500 7h-41z" fill="${b}"/><circle cx="22" cy="-23" r="4" fill="${g}"/><circle cx="50" cy="-31" r="4.500" fill="${g}"/><circle cx="78" cy="-23" r="4" fill="${g}"/><circle cx="50" cy="-3" r="4" fill="${g}"/></g>`, ring = c => `<circle cx="50" cy="50" r="42" fill="none" stroke="${c}" stroke-width="7"/>`;
  return {
    oro: { t: 'Золотая корона', n: 'oro', f: ring('#ffcf24') + both(['#ffcf24', '#e8a512']) + crown('#ffcf24', '#d99400', '#ff4a2e') },
    fuego: { t: 'Огненная корона', n: 'fuego', f: ring('#ff4a2e') + both(['#ff7a2e', '#ff4a2e']) + crown('#ff4a2e', '#b82a13', '#ffcf24') },
    hielo: { t: 'Ледяная корона', n: 'mar', f: ring('#7fd8ff') + both(['#7fd8ff', '#4aa8f0']) + crown('#9fe4ff', '#3f8fe0', '#ffffff') }
  };
})();
const leftTime = till => { const h = Math.max(1, Math.ceil((till - Date.now()) / 36e5)); return h >= 24 ? `${Math.floor(h / 24)} дн. ${h % 24} ч.` : `${h} ч.`; };
const perkList = p => [WINS[p.split(',')[0]]?.t, p.includes('doble') && 'Монеты вдвойне', p.includes('rebaja') && 'Всё в магазине за полцены'].filter(Boolean);
function champ(p) {
  modal(`<div class="champ"><h2 lang="es">¡Número uno!</h2>${avatarHtml(S.avatar || 'a0', S.nick, myLook())}<p><b>Ты победитель недели!</b></p><ul>${perkList(p.p).map(x => `<li>${x}</li>`).join('')}</ul><p class="soft"><span>Приз действует ещё</span> <b data-ntr>${leftTime(p.till)}</b></p><a class="btn sun" href="#board">Показать в рейтинге</a></div>`, 'small'); beep('win'); confetti('fuegos');
}
async function lastWeek(box) {
  const l = await cloud.champions().catch(() => []); if (!l?.length || !box.isConnected) return;
  box.innerHTML = `<section class="card lastw"><h2>Победители прошлой недели</h2><div class="lw">${l.map((r, i) => { const lk = r.mine ? myLook() : lookOf(r.look); return `<div class="${i ? '' : 'top1'}" ${r.pid && !ghost && cloud.user ? `data-who="${esc(r.pid)}" role="button" tabindex="0"` : ''}>${avatarHtml(r.avatar, r.nick, lk)}<span><b>${i + 1}. ${nameHtml(r.nick, lk)}</b> ${tagHtml(lk)}<small data-ntr>${r.xp}</small></span></div>`; }).join('')}</div>${cloud.admin ? '<div class="row next"><a class="btn sun" href="#admin" id="lwg">Подарить приз</a></div>' : ''}</section>`;
  if ($('#lwg')) $('#lwg').onclick = () => { atab = 'gifts'; };
}
