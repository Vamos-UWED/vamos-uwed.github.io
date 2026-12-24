// Уроки A1 вне учебника. Формат тот же, что в data.js. Новые уроки добавляй только в конец: прогресс хранится по номеру.
const EXTRA = [
{ title: 'En casa', ru: 'Комнаты, мебель, дела по дому', color: '#3f7a5a',
  grammar: [
    { t: 'Комнаты и вещи', x: 'Про комнату говорим <b>tiene</b> или <b>hay</b>: La cocina <b>tiene</b> dos ventanas. В испанском «в комнате» = <b>en</b>.',
      tab: [['Комната', 'Что там'], ['el salón', 'el sofá, la televisión'], ['la cocina', 'la nevera, el horno'], ['el dormitorio', 'la cama, el armario'], ['el baño', 'la ducha, el espejo']],
      ex: ['En el salón hay un sofá grande.', 'La cocina tiene una nevera nueva.', 'Mi dormitorio es pequeño.'] },
    { t: 'Дела по дому', x: 'Обычно это <b>hacer</b>, <b>poner</b> или <b>limpiar</b>. Мне надо: <b>tengo que</b> + инфинитив.',
      tab: [['Испанский', 'Русский'], ['hacer la cama', 'заправлять кровать'], ['poner la mesa', 'накрывать на стол'], ['lavar los platos', 'мыть посуду'], ['sacar la basura', 'выносить мусор']],
      ex: ['Todos los días hago la cama.', 'Mi hermano pone la mesa.', 'Tengo que lavar los platos.'] }
  ],
  words: `el salón=гостиная
la cocina=кухня
el dormitorio=спальня
el baño=ванная
el pasillo=коридор
la nevera=холодильник
el horno=духовка
el sofá=диван
la ducha=душ
el espejo=зеркало
la alfombra=ковёр
la basura=мусор
limpiar=убирать, чистить
el piso=квартира
el alquiler=аренда`,
  ex: [
    ['c', 'La cama está en el ___.', 'dormitorio|horno|pasillo', 'Кровать стоит в спальне: dormitorio.'],
    ['c', 'La leche está en la ___.', 'nevera|ducha|alfombra', 'Молоко в холодильнике: nevera.'],
    ['c', 'Yo ___ la mesa antes de comer.', 'pongo|pono|pone', 'poner: yo pongo.'],
    ['c', 'Tengo que ___ la basura.', 'sacar|poner|hacer', 'sacar la basura = вынести мусор.'],
    ['c', 'El piso ___ tres habitaciones.', 'tiene|es|está', 'Квартира «имеет» комнаты: tiene.'],
    ['b', 'В ванной есть большое зеркало', 'En el baño hay un espejo grande', 'está una', 'Впервые о предмете: hay un.'],
    ['b', 'Моя сестра моет посуду', 'Mi hermana lava los platos', 'lavo las', 'ella → lava.'],
    ['t', 'Yo ___ la cama por la mañana. (hacer)', 'hago', 'hacer: yo hago.'],
    ['t', 'Nosotros ___ la casa los sábados. (limpiar)', 'limpiamos', '-ar, nosotros → -amos.'],
    ['e', 'En el salón *está* un sofá.', 'En el salón hay un sofá.', 'С un: hay.'],
    ['e', 'Vivo en *una* piso pequeño.', 'Vivo en un piso pequeño.', 'piso мужского рода.']
  ],
  talk: [
    { q: '¿Cómo es tu casa?', easy: '¿Es grande o pequeña? ¿Cuántas habitaciones tiene?', start: 'Mi casa es… Tiene…' },
    { q: '¿Qué haces tú en casa para ayudar?', easy: '¿Lavas los platos? ¿Haces la cama?', start: 'En casa yo…' }
  ] },

{ title: 'El cuerpo y el médico', ru: 'Тело, здоровье, у врача', color: '#d9341f',
  grammar: [
    { t: 'Что болит: me duele', x: 'Работает как gustar. Одно болит: <b>me duele</b>. Много: <b>me duelen</b>. Части тела с <b>el, la</b>, а не с mi.',
      tab: [['Одно', 'Много'], ['Me duele la cabeza.', 'Me duelen los ojos.'], ['Te duele el estómago.', 'Te duelen los pies.'], ['Le duele la espalda.', 'Le duelen las piernas.']],
      ex: ['Me duele la garganta.', 'A Pablo le duelen los pies.', '¿Qué te duele?'] },
    { t: 'Tener и estar о здоровье', x: '<b>Tengo</b> + симптом: tengo fiebre, tengo tos. <b>Estoy</b> + состояние: estoy enfermo, estoy mejor.',
      ex: ['Tengo fiebre y tos.', 'Estoy resfriado.', 'Hoy estoy mejor, gracias.'] },
    { t: 'Совет: deberías, tienes que', x: 'Мягко: <b>deberías</b> + инфинитив («тебе бы стоило»). Строже: <b>tienes que</b>.',
      ex: ['Deberías descansar.', 'Tienes que beber mucha agua.', 'Deberías ir al médico.'] }
  ],
  words: `el cuerpo=тело
la mano=рука (кисть)
el brazo=рука (вся)
la pierna=нога (вся)
el pie=ступня
la espalda=спина
el estómago=желудок, живот
la garganta=горло
la boca=рот
la nariz=нос
la oreja=ухо
el diente=зуб
la fiebre=температура, жар
la tos=кашель
el medicamento=лекарство
descansar=отдыхать`,
  ex: [
    ['c', 'Me ___ la espalda.', 'duele|duelen|duelo', 'Спина одна: duele.'],
    ['c', 'Me ___ los dientes.', 'duelen|duele|dolemos', 'Зубов много: duelen.'],
    ['c', '___ fiebre, no voy a clase.', 'Tengo|Estoy|Soy', 'Температуру «имеют»: tengo fiebre.'],
    ['c', '___ enfermo, me quedo en casa.', 'Estoy|Tengo|Hago', 'Состояние: estar.'],
    ['c', '___ mano derecha es más fuerte.', 'La|El|Los', 'Исключение: la mano, женский род.'],
    ['b', 'Тебе стоит отдохнуть', 'Deberías descansar', 'tienes descansas', 'deberías + инфинитив.'],
    ['b', 'У моего брата болит голова', 'A mi hermano le duele la cabeza', 'su duelen', 'A mi hermano le duele.'],
    ['t', 'A María ___ duele el estómago.', 'le', 'a ella → le.'],
    ['t', 'Tienes que ___ mucha agua. (beber)', 'beber', 'После tener que инфинитив.'],
    ['e', 'Me duele *mi* cabeza.', 'Me duele la cabeza.', 'Части тела с артиклем: la cabeza.'],
    ['e', '*Estoy* tos y fiebre.', 'Tengo tos y fiebre.', 'Симптомы: tener.']
  ],
  talk: [
    { q: 'Estás en el médico. ¿Qué te pasa?', easy: '¿Te duele la cabeza? ¿Tienes fiebre?', start: 'Me duele… y tengo…' },
    { q: '¿Qué haces para estar sano?', easy: '¿Haces deporte? ¿Duermes bien? ¿Comes fruta?', start: 'Para estar sano…' }
  ] },

{ title: 'De viaje', ru: 'Аэропорт, гостиница, билеты', color: '#0f5d78',
  grammar: [
    { t: 'Вежливо: quería, me gustaría', x: 'В гостинице и кассе мягче сказать <b>quería</b> или <b>me gustaría</b>, чем quiero.',
      ex: ['Quería una habitación doble.', 'Me gustaría reservar para dos noches.', 'Quería un billete de ida y vuelta.'] },
    { t: 'Salir, llegar, tardar', x: '<b>salir de</b> откуда, <b>llegar a</b> куда, <b>tardar</b> сколько длится. Yo <b>salgo</b>.',
      tab: [['Вопрос', 'Ответ'], ['¿A qué hora sale el tren?', 'Sale a las nueve.'], ['¿A qué hora llega?', 'Llega a las once.'], ['¿Cuánto tarda?', 'Tarda dos horas.']],
      ex: ['El avión sale de Tashkent a las seis.', 'Llegamos a Madrid por la noche.', 'El viaje tarda siete horas.'] }
  ],
  words: `la maleta=чемодан
el pasaporte=паспорт
el vuelo=рейс, полёт
la salida=выход, отправление
la llegada=прибытие
el andén=платформа
el asiento=место (сиденье)
la reserva=бронь
la habitación doble=двухместный номер
la llave=ключ
la recepción=ресепшен
el equipaje=багаж
el retraso=опоздание, задержка
ida y vuelta=туда и обратно
reservar=бронировать
el mapa=карта`,
  ex: [
    ['c', 'El tren ___ a las ocho de la mañana.', 'sale|salgo|salir', 'él → sale.'],
    ['c', 'Quería un billete de ida y ___.', 'vuelta|vuelo|salida', 'ida y vuelta = туда и обратно.'],
    ['c', 'El avión llega ___ Madrid a las diez.', 'a|en|de', 'llegar a + место.'],
    ['c', '¿Cuánto ___ el viaje? — Dos horas.', 'tarda|llega|sale', 'tardar = длиться.'],
    ['c', 'Quería una habitación ___ para dos personas.', 'doble|individual|mapa', 'Для двоих: doble.'],
    ['b', 'Я хотел бы забронировать номер', 'Me gustaría reservar una habitación', 'quiero un', 'me gustaría + инфинитив.'],
    ['b', 'Где мой чемодан?', '¿Dónde está mi maleta?', 'hay es', 'Где предмет: está.'],
    ['t', 'Yo ___ de casa a las siete. (salir)', 'salgo', 'salir: yo salgo.'],
    ['t', 'El vuelo tiene un ___ de una hora. (задержка)', 'retraso', 'retraso = задержка.'],
    ['e', 'Llegamos *en* Barcelona mañana.', 'Llegamos a Barcelona mañana.', 'llegar a.'],
    ['e', 'Tengo *un* reserva a nombre de Ana.', 'Tengo una reserva a nombre de Ana.', 'reserva женского рода.']
  ],
  talk: [
    { q: 'Estás en la recepción de un hotel. ¿Qué dices?', easy: '¿Tienes reserva? ¿Cuántas noches?', start: 'Buenas tardes, quería…' },
    { q: '¿A dónde quieres viajar y cómo?', easy: '¿En avión o en tren? ¿Con quién?', start: 'Me gustaría viajar a…' }
  ] },

{ title: 'Más o menos', ru: 'Сравниваем: больше, меньше, как', color: '#7c3d16',
  grammar: [
    { t: 'Más… que, menos… que', x: 'Больше: <b>más</b> + слово + <b>que</b>. Меньше: <b>menos… que</b>. Одинаково: <b>tan… como</b>.',
      tab: [['Испанский', 'Русский'], ['más alto que yo', 'выше меня'], ['menos caro que este', 'дешевле этого'], ['tan grande como Madrid', 'такой же большой, как Мадрид']],
      ex: ['Mi hermano es más alto que yo.', 'El metro es menos caro que el taxi.', 'Soy tan alto como mi padre.'] },
    { t: 'Особые формы', x: 'Не говорят más bueno, más malo. Запомни четыре слова.',
      tab: [['Слово', 'Сравнение'], ['bueno', 'mejor'], ['malo', 'peor'], ['grande (возраст)', 'mayor'], ['pequeño (возраст)', 'menor']],
      ex: ['Este café es mejor que ese.', 'Mi hermana mayor vive en Sevilla.', 'Hoy el tiempo es peor.'] },
    { t: 'Самый: el más… de', x: '<b>el / la más</b> + слово + <b>de</b>. «Самый лучший» = <b>el mejor</b>.',
      ex: ['Es la ciudad más grande del país.', 'Es el mejor restaurante de mi barrio.'] }
  ],
  words: `más=больше, более
menos=меньше, менее
mejor=лучше
peor=хуже
mayor=старше
menor=младше
igual=одинаковый
diferente=другой, разный
ligero=лёгкий (по весу)
pesado=тяжёлый
rápido=быстрый
lento=медленный
moderno=современный
antiguo=старинный
cómodo=удобный`,
  ex: [
    ['c', 'Mi casa es más grande ___ tu casa.', 'que|como|de', 'más… que.'],
    ['c', 'Ana es tan simpática ___ Lucía.', 'como|que|de', 'tan… como.'],
    ['c', 'Este libro es ___ que ese. (лучше)', 'mejor|más bueno|bien', 'bueno → mejor.'],
    ['c', 'Es la calle más larga ___ la ciudad.', 'de|que|en', 'Самый… в: de.'],
    ['c', 'Tengo 20 años y mi hermano 25. Es mi hermano ___.', 'mayor|menor|peor', 'Старше: mayor.'],
    ['b', 'Поезд быстрее автобуса', 'El tren es más rápido que el autobús', 'como menos', 'más… que.'],
    ['b', 'Это лучший музей страны', 'Es el mejor museo del país', 'más que', 'el mejor… de + el = del.'],
    ['t', 'El avión es ___ caro que el tren. (больше)', 'más', 'más caro = дороже.'],
    ['t', 'Hoy hace ___ tiempo que ayer. (хуже)', 'peor', 'malo → peor.'],
    ['e', 'Este bar es *más* bueno que ese.', 'Este bar es mejor que ese.', 'bueno → mejor.'],
    ['e', 'Soy más alto *de* mi padre.', 'Soy más alto que mi padre.', 'Сравнение: que.']
  ],
  talk: [
    { q: 'Compara dos ciudades que conoces.', easy: '¿Cuál es más grande, más bonita, más tranquila?', start: '… es más … que …' },
    { q: '¿Qué es mejor: vivir en una ciudad o en un pueblo?', easy: '¿Dónde hay más trabajo? ¿Dónde es más tranquilo?', start: 'Para mí es mejor… porque…' }
  ] },

{ title: '¿Qué estás haciendo?', ru: 'Прямо сейчас: estar + gerundio', color: '#8a6a1f',
  grammar: [
    { t: 'Estoy hablando', x: 'Действие идёт <b>прямо сейчас</b>: форма <b>estar</b> + герундий. -ar → <b>-ando</b>, -er и -ir → <b>-iendo</b>.',
      tab: [['Глагол', 'Герундий'], ['hablar', 'hablando'], ['comer', 'comiendo'], ['escribir', 'escribiendo'], ['leer', 'leyendo'], ['dormir', 'durmiendo'], ['decir', 'diciendo']],
      ex: ['Estoy estudiando español.', 'Los niños están durmiendo.', '¿Qué estás haciendo?'] },
    { t: 'Или обычное настоящее?', x: 'Обычно или всегда: простое настоящее. Сейчас, в эту минуту: estar + герундий. С планами на будущее герундий не используют.',
      tab: [['Обычно', 'Сейчас'], ['Leo todos los días.', 'Ahora estoy leyendo.'], ['Llueve mucho en abril.', 'Está lloviendo.']],
      ex: ['Ahora estamos comiendo.', 'Está lloviendo mucho.', 'Normalmente como a las dos.'] }
  ],
  words: `ahora mismo=прямо сейчас
en este momento=в этот момент
todavía=ещё, всё ещё
hablando=разговаривая
comiendo=едя
leyendo=читая
durmiendo=спя
llover=идти (о дожде)
sonar=звонить, звучать
el ruido=шум
el vecino=сосед
el mensaje=сообщение
reírse=смеяться
llorar=плакать
esperar=ждать`,
  ex: [
    ['c', 'Ahora ___ comiendo.', 'estoy|soy|tengo', 'Сейчас: estar + герундий.'],
    ['c', 'Los niños están ___.', 'durmiendo|dormiendo|dormir', 'dormir → durmiendo.'],
    ['c', '¿Qué estás ___?', 'leyendo|leiendo|leer', 'leer → leyendo.'],
    ['c', 'Todos los días ___ a las siete.', 'me levanto|estoy levantando|levantando', 'Обычно: простое настоящее.'],
    ['c', 'Mira, está ___.', 'lloviendo|llover|llueve', 'está + герундий.'],
    ['b', 'Моя мама сейчас готовит', 'Mi madre está cocinando ahora|Ahora mi madre está cocinando', 'es cocina', 'está + cocinando.'],
    ['b', 'Мы ждём автобус', 'Estamos esperando el autobús', 'somos esperar', 'nosotros → estamos.'],
    ['t', 'Estoy ___ un correo. (escribir)', 'escribiendo', '-ir → -iendo.'],
    ['t', 'Mis amigos están ___ música. (escuchar)', 'escuchando', '-ar → -ando.'],
    ['e', '*Soy* estudiando en la biblioteca.', 'Estoy estudiando en la biblioteca.', 'Только estar.'],
    ['e', 'Mañana *estoy* viajando a Bujará.', 'Mañana viajo a Bujará.', 'Для планов: viajo или voy a viajar.']
  ],
  talk: [
    { q: '¿Qué estás haciendo ahora?', easy: '¿Estás estudiando, hablando, descansando?', start: 'Ahora estoy…' },
    { q: 'Mira por la ventana. ¿Qué está pasando?', easy: '¿Está lloviendo? ¿Hay personas caminando?', start: 'Veo que…' }
  ] },

{ title: 'Quedamos el sábado', ru: 'Договориться о встрече', color: '#a52a72',
  grammar: [
    { t: 'Пригласить', x: '<b>¿Quieres…?</b>, <b>¿Te apetece…?</b> («хочется?»), <b>¿Por qué no…?</b> («почему бы не…»).',
      ex: ['¿Quieres ir al cine?', '¿Te apetece tomar un café?', '¿Por qué no vamos al parque?'] },
    { t: 'Quedar: встретиться', x: '<b>quedar con</b> кем, <b>quedar a</b> во сколько, <b>quedar en</b> где. Не путай с <b>quedarse</b> = остаться.',
      ex: ['¿A qué hora quedamos?', 'Quedamos a las seis en el metro.', 'Hoy me quedo en casa.'] },
    { t: 'Согласиться или отказаться', x: 'Отказ всегда с причиной: <b>Lo siento, no puedo. Es que…</b>',
      tab: [['Да', 'Нет'], ['¡Vale!', 'Lo siento, no puedo.'], ['¡Qué buena idea!', 'Es que tengo que estudiar.'], ['Perfecto, nos vemos.', '¿Y si vamos otro día?']],
      ex: ['Lo siento, es que tengo examen.', 'Vale, nos vemos el sábado.', '¿Y si quedamos el domingo?'] }
  ],
  words: `quedar=договориться, встретиться
quedarse=остаться
la cita=встреча, свидание
la entrada=билет (в кино), вход
el concierto=концерт
la obra de teatro=спектакль
la fiesta=праздник, вечеринка
el fin de semana=выходные
lo siento=мне жаль, извини
no puedo=не могу
es que=дело в том, что
nos vemos=увидимся
libre=свободный
tarde=поздно
juntos=вместе`,
  ex: [
    ['c', '¿Te ___ ir al cine?', 'apetece|apetezco|quieres', 'Как gustar: te apetece.'],
    ['c', '¿A qué hora ___?', 'quedamos|quedar|nos quedamos', 'quedar = встретиться.'],
    ['c', 'Lo siento, no ___. Tengo examen.', 'puedo|podo|puede', 'poder: yo puedo.'],
    ['c', 'He quedado ___ Marta.', 'con|a|de', 'Встретиться с кем: con.'],
    ['c', '___ que tengo que trabajar.', 'Es|Está|Hay', 'es que = дело в том, что.'],
    ['b', 'Почему бы нам не пойти на концерт?', '¿Por qué no vamos al concierto?', 'porque a', '¿Por qué no…? = почему бы не.'],
    ['b', 'Увидимся в субботу в шесть', 'Nos vemos el sábado a las seis', 'en vamos', 'el sábado, a las seis.'],
    ['t', 'Hoy me ___ en casa. (quedarse)', 'quedo', 'me quedo = я остаюсь.'],
    ['t', '¿Quieres ___ un café conmigo? (tomar)', 'tomar', 'querer + инфинитив.'],
    ['e', 'Quedamos *en* las siete.', 'Quedamos a las siete.', 'Во сколько: a las.'],
    ['e', '¿Quieres *vas* al parque?', '¿Quieres ir al parque?', 'querer + инфинитив.']
  ],
  talk: [
    { q: 'Invita a un amigo a hacer algo el sábado.', easy: '¿Al cine, a un café? ¿A qué hora?', start: '¿Quieres…? Podemos quedar…' },
    { q: 'Un amigo te invita, pero no puedes. ¿Qué dices?', easy: '¿Tienes que estudiar? ¿Puedes otro día?', start: 'Lo siento, es que…' }
  ] },

{ title: 'Instrucciones', ru: 'Просим и советуем: imperativo', color: '#55702a',
  grammar: [
    { t: 'Повелительное для «ты»', x: 'Легко: возьми форму él. habla → <b>¡Habla!</b>, come → <b>¡Come!</b>, abre → <b>¡Abre!</b>',
      tab: [['Глагол', 'Ты!'], ['mirar', 'mira'], ['leer', 'lee'], ['escribir', 'escribe'], ['cerrar', 'cierra'], ['volver', 'vuelve']],
      ex: ['Mira la foto.', 'Escribe tu nombre.', 'Cierra la puerta, por favor.'] },
    { t: 'Восемь коротких форм', x: 'Их надо просто запомнить.',
      tab: [['Глагол', 'Ты!'], ['decir', 'di'], ['hacer', 'haz'], ['ir', 've'], ['poner', 'pon'], ['salir', 'sal'], ['ser', 'sé'], ['tener', 'ten'], ['venir', 'ven']],
      ex: ['Ven aquí.', 'Haz los deberes.', 'Pon la mesa, por favor.'] },
    { t: 'С местоимениями', x: 'Короткое слово приклеивается в конец: <b>dime</b> (скажи мне), <b>siéntate</b> (садись), <b>ayúdame</b>.',
      ex: ['Dime la verdad.', 'Siéntate aquí.', 'Ayúdame, por favor.'] }
  ],
  words: `mira=смотри
escucha=слушай
espera=подожди
ven=иди сюда
haz=сделай
pon=положи, поставь
dime=скажи мне
siéntate=садись
gira=поверни
cruza=перейди
corta=нарежь
mezcla=смешай
añade=добавь
la receta=рецепт
todo recto=прямо`,
  ex: [
    ['c', '¡___ aquí! (venir)', 'Ven|Viene|Venir', 'Короткая форма: ven.'],
    ['c', '___ los deberes antes de cenar.', 'Haz|Hace|Haces', 'hacer → haz.'],
    ['c', '___ la ventana, hace frío.', 'Cierra|Cerra|Cerrar', 'e → ie: cierra.'],
    ['c', 'Perdona, ___ más despacio.', 'habla|hablas|hablar', 'Форма él: habla.'],
    ['c', '___, ¿dónde está el banco?', 'Dime|Di me|Dices', 'di + me = dime.'],
    ['b', 'Нарежь помидоры и добавь соль', 'Corta los tomates y añade sal', 'cortar añades', 'Повелительное: corta, añade.'],
    ['b', 'Поверни направо и иди прямо', 'Gira a la derecha y ve todo recto', 'va giras', 'ir → ve.'],
    ['t', '___ la mesa, por favor. (poner)', 'pon', 'poner → pon.'],
    ['t', '___ este libro, es muy bueno. (leer)', 'lee', 'Форма él: lee.'],
    ['e', '*Escribes* tu nombre aquí, por favor.', 'Escribe tu nombre aquí, por favor.', 'Просьба: escribe без s.'],
    ['e', '*Pone* el libro en la mesa, Ana.', 'Pon el libro en la mesa, Ana.', 'poner → pon.']
  ],
  talk: [
    { q: 'Explica cómo se prepara un plato fácil.', easy: 'Corta…, añade…, mezcla…', start: 'Primero corta…' },
    { q: 'Un turista pregunta por el metro. ¿Qué le dices?', easy: '¿Gira a la derecha? ¿Todo recto?', start: 'Ve todo recto y…' }
  ] },

{ title: 'Ayer', ru: 'Прошедшее: pretérito indefinido', color: '#b0461c',
  grammar: [
    { t: 'Правильные глаголы', x: 'Время кончилось: вчера, на прошлой неделе, в 2020. Берём <b>indefinido</b>. Следи за ударением: habl<b>é</b>, habl<b>ó</b>.',
      tab: [['', 'hablar', 'comer, vivir'], ['yo', 'hablé', 'comí'], ['tú', 'hablaste', 'comiste'], ['él', 'habló', 'comió'], ['nosotros', 'hablamos', 'comimos'], ['vosotros', 'hablasteis', 'comisteis'], ['ellos', 'hablaron', 'comieron']],
      ex: ['Ayer estudié tres horas.', 'El sábado comimos en un restaurante.', 'Mi abuelo vivió en Samarcanda.'] },
    { t: 'Пять главных неправильных', x: 'У <b>ser</b> и <b>ir</b> формы одинаковые, смысл понятен по фразе.',
      tab: [['', 'ser / ir', 'estar', 'tener', 'hacer'], ['yo', 'fui', 'estuve', 'tuve', 'hice'], ['tú', 'fuiste', 'estuviste', 'tuviste', 'hiciste'], ['él', 'fue', 'estuvo', 'tuvo', 'hizo'], ['ellos', 'fueron', 'estuvieron', 'tuvieron', 'hicieron']],
      ex: ['Ayer fui al cine.', 'La película fue muy buena.', '¿Qué hiciste el domingo?'] },
    { t: 'He hecho или hice?', x: '<b>Hoy</b>, <b>esta semana</b>: he hecho. <b>Ayer</b>, <b>la semana pasada</b>, <b>en 2020</b>: hice.',
      ex: ['Hoy he comido pescado.', 'Ayer comí carne.', 'La semana pasada estuve en Bujará.'] }
  ],
  words: `ayer=вчера
anoche=вчера вечером
anteayer=позавчера
la semana pasada=на прошлой неделе
el año pasado=в прошлом году
hace dos días=два дня назад
fui=я пошёл, я был
hice=я сделал
tuve=у меня было
estuve=я был, находился
nacer=рождаться
empezar=начинать
terminar=заканчивать
el recuerdo=воспоминание
la infancia=детство`,
  ex: [
    ['c', 'Ayer ___ con mis amigos.', 'cené|ceno|he cenado', 'Вчера: indefinido.'],
    ['c', 'El sábado Ana ___ al cine.', 'fue|fui|es', 'ir: él → fue.'],
    ['c', '¿Qué ___ tú ayer?', 'hiciste|haciste|hizo', 'hacer: tú hiciste.'],
    ['c', 'Hoy ___ mucho.', 'he trabajado|trabajé|trabajaré', 'Сегодня ещё не кончилось: he trabajado.'],
    ['c', 'La semana pasada ___ un examen.', 'tuve|tengo|tení', 'tener: yo tuve.'],
    ['b', 'Вчера мы ели рыбу', 'Ayer comimos pescado', 'hemos comido', 'comer: nosotros comimos.'],
    ['b', 'Мой отец родился в 1975 году', 'Mi padre nació en 1975', 'nací el', 'nacer: él nació.'],
    ['t', 'Yo ___ al fútbol ayer. (jugar)', 'jugué', 'jugar: yo jugué, g → gu.'],
    ['t', 'Ellos ___ en Madrid en 2023. (vivir)', 'vivieron', 'ellos → -ieron.'],
    ['e', 'Ayer *estudio* cinco horas.', 'Ayer estudié cinco horas.', 'Вчера: estudié.'],
    ['e', 'El domingo *he* ido a la playa con Ana.', 'El domingo fui a la playa con Ana.', 'Прошедший день: fui.']
  ],
  talk: [
    { q: '¿Qué hiciste ayer?', easy: '¿Estudiaste? ¿Comiste en casa? ¿Fuiste a algún lugar?', start: 'Ayer…' },
    { q: 'Cuenta tu último viaje.', easy: '¿A dónde fuiste? ¿Con quién? ¿Qué comiste?', start: 'El año pasado fui a…' }
  ] }
];
EXTRA.forEach((w, i) => UNITS.push({ id: 26 + i, extra: i + 1, page: 0, ...w }));
