// Содержание по учебнику Aula 1 (Nueva edición). Упражнения составлены заново по темам юнитов.
// Формат заданий:
//  c: [«c», фраза с ___, «верно|неверно|неверно», пояснение]
//  t: [«t», фраза с ___ (подсказка), ответ (варианты через |), пояснение]
//  b: [«b», русский перевод, испанская фраза (варианты через |), лишние слова, пояснение]
//  e: [«e», фраза с *ошибкой*, исправленная фраза, пояснение]
const UNITS = [
{ id: 0, title: 'En el aula', ru: 'Приветствия и фразы для урока', page: 8, color: '#8d8a5c',
  grammar: [
    { t: 'Поздороваться и попрощаться', x: 'Приветствие зависит от времени дня. «¿Qué tal?» значит «как дела?», отвечают коротко: «Bien, ¿y tú?»',
      tab: [['Привет', 'Пока'], ['¡Hola!', '¡Adiós!'], ['Buenos días (утро)', '¡Hasta luego!'], ['Buenas tardes (день)', '¡Hasta mañana!'], ['Buenas noches (вечер)', '¡Chao!']],
      ex: ['Hola, ¿qué tal?', 'Bien, ¿y tú?', 'Buenos días, me llamo Ana.'] },
    { t: 'Спасательные фразы', x: 'Если не понял, не молчи. Эти фразы можно говорить и на экзамене.',
      ex: ['¿Puedes repetir, por favor?', '¿Cómo se dice «mesa» en ruso?', '¿Qué significa «vale»?', 'No entiendo.', 'Más despacio, por favor.'] }
  ],
  words: `hola=привет
adiós=пока
buenos días=доброе утро
buenas tardes=добрый день
buenas noches=добрый вечер
gracias=спасибо
por favor=пожалуйста
perdón=извините
vale=ладно, окей
la silla=стул
la mesa=стол
el libro=книга
el cuaderno=тетрадь
el bolígrafo=ручка
la pizarra=доска
la mochila=рюкзак
el ordenador=компьютер
la papelera=мусорная корзина`,
  ex: [
    ['c', '¡Buenos ___! Son las nueve de la mañana.', 'días|noches|tardes', 'Утром говорят buenos días.'],
    ['c', 'Hola, ¿qué ___?', 'tal|cómo|es', '¿Qué tal? = как дела?'],
    ['c', '¿Cómo se ___ «книга» en español?', 'dice|habla|llama', '¿Cómo se dice…? = как сказать…?'],
    ['c', '¿Qué ___ «vale»?', 'significa|dice|es que', '¿Qué significa…? = что значит…?'],
    ['c', '¡Hasta ___! Nos vemos en clase el lunes.', 'luego|hola|días', '¡Hasta luego! = до встречи.'],
    ['b', 'Можете повторить, пожалуйста?', '¿Puede repetir, por favor?', 'es de', 'Самая полезная фраза на экзамене.'],
    ['b', 'Привет, меня зовут Ана', 'Hola, me llamo Ana', 'soy yo', 'me llamo = меня зовут.'],
    ['b', 'Я не понимаю это слово', 'No entiendo esta palabra', 'es la', 'no стоит перед глаголом.'],
    ['t', 'Me ___ Carlos. ¿Y tú? (llamarse)', 'llamo', 'yo → me llamo.'],
    ['t', 'Más despacio, por ___.', 'favor', 'por favor = пожалуйста.'],
    ['e', 'Buenas *días*, profesor.', 'Buenas tardes, profesor.', 'buenas сочетается с tardes и noches, а día мужского рода: buenos días.'],
    ['e', 'Hola, *mi* llamo Carlos.', 'Hola, me llamo Carlos.', 'llamarse → me llamo.']
  ],
  talk: [
    { q: '¿Cómo te llamas y cómo estás hoy?', easy: '¿Tu nombre? ¿Estás bien hoy, sí o no?', start: 'Me llamo… / Estoy…' },
    { q: 'No entiendes a tu profesor. ¿Qué le dices?', easy: 'El profesor habla muy rápido. ¿Qué dices? Por ejemplo: «¿Puede…?»', start: 'Perdón, ¿puede…? / Más…' }
  ] },

{ id: 1, title: 'Nosotros', ru: 'Рассказать о себе', page: 10, color: '#d9341f',
  grammar: [
    { t: 'Ser, tener, llamarse', x: 'Три главных глагола для рассказа о себе. Возраст по-испански «имеют»: <b>tengo</b> veinte años.',
      tab: [['', 'ser', 'tener', 'llamarse'], ['yo', 'soy', 'tengo', 'me llamo'], ['tú', 'eres', 'tienes', 'te llamas'], ['él / ella', 'es', 'tiene', 'se llama'], ['nosotros', 'somos', 'tenemos', 'nos llamamos'], ['vosotros', 'sois', 'tenéis', 'os llamáis'], ['ellos', 'son', 'tienen', 'se llaman']],
      ex: ['Soy estudiante.', 'Tengo veinte años.', 'Soy de Uzbekistán.'] },
    { t: 'Мужской и женский род', x: 'Обычно <b>-o</b> мужской, <b>-a</b> женский. После согласной для женского добавь -a. Слова на -ista, -ante и -ense не меняются.',
      tab: [['он', 'она'], ['italiano', 'italiana'], ['alemán', 'alemana'], ['profesor', 'profesora'], ['periodista', 'periodista'], ['estudiante', 'estudiante']],
      ex: ['Ana es argentina.', 'Paolo es italiano.'] },
    { t: 'Работа и язык: три группы глаголов', x: 'Глаголы заканчиваются на <b>-ar</b>, <b>-er</b> или <b>-ir</b>. О работе: <b>trabajo en</b> + место, <b>trabajo de</b> + профессия.',
      ex: ['¿A qué te dedicas?', 'Trabajo en un banco.', 'Trabajo de camarero.'] }
  ],
  words: `el nombre=имя
el apellido=фамилия
la edad=возраст
la nacionalidad=национальность
el correo electrónico=электронная почта
el móvil=мобильный телефон
el estudiante=студент
el cocinero=повар
la profesora=учительница
el camarero=официант
el periodista=журналист
la empresa=компания
cocinar=готовить
leer=читать
escribir=писать
viajar=путешествовать
bailar=танцевать
cantar=петь
ver la tele=смотреть телевизор
ir al gimnasio=ходить в спортзал`,
  ex: [
    ['c', 'Yo ___ de Uzbekistán.', 'soy|estoy|tengo', 'Происхождение: ser de.'],
    ['c', 'Mi hermano ___ veintitrés años.', 'tiene|es|tengo', 'Возраст: tener. Он → tiene.'],
    ['c', 'Laura es ___.', 'alemana|alemán|alemano', 'После согласной женский род + a, ударение уходит.'],
    ['c', 'Trabajo ___ camarero.', 'de|en|a', 'trabajar de + профессия, trabajar en + место.'],
    ['c', '¿A qué te ___?', 'dedicas|trabajas|haces', '¿A qué te dedicas? = кем ты работаешь?'],
    ['c', 'Nosotros ___ estudiantes de español.', 'somos|son|sois', 'nosotros → somos.'],
    ['b', 'Мне двадцать лет', 'Tengo veinte años', 'soy de', 'По-русски «мне», по-испански «имею».'],
    ['b', 'Я учу экономику в университете', 'Estudio Economía en la universidad', 'el a', 'universidad женского рода: la.'],
    ['b', 'Моя сестра работает в банке', 'Mi hermana trabaja en un banco', 'de una', 'trabajar en + место.'],
    ['t', '¿Cómo te ___? (llamarse, tú)', 'llamas', 'tú → te llamas.'],
    ['t', 'Mis padres ___ profesores. (ser)', 'son', 'ellos → son.'],
    ['t', '15 = ___ (словом)', 'quince', 'once, doce, trece, catorce, quince.'],
    ['e', '*Soy* veinte años.', 'Tengo veinte años.', 'Возраст всегда с tener.'],
    ['e', 'Mi profesora es *simpático*.', 'Mi profesora es simpática.', 'profesora женского рода, значит simpática.']
  ],
  talk: [
    { q: 'Háblame de ti: ¿quién eres?', easy: '¿Cómo te llamas? ¿Cuántos años tienes? ¿De dónde eres?', start: 'Me llamo… Tengo… años. Soy de…' },
    { q: '¿Qué estudias y dónde?', easy: '¿Vas a la universidad? ¿Qué clase tienes: Economía, Historia, Matemáticas…?', start: 'Estudio… en…' },
    { q: '¿Qué aficiones tienes?', easy: '¿Qué haces en tu tiempo libre? Por ejemplo: leer, cocinar, el fútbol…', start: 'En mi tiempo libre…' }
  ] },

{ id: 2, title: 'Quiero aprender español', ru: 'Что ты хочешь делать и зачем', page: 22, color: '#8a6a1f',
  grammar: [
    { t: 'Quiero + инфинитив', x: 'После <b>quiero</b> глагол стоит в начальной форме: quiero <b>viajar</b>. Не «quiero viajo».',
      tab: [['', 'querer'], ['yo', 'quiero'], ['tú', 'quieres'], ['él / ella', 'quiere'], ['nosotros', 'queremos'], ['vosotros', 'queréis'], ['ellos', 'quieren']],
      ex: ['Quiero aprender español.', '¿Quieres ir al cine?', 'Queremos visitar España.'] },
    { t: 'Настоящее время: -ar, -er, -ir', x: 'Убери окончание и добавь новое. У yo всегда <b>-o</b>.',
      tab: [['', 'hablar', 'comprender', 'escribir'], ['yo', 'hablo', 'comprendo', 'escribo'], ['tú', 'hablas', 'comprendes', 'escribes'], ['él / ella', 'habla', 'comprende', 'escribe'], ['nosotros', 'hablamos', 'comprendemos', 'escribimos'], ['vosotros', 'habláis', 'comprendéis', 'escribís'], ['ellos', 'hablan', 'comprenden', 'escriben']],
      ex: ['Hablo ruso, inglés y un poco de español.', 'Mi amigo lee mucho.'] },
    { t: 'Porque, para, por', x: '<b>porque</b> + глагол в форме, <b>para</b> + инфинитив, <b>por</b> + существительное.',
      ex: ['Estudio español porque quiero vivir en España.', 'Estudio español para viajar.', 'Estudio español por mi trabajo.'] },
    { t: 'Маленькие слова: a, al, de, con', x: 'ir <b>a</b> + место. a + el = <b>al</b>. Перед людьми ставим <b>a</b>: quiero conocer <b>a</b> tu hermano.',
      ex: ['Voy al cine.', 'Voy a la playa.', 'Voy de compras.', 'Salgo con mis amigos.'] }
  ],
  words: `aprender=учить, изучать
hablar=говорить
comprender=понимать
practicar=практиковать
conocer=знакомиться, знать
visitar=посещать
salir de noche=гулять вечером
ir de compras=ходить за покупками
hacer fotos=делать фото
el idioma=язык (иностранный)
la clase=урок, занятие
el curso=курс
la película=фильм
la canción=песня
la playa=пляж
la fiesta=праздник, вечеринка
el pueblo=деревня, посёлок
el museo=музей
la gente=люди
el cine=кинотеатр`,
  ex: [
    ['c', 'Quiero ___ español.', 'aprender|aprendo|aprende', 'quiero + инфинитив.'],
    ['c', 'Estudio español ___ viajar por Latinoamérica.', 'para|porque|por', 'para + инфинитив.'],
    ['c', 'Estudio español ___ me gusta la música latina.', 'porque|para|por', 'porque + глагол в форме.'],
    ['c', 'Este fin de semana quiero ir ___ cine.', 'al|a la|en el', 'ir a + el cine = al cine.'],
    ['c', 'Quiero conocer ___ tus amigos.', 'a|de|en', 'Перед людьми нужен предлог a.'],
    ['c', '___ idioma español es muy bonito.', 'El|La|Las', 'idioma на -a, но мужского рода.'],
    ['c', 'Hablo inglés bastante ___.', 'bien|bueno|buena', 'Как говорю? bien. bueno описывает предмет.'],
    ['b', 'Я хочу посетить Испанию', 'Quiero visitar España', 'en a visito', 'После visitar предлог с городом или страной не нужен.'],
    ['b', 'Мы хотим пойти за покупками', 'Queremos ir de compras', 'a vamos', 'ir de compras, фраза целиком.'],
    ['b', 'Я говорю по-русски и немного по-испански', 'Hablo ruso y un poco de español|Hablo un poco de español y ruso', 'hablar en', 'un poco de + существительное.'],
    ['t', 'Mis amigos ___ en Tashkent. (vivir)', 'viven', 'ellos + -ir → -en.'],
    ['t', 'Nosotros ___ textos en clase. (leer)', 'leemos', 'nosotros + -er → -emos.'],
    ['t', '¿Tú ___ ir a la playa? (querer)', 'quieres', 'e → ie: quieres.'],
    ['e', 'Quiero *viajo* por Europa.', 'Quiero viajar por Europa.', 'После quiero идёт инфинитив.'],
    ['e', 'Estudio español *para* quiero vivir en España.', 'Estudio español porque quiero vivir en España.', 'quiero это глагол в форме, значит porque.']
  ],
  talk: [
    { q: '¿Por qué estudias español?', easy: '¿Para viajar? ¿Por tu trabajo? ¿Porque te gusta?', start: 'Estudio español porque… / para…' },
    { q: '¿Qué quieres hacer este fin de semana?', easy: 'Sábado y domingo: ¿quieres ir al cine, dormir, estudiar…?', start: 'Este fin de semana quiero…' },
    { q: '¿Qué idiomas hablas y cómo los hablas?', easy: '¿Hablas ruso, inglés, uzbeko? ¿Muy bien, regular, un poco?', start: 'Hablo… muy bien y…' }
  ] },

{ id: 3, title: '¿Dónde está Santiago?', ru: 'Страны, города и погода', page: 34, color: '#3f7a5a',
  grammar: [
    { t: 'Hay или está?', x: '<b>Hay</b> = «есть, имеется» (с un, una, muchos, числами). <b>Está</b> = «находится» (с el, la или именем).',
      tab: [['', 'estar'], ['yo', 'estoy'], ['tú', 'estás'], ['él / ella', 'está'], ['nosotros', 'estamos'], ['vosotros', 'estáis'], ['ellos', 'están']],
      ex: ['En mi ciudad hay un metro muy bonito.', 'El metro está en el centro.', 'Tashkent está en Uzbekistán.'] },
    { t: 'Погода: hace!', x: 'Погода по-испански «делает»: <b>hace</b> frío, <b>hace</b> calor. Не hay и не es.',
      tab: [['Испанский', 'Русский'], ['hace frío', 'холодно'], ['hace calor', 'жарко'], ['hace viento', 'ветрено'], ['llueve', 'идёт дождь'], ['nieva', 'идёт снег'], ['está nublado', 'облачно']],
      ex: ['En invierno hace frío y nieva.', 'En verano hace mucho calor.', 'Hoy está nublado.'] },
    { t: 'Muy или mucho?', x: '<b>muy</b> + прилагательное: muy bonito. <b>mucho / mucha / muchos / muchas</b> + существительное. После глагола всегда mucho: llueve mucho.',
      ex: ['Es una ciudad muy bonita.', 'Hay mucha gente.', 'Hay muchos parques.'] },
    { t: 'Самый большой', x: '<b>el / la … más … de</b>: la ciudad <b>más</b> grande <b>de</b> México.',
      ex: ['Es el río más largo del mundo.', 'Tashkent es la ciudad más grande de Uzbekistán.'] }
  ],
  words: `el país=страна
la ciudad=город
la capital=столица
la montaña=гора
el río=река
el lago=озеро
la isla=остров
la selva=джунгли
el habitante=житель
la moneda=валюта, монета
el clima=климат
el calor=жара
el frío=холод
el viento=ветер
la primavera=весна
el verano=лето
el otoño=осень
el invierno=зима
el norte=север
el sur=юг`,
  ex: [
    ['c', 'En invierno ___ frío.', 'hace|hay|es', 'Погода: hace frío.'],
    ['c', 'En mi ciudad ___ un museo muy interesante.', 'hay|está|es', 'С un, una идёт hay.'],
    ['c', 'La capital de España ___ Madrid.', 'es|está|hay', 'Определение: ser.'],
    ['c', 'Machu Picchu ___ en Perú.', 'está|es|hay', 'Где находится: estar.'],
    ['c', 'Es una ciudad ___ bonita.', 'muy|mucho|mucha', 'muy + прилагательное.'],
    ['c', 'En Tashkent hay ___ parques.', 'muchos|muy|mucho', 'parques: множественное, мужской род.'],
    ['c', '¿___ es la moneda de México?', 'Cuál|Qué|Dónde', '¿Cuál es…? когда выбираем из известных: столица, валюта.'],
    ['c', 'Es ___ ciudad moderna y antigua.', 'una|un|la un', 'ciudad женского рода.'],
    ['b', 'Летом очень жарко', 'En verano hace mucho calor|Hace mucho calor en verano', 'hay muy', 'calor существительное, поэтому mucho.'],
    ['b', 'Мой город находится на севере страны', 'Mi ciudad está en el norte del país', 'es de', 'de + el = del.'],
    ['b', 'Мой любимый сезон это весна', 'Mi estación favorita es la primavera|La primavera es mi estación favorita', 'una está', 'Перед сезоном нужен артикль.'],
    ['t', 'Las islas Canarias ___ en España. (estar)', 'están', 'ellas → están.'],
    ['t', 'Hoy no hace sol, está ___. (облачно)', 'nublado', 'está nublado.'],
    ['e', 'En verano *hay* calor.', 'En verano hace calor.', 'Погода: hace.'],
    ['e', 'En Lima *está* una catedral.', 'En Lima hay una catedral.', 'С una говорим hay.']
  ],
  talk: [
    { q: '¿Cómo es tu país?', easy: '¿Es grande o pequeño? ¿Qué hay: montañas, ríos, ciudades bonitas?', start: 'Mi país es… Hay…' },
    { q: '¿Qué tiempo hace hoy?', easy: '¿Hace frío o calor? ¿Llueve? ¿Nieva?', start: 'Hoy hace…' },
    { q: '¿Cuál es tu estación favorita y por qué?', easy: 'Primavera, verano, otoño, invierno: ¿cuál te gusta más?', start: 'Mi estación favorita es… porque…' }
  ] },

{ id: 4, title: '¿Cuál prefieres?', ru: 'Одежда, цвета, магазин', page: 46, color: '#0f5d78',
  grammar: [
    { t: 'Этот, эта, эти', x: 'Слово «этот» меняется по роду и числу. <b>esto</b> говорят, когда не знают, что это.',
      tab: [['', 'мужской', 'женский'], ['один', 'este jersey', 'esta camiseta'], ['много', 'estos zapatos', 'estas gafas']],
      ex: ['¿Cuánto cuesta esta camiseta?', '¿Cuánto cuestan estos zapatos?', '¿Qué es esto?'] },
    { t: 'Tener que + инфинитив', x: '«Я должен, мне надо»: <b>tengo que</b> estudiar.',
      ex: ['Tengo que llevar un regalo.', 'Tenemos que comprar pan.'] },
    { t: 'Preferir и ir', x: 'У preferir меняется корень: e → <b>ie</b> (кроме nosotros и vosotros). <b>Voy a</b> + инфинитив = план на будущее.',
      tab: [['', 'preferir', 'ir'], ['yo', 'prefiero', 'voy'], ['tú', 'prefieres', 'vas'], ['él / ella', 'prefiere', 'va'], ['nosotros', 'preferimos', 'vamos'], ['vosotros', 'preferís', 'vais'], ['ellos', 'prefieren', 'van']],
      ex: ['Prefiero la camiseta azul.', 'Voy al centro comercial.'] },
    { t: 'Qué или cuál', x: '<b>qué</b> + предмет: ¿Qué zapatos? <b>cuál</b> без предмета: ¿Cuál prefieres? Чтобы не повторять слово: <b>el rojo</b>, <b>la azul</b>.',
      ex: ['¿Qué camiseta compro?', '¿Cuál prefieres, la verde o la negra?'] }
  ],
  words: `la camiseta=футболка
la chaqueta=куртка, пиджак
el jersey=свитер
la falda=юбка
el vestido=платье
los pantalones=брюки
los zapatos=туфли, ботинки
las gafas de sol=солнечные очки
la toalla=полотенце
el dinero=деньги
la tarjeta de crédito=кредитная карта
el cepillo de dientes=зубная щётка
la tienda=магазин
barato=дешёвый
caro=дорогой
rojo=красный
azul=синий
verde=зелёный
negro=чёрный
blanco=белый`,
  ex: [
    ['c', '¿Cuánto ___ estos zapatos?', 'cuestan|cuesta|cuesto', 'zapatos много → cuestan.'],
    ['c', 'Me gusta ___ camiseta.', 'esta|este|esto', 'camiseta женского рода.'],
    ['c', 'Tengo ___ comprar un regalo.', 'que|a|de', 'tener que + инфинитив.'],
    ['c', '¿___ prefieres, la roja o la azul?', 'Cuál|Qué|Cuáles', 'Предмет не назван, выбираем один: cuál.'],
    ['c', '¿___ zapatos compro para la fiesta?', 'Qué|Cuál|Cuánto', 'qué + существительное.'],
    ['c', 'Quiero unos pantalones ___.', 'negros|negro|negras', 'pantalones: мужской, множественное.'],
    ['b', 'Сколько стоит эта куртка?', '¿Cuánto cuesta esta chaqueta?', 'este cuestan', 'chaqueta женского рода.'],
    ['b', 'Я должен делать домашнее задание', 'Tengo que hacer los deberes', 'de hago', 'После tengo que инфинитив.'],
    ['b', 'Я предпочитаю чёрный', 'Prefiero el negro', 'prefiere un', 'el negro = чёрный (свитер, рюкзак…).'],
    ['b', 'Мы идём в торговый центр', 'Vamos al centro comercial', 'a en', 'a + el = al.'],
    ['t', 'Yo ___ la falda verde. (preferir)', 'prefiero', 'e → ie.'],
    ['t', 'Nosotros ___ de compras. (ir)', 'vamos', 'nosotros → vamos.'],
    ['t', '500 = ___ (словом)', 'quinientos|quinientas', '500 особенное: quinientos.'],
    ['e', 'Me gustan *este* gafas.', 'Me gustan estas gafas.', 'gafas: женский, множественное → estas.'],
    ['e', 'Tengo *estudiar* para el examen.', 'Tengo que estudiar para el examen.', 'Не теряй que: tengo que.']
  ],
  talk: [
    { q: '¿Te gusta ir de compras? ¿Dónde compras la ropa?', easy: '¿Compras en un centro comercial, en internet, en una tienda pequeña?', start: 'Compro la ropa en…' },
    { q: '¿Qué ropa llevas hoy?', easy: 'Mira tu ropa: ¿una camiseta?, ¿unos pantalones? ¿De qué color?', start: 'Hoy llevo…' },
    { q: 'Vas a la playa dos días. ¿Qué tienes que llevar?', easy: '¿Toalla? ¿Gafas de sol? ¿Dinero?', start: 'Tengo que llevar…' }
  ] },

{ id: 5, title: 'Tus amigos son mis amigos', ru: 'Семья, друзья и вкусы', page: 58, color: '#a52a72',
  grammar: [
    { t: 'Me gusta или me gustan?', x: 'Один предмет или действие: <b>me gusta</b>. Много предметов: <b>me gustan</b>. Слова yo здесь нет. Перед предметом нужен артикль.',
      tab: [['Кому', '', 'Что'], ['(a mí) me', 'gusta', 'el cine'], ['(a ti) te', 'gusta', 'ir al cine'], ['(a él) le', 'gustan', 'las películas'], ['(a nosotros) nos', 'gusta', 'la música'], ['(a vosotros) os', 'gustan', 'los perros'], ['(a ellos) les', 'gusta', 'bailar']],
      ex: ['Me gusta jugar al fútbol.', 'Me gustan las películas de terror.', 'No me gustan las matemáticas.'] },
    { t: 'También, tampoco, sí, no', x: 'Согласен с «да»: <b>a mí también</b>. Согласен с «нет»: <b>a mí tampoco</b>. Не согласен: <b>a mí no</b> или <b>a mí sí</b>.',
      ex: ['Me gusta el jazz. — A mí también.', 'No me gusta el golf. — A mí tampoco.'] },
    { t: 'Мой, твой, его', x: 'Во множественном просто добавь -s: mi hermano, <b>mis</b> hermanos. <b>su</b> = его, её, их.',
      ex: ['Mis padres son profesores.', 'Su hermana es muy simpática.'] },
    { t: 'Внешность и характер', x: 'Какой человек: <b>es</b> + прилагательное. Глаза и волосы: <b>tiene</b> los ojos negros. <b>un poco</b> только с минусами: un poco tímido.',
      ex: ['Es muy inteligente.', 'Tiene los ojos negros y el pelo negro.', 'Es un poco tímido.'] }
  ],
  words: `el padre=отец
la madre=мать
el hermano=брат
la hermana=сестра
el abuelo=дедушка
la abuela=бабушка
el hijo=сын
los primos=двоюродные братья и сёстры
el marido=муж
la mujer=жена, женщина
guapo=красивый
alto=высокий
delgado=худой
moreno=темноволосый
rubio=светловолосый
simpático=приятный
divertido=весёлый
aburrido=скучный
serio=серьёзный
tímido=застенчивый`,
  ex: [
    ['c', 'Me ___ las películas de terror.', 'gustan|gusta|gusto', 'películas много → gustan.'],
    ['c', 'Me gusta ___ al fútbol.', 'jugar|juego|jugando', 'me gusta + инфинитив.'],
    ['c', 'A mi hermano ___ gusta la programación.', 'le|se|lo', 'a él → le gusta.'],
    ['c', 'No me gusta el café. — A mí ___. (мне тоже нет)', 'tampoco|también|sí', 'Согласен с «нет» → tampoco.'],
    ['c', '___ padres son muy simpáticos.', 'Mis|Mi|Me', 'padres много → mis.'],
    ['c', 'Mi amigo ___ los ojos negros.', 'tiene|es|hay', 'Внешность: tiene los ojos…'],
    ['c', 'La madre de mi madre es mi ___.', 'abuela|hermana|prima', 'Бабушка: abuela.'],
    ['b', 'Мне нравится слушать музыку', 'Me gusta escuchar música', 'yo gustan', 'yo не нужно.'],
    ['b', 'Мне не нравится математика', 'No me gustan las matemáticas', 'gusta yo', 'matemáticas множественное.'],
    ['b', 'Мой лучший друг очень умный', 'Mi mejor amigo es muy inteligente', 'está mucho', 'muy + прилагательное.'],
    ['t', 'A nosotros ___ gusta viajar.', 'nos', 'a nosotros → nos.'],
    ['t', '¿Te ___ los gatos? (gustar)', 'gustan', 'gatos много → gustan.'],
    ['t', 'Mi hermana es muy ___. (simpático)', 'simpática', 'hermana женского рода.'],
    ['e', '*Yo* no me gusta el té.', 'A mí no me gusta el té.', 'С gustar говорим a mí, а не yo.'],
    ['e', 'Me gusta *matemáticas*.', 'Me gustan las matemáticas.', 'Нужны gustan и артикль las.']
  ],
  talk: [
    { q: 'Háblame de tu familia.', easy: '¿Tienes hermanos? ¿Cómo se llaman tus padres? ¿Qué hacen?', start: 'Mi familia es… Somos…' },
    { q: '¿Cómo es tu mejor amigo?', easy: '¿Es alto o bajo? ¿Es divertido o serio? ¿Cómo son sus ojos?', start: 'Mi mejor amigo se llama… Es… Tiene…' },
    { q: '¿Qué te gusta y qué no te gusta?', easy: 'Por ejemplo: el fútbol, el café, bailar, las matemáticas…', start: 'Me gusta… pero no me gusta…' }
  ] },

{ id: 6, title: 'Día a día', ru: 'Распорядок дня и время', page: 70, color: '#c28a00',
  grammar: [
    { t: 'Возвратные глаголы', x: 'Как «-ся» в русском, но частица стоит <b>перед</b> глаголом: <b>me</b> levanto. Завтракать без me: <b>desayuno</b>.',
      tab: [['', 'levantarse'], ['yo', 'me levanto'], ['tú', 'te levantas'], ['él / ella', 'se levanta'], ['nosotros', 'nos levantamos'], ['vosotros', 'os levantáis'], ['ellos', 'se levantan']],
      ex: ['Me levanto a las siete.', 'Me ducho y desayuno.', 'Me acuesto a las once y media.'] },
    { t: 'Который час', x: 'Сейчас: <b>son las</b> dos, но <b>es la</b> una. Во сколько: <b>a las</b> ocho. Точное время + <b>de la</b> mañana. Просто «утром» = <b>por la</b> mañana.',
      tab: [['Время', 'Испанский'], ['1:00', 'es la una'], ['4:15', 'son las cuatro y cuarto'], ['6:30', 'son las seis y media'], ['7:40', 'son las ocho menos veinte'], ['9:45', 'son las diez menos cuarto']],
      ex: ['Las clases empiezan a las ocho y media.', 'Por la tarde hago los deberes.'] },
    { t: 'Глаголы, где меняется корень', x: 'Меняется везде, кроме nosotros и vosotros. У hacer, salir и poner необычная только форма yo: <b>hago, salgo, pongo</b>.',
      tab: [['', 'volver', 'empezar', 'vestirse', 'hacer'], ['yo', 'vuelvo', 'empiezo', 'me visto', 'hago'], ['tú', 'vuelves', 'empiezas', 'te vistes', 'haces'], ['él / ella', 'vuelve', 'empieza', 'se viste', 'hace'], ['nosotros', 'volvemos', 'empezamos', 'nos vestimos', 'hacemos'], ['vosotros', 'volvéis', 'empezáis', 'os vestís', 'hacéis'], ['ellos', 'vuelven', 'empiezan', 'se visten', 'hacen']],
      ex: ['Vuelvo a casa a las tres.', 'Hago los deberes por la noche.'] },
    { t: 'Как часто и в каком порядке', x: '<b>primero</b> сначала, <b>después</b> потом, <b>luego</b> затем. <b>antes de / después de</b> + инфинитив.',
      ex: ['Voy al gimnasio tres veces a la semana.', 'Siempre me ducho antes de desayunar.', 'Casi nunca duermo por la tarde.'] }
  ],
  words: `levantarse=вставать
ducharse=принимать душ
vestirse=одеваться
desayunar=завтракать
comer=обедать, есть
cenar=ужинать
acostarse=ложиться спать
volver a casa=возвращаться домой
hacer los deberes=делать домашку
el lunes=понедельник
el martes=вторник
el miércoles=среда
el jueves=четверг
el viernes=пятница
el sábado=суббота
el domingo=воскресенье
siempre=всегда
a menudo=часто
a veces=иногда
nunca=никогда`,
  ex: [
    ['c', 'Yo ___ levanto a las siete.', 'me|se|te', 'yo → me.'],
    ['c', 'Las clases empiezan ___ ocho y media.', 'a las|a la|en las', 'Время: a las (кроме a la una).'],
    ['c', '¿Qué hora es? — ___ una.', 'Es la|Son las|Es las', 'Только с una: es la.'],
    ['c', 'Me acuesto a las once ___ noche.', 'de la|por la|en la', 'После точного времени: de la noche.'],
    ['c', '___ mañana voy a la universidad.', 'Por la|De la|En', 'Без точного времени: por la mañana.'],
    ['c', 'Me lavo los dientes ___ comer.', 'después de|después|luego de que', 'después de + инфинитив.'],
    ['c', 'Voy al gimnasio tres ___ a la semana.', 'veces|vez|tiempos', 'una vez, dos veces.'],
    ['b', 'Я встаю в семь утра', 'Me levanto a las siete de la mañana', 'por yo', 'Точное время → de la mañana.'],
    ['b', 'Я завтракаю с семьёй', 'Desayuno con mi familia', 'me de', 'desayunar без me!'],
    ['b', 'По вечерам я делаю домашку', 'Por la noche hago los deberes|Hago los deberes por la noche', 'de hacer', 'yo → hago.'],
    ['t', 'Yo ___ a casa a las tres. (volver)', 'vuelvo', 'o → ue.'],
    ['t', 'La clase ___ a las nueve. (empezar)', 'empieza', 'e → ie.'],
    ['t', 'Yo me ___ a las once. (acostarse)', 'acuesto', 'o → ue: me acuesto.'],
    ['t', 'Напиши время: son las cuatro y ___ (4:30)', 'media', 'y media = половина.'],
    ['e', 'Yo *levanto* a las siete.', 'Yo me levanto a las siete.', 'levantarse: нужен me.'],
    ['e', 'Empiezo a *la* ocho.', 'Empiezo a las ocho.', 'Восемь часов множественное: a las.']
  ],
  talk: [
    { q: '¿Qué haces por la mañana?', easy: '¿A qué hora te levantas? ¿Desayunas? ¿Cómo vas a la universidad?', start: 'Me levanto a las… Después…' },
    { q: '¿Cómo es tu fin de semana normal?', easy: 'Sábado y domingo: ¿duermes mucho?, ¿sales con amigos?', start: 'Los sábados normalmente…' },
    { q: '¿Con qué frecuencia haces deporte?', easy: '¿Haces deporte todos los días, una vez a la semana, nunca?', start: 'Hago deporte… veces a la semana.' }
  ] },

{ id: 7, title: '¡A comer!', ru: 'Еда и ресторан', page: 82, color: '#7c3d16',
  grammar: [
    { t: 'Заказать в ресторане', x: 'Сначала первое, потом второе. <b>¿Me pone…?</b> и <b>¿Me trae…?</b> значат «принесите, пожалуйста».',
      tab: [['Официант', 'Ты'], ['¿Qué desea?', 'De primero, sopa.'], ['¿Y de segundo?', 'De segundo, pollo con patatas.'], ['¿Para beber?', 'Agua, por favor.'], ['¿Algo de postre?', 'Sí, un helado.'], ['Aquí tiene.', 'La cuenta, por favor.']],
      ex: ['De primero, quiero sopa.', '¿Me trae la cuenta, por favor?', '¿Qué lleva la paella?'] },
    { t: 'Lo, la, los, las', x: 'Чтобы не повторять слово, замени его: el pollo → <b>lo</b>, las patatas → <b>las</b>. Стоит перед глаголом.',
      ex: ['¿El café? Lo tomo sin azúcar.', 'La carne la como a la plancha.', 'Los huevos los como cocidos.'] },
    { t: 'Se: «принято, обычно»', x: '<b>se come</b> + один предмет, <b>se comen</b> + много. Когда говорим про всех, а не про кого-то.',
      ex: ['En España se come mucho pescado.', 'En Venezuela se beben muchos zumos.'] },
    { t: 'Poner и traer', x: 'Необычная только форма yo.',
      tab: [['', 'poner', 'traer'], ['yo', 'pongo', 'traigo'], ['tú', 'pones', 'traes'], ['él / ella', 'pone', 'trae'], ['nosotros', 'ponemos', 'traemos'], ['vosotros', 'ponéis', 'traéis'], ['ellos', 'ponen', 'traen']],
      ex: ['¿Qué le pongo?', '¿Me trae un poco más de pan?'] }
  ],
  words: `el desayuno=завтрак
la comida=еда, обед
la cena=ужин
el pan=хлеб
el arroz=рис
el pollo=курица
la carne=мясо
el pescado=рыба
el huevo=яйцо
la leche=молоко
el queso=сыр
la ensalada=салат
la sopa=суп
las patatas=картошка
la fruta=фрукты
las verduras=овощи
el postre=десерт
la cuenta=счёт
el camarero=официант
el helado=мороженое`,
  ex: [
    ['c', '¿Me ___ la cuenta, por favor?', 'trae|traigo|traes la', 'К официанту на usted: trae.'],
    ['c', '¿El café? ___ tomo con leche.', 'Lo|La|Le', 'el café → lo.'],
    ['c', 'Las patatas ___ como fritas.', 'las|los|la', 'las patatas → las.'],
    ['c', 'En España ___ mucho pescado.', 'se come|se comen|come', 'pescado один → se come.'],
    ['c', '___ primero, quiero ensalada.', 'De|Por|A', 'de primero, de segundo, de postre.'],
    ['c', '¿Qué ___ el gazpacho? — Tomate y pepino.', 'lleva|es|va', '¿Qué lleva? = из чего состоит?'],
    ['c', 'Por la mañana tomo el ___.', 'desayuno|cena|postre', 'Утром: desayuno.'],
    ['b', 'Счёт, пожалуйста', 'La cuenta, por favor', 'el de', 'cuenta женского рода.'],
    ['b', 'На второе я хочу курицу с картошкой', 'De segundo quiero pollo con patatas|Quiero pollo con patatas de segundo', 'por y', 'de segundo = на второе.'],
    ['b', 'Я ем торт с чаем', 'Como tarta con té', 'comida yo', 'como = я ем, comida = еда.'],
    ['t', 'Yo ___ la mesa. (poner)', 'pongo', 'yo → pongo.'],
    ['t', 'La carne ___ como a la plancha. (замени слово)', 'la', 'la carne → la.'],
    ['t', '¿Me ___ otra agua, por favor? (poner, usted)', 'pone', 'usted → pone.'],
    ['e', 'Yo *comida* tarta con té.', 'Yo como tarta con té.', 'comida = еда. «Я ем» = como.'],
    ['e', '¿Los huevos? *Lo* como cocidos.', '¿Los huevos? Los como cocidos.', 'los huevos → los.']
  ],
  talk: [
    { q: '¿Qué desayunas normalmente?', easy: 'Por la mañana, ¿comes pan, huevos, fruta? ¿Bebes té o café?', start: 'Normalmente desayuno…' },
    { q: '¿Cuál es el plato típico de tu país? ¿Qué lleva?', easy: 'Una comida famosa: ¿con carne?, ¿con arroz?', start: 'El plato típico es… Lleva…' },
    { q: 'Estás en un restaurante. ¿Qué pides?', easy: '¿De primero? ¿De segundo? ¿Para beber?', start: 'De primero… De segundo… Para beber…' }
  ] },

{ id: 8, title: 'El barrio ideal', ru: 'Город, район и дорога', page: 94, color: '#a83a55',
  grammar: [
    { t: 'Algún, ningún, mucho, poco', x: 'Перед мужским родом коротко: <b>algún</b>, <b>ningún</b>. В отрицании два «нет»: <b>no</b> hay <b>ningún</b> parque.',
      tab: [['мужской', 'женский'], ['ningún parque', 'ninguna plaza'], ['algún parque', 'alguna plaza'], ['pocos parques', 'pocas plazas'], ['muchos parques', 'muchas plazas']],
      ex: ['¿Hay algún banco por aquí?', 'No hay ninguna farmacia.', 'Hay poca gente.'] },
    { t: 'Где это: близко, далеко, рядом', x: 'Где находится: <b>está</b> + место. de + el = <b>del</b>.',
      tab: [['Испанский', 'Русский'], ['cerca de', 'близко от'], ['lejos de', 'далеко от'], ['al lado de', 'рядом с'], ['en la esquina', 'на углу'], ['al final de la calle', 'в конце улицы']],
      ex: ['Mi casa está cerca del metro.', 'El banco está al lado de la farmacia.', 'Está a cinco minutos a pie.'] },
    { t: 'Объяснить дорогу', x: '<b>todo recto</b> прямо, <b>a la derecha</b> направо, <b>a la izquierda</b> налево.',
      ex: ['Perdona, ¿dónde está la parada de metro?', 'Sigues todo recto y la segunda calle a la derecha.'] },
    { t: 'Больше всего мне нравится…', x: '<b>Lo que más me gusta es</b> + предмет. Или <b>es que</b> + целая фраза.',
      ex: ['Lo que más me gusta de mi barrio es la gente.', 'Lo que menos me gusta es que hay mucho tráfico.'] }
  ],
  words: `el barrio=район
la calle=улица
la plaza=площадь
el parque=парк
la farmacia=аптека
el hospital=больница
la biblioteca=библиотека
la escuela=школа
el supermercado=супермаркет
el centro comercial=торговый центр
la parada de metro=станция метро
el cajero automático=банкомат
el tráfico=движение, пробки
tranquilo=спокойный
ruidoso=шумный
sucio=грязный
antiguo=старинный
moderno=современный
cerca=близко
lejos=далеко`,
  ex: [
    ['c', '¿Hay ___ farmacia por aquí?', 'alguna|algún|ninguno', 'farmacia женского рода.'],
    ['c', 'En mi barrio no hay ___ parque.', 'ningún|ninguno|algún', 'Перед мужским существительным: ningún.'],
    ['c', 'Mi casa está cerca ___ metro.', 'del|de la|al', 'de + el = del.'],
    ['c', 'El hospital está ___ cinco minutos a pie.', 'a|en|de', 'está a + время или расстояние.'],
    ['c', 'Hay mucho ___ en el centro.', 'tráfico|tráficos|gente', 'tráfico только в единственном.'],
    ['c', 'Sigues todo ___ y luego a la derecha.', 'recto|derecho a|cerca', 'todo recto = прямо.'],
    ['c', 'Mi universidad es muy ___.', 'bonita|bonito|bonitos', 'universidad женского рода.'],
    ['b', 'Извини, где находится станция метро?', 'Perdona, ¿dónde está la parada de metro?', 'es hay', 'Где находится: está.'],
    ['b', 'Банк находится рядом с парком', 'El banco está al lado del parque', 'es de', 'de + el = del.'],
    ['b', 'Больше всего мне нравятся люди', 'Lo que más me gusta es la gente|La gente es lo que más me gusta', 'el son', 'gente в испанском единственное.'],
    ['b', 'Я живу в районе, который называется Юнусабад', 'Vivo en un barrio que se llama Yunusobod', 'es el', 'Нужны un и que.'],
    ['t', 'La farmacia está al ___ de la calle. (в конце)', 'final', 'al final de = в конце.'],
    ['t', 'No hay ___ plaza en mi barrio. (ни одной)', 'ninguna', 'plaza женского рода.'],
    ['e', 'Mi barrio es *no* muy grande.', 'Mi barrio no es muy grande.', 'no ставим перед глаголом.'],
    ['e', 'Mi ciudad es muy *bonito*.', 'Mi ciudad es muy bonita.', 'ciudad женского рода.']
  ],
  talk: [
    { q: '¿Cómo es tu barrio?', easy: '¿Es tranquilo o ruidoso? ¿Hay parques, tiendas, metro?', start: 'Mi barrio se llama… Es… Hay…' },
    { q: '¿Qué es lo que más te gusta de tu ciudad?', easy: '¿La gente, la comida, los parques? ¿Por qué?', start: 'Lo que más me gusta es…' },
    { q: '¿Cómo voy de tu casa al metro?', easy: '¿Está cerca o lejos? ¿A la derecha, a la izquierda, todo recto?', start: 'El metro está… Sigues todo recto…' }
  ] },

{ id: 9, title: '¿Sabes conducir?', ru: 'Опыт, умения и характер', page: 106, color: '#5f6f7a',
  grammar: [
    { t: 'Pretérito perfecto: «я уже делал»', x: '<b>haber</b> + причастие. -ar → <b>-ado</b>, -er и -ir → <b>-ido</b>. Говорит об опыте, не уточняя когда.',
      tab: [['', 'haber', '+ причастие'], ['yo', 'he', 'estado'], ['tú', 'has', 'estado'], ['él / ella', 'ha', 'comido'], ['nosotros', 'hemos', 'comido'], ['vosotros', 'habéis', 'vivido'], ['ellos', 'han', 'vivido']],
      ex: ['He viajado mucho.', '¿Has estado alguna vez en España?', 'No he estado nunca en Japón.'] },
    { t: 'Причастия, которые надо выучить', x: 'Их немного, но они самые частые.',
      tab: [['Глагол', 'Причастие'], ['hacer', 'hecho'], ['decir', 'dicho'], ['escribir', 'escrito'], ['poner', 'puesto'], ['volver', 'vuelto'], ['romper', 'roto'], ['ver', 'visto']],
      ex: ['He hecho los deberes.', 'He escrito un texto.'] },
    { t: 'Saber или poder', x: '<b>saber</b> + инфинитив: умею. <b>poder</b> + инфинитив: могу сейчас, есть возможность.',
      tab: [['', 'saber', 'poder'], ['yo', 'sé', 'puedo'], ['tú', 'sabes', 'puedes'], ['él / ella', 'sabe', 'puede'], ['nosotros', 'sabemos', 'podemos'], ['vosotros', 'sabéis', 'podéis'], ['ellos', 'saben', 'pueden']],
      ex: ['Sé nadar.', 'Hoy no puedo ir, tengo que estudiar.'] },
    { t: 'Характер', x: 'Слова на <b>-e</b>, <b>-ista</b> и <b>-al</b> одинаковые для него и для неё.',
      ex: ['Mi madre es muy responsable.', 'Mi hermano es optimista.', 'Soy bastante puntual.'] }
  ],
  words: `conducir=водить машину
nadar=плавать
tocar la guitarra=играть на гитаре
hablar en público=выступать публично
alguna vez=когда-нибудь
muchas veces=много раз
la experiencia=опыт
el trabajo=работа
el jefe=начальник
generoso=щедрый
egoísta=эгоистичный
puntual=пунктуальный
paciente=терпеливый
responsable=ответственный
organizado=организованный
despistado=рассеянный
amable=любезный
optimista=оптимист
la cualidad=достоинство
el defecto=недостаток`,
  ex: [
    ['c', '¿Has ___ alguna vez en España?', 'estado|estar|estás', 'haber + причастие: estado.'],
    ['c', 'Yo ___ viajado mucho.', 'he|ha|has', 'yo → he.'],
    ['c', 'Mi hermano ___ programar muy bien.', 'sabe|puede|conoce', 'Умеет: saber.'],
    ['c', 'Hoy no ___ ir al cine, tengo que estudiar.', 'puedo|sé|sabe', 'Нет возможности: poder.'],
    ['c', 'Hemos ___ los deberes.', 'hecho|hacido|hacer', 'hacer → hecho.'],
    ['c', 'Mi hermana es muy ___.', 'responsable|responsabla|responsablo', 'На -e одинаково для всех.'],
    ['c', '___ he estado en Japón.', 'Nunca|Alguna vez|No nunca', 'Nunca he estado = No he estado nunca.'],
    ['b', 'Я никогда не был в Мексике', 'Nunca he estado en México', 'no ha', 'Если nunca впереди, no не нужно.'],
    ['b', 'Ты умеешь плавать?', '¿Sabes nadar?', 'puedes nadas', 'Умение: saber + инфинитив.'],
    ['b', 'Мы много раз ели паэлью', 'Hemos comido paella muchas veces|Hemos comido muchas veces paella|Muchas veces hemos comido paella', 'han comer', 'nosotros → hemos.'],
    ['t', 'Yo he ___ un correo. (escribir)', 'escrito', 'escribir → escrito.'],
    ['t', 'Yo ___ nadar muy bien. (saber)', 'sé', 'yo → sé, с ударением.'],
    ['t', 'Ellos ___ vivido en Madrid. (haber)', 'han', 'ellos → han.'],
    ['e', 'He *ponido* la mesa.', 'He puesto la mesa.', 'poner → puesto.'],
    ['e', 'He estado *nunca* en Japón.', 'No he estado nunca en Japón.', 'Если nunca после глагола, нужно no впереди.']
  ],
  talk: [
    { q: '¿Has viajado mucho? ¿Dónde has estado?', easy: '¿En qué ciudades o países has estado?', start: 'He estado en… / No he estado nunca en…' },
    { q: '¿Qué sabes hacer muy bien?', easy: '¿Sabes nadar, cocinar, conducir, tocar la guitarra?', start: 'Sé… muy bien.' },
    { q: '¿Cuáles son tus cualidades y tus defectos?', easy: '¿Eres puntual, tranquilo, organizado? ¿Eres un poco tímido?', start: 'Soy bastante… pero un poco…' }
  ] },

{ id: 10, title: 'Mis errores', ru: 'Твои частые ошибки из практики', page: 0, color: '#f2a516',
  grammar: [
    { t: 'Вчера: jugué, estudié', x: 'Когда ясно, <b>когда</b> это было (ayer, el sábado), нужно простое прошедшее. Этого времени нет в Aula 1, но на устном оно пригодится.',
      tab: [['', '-ar: estudiar', '-er / -ir: comer', 'ir'], ['yo', 'estudié', 'comí', 'fui'], ['tú', 'estudiaste', 'comiste', 'fuiste'], ['él / ella', 'estudió', 'comió', 'fue'], ['nosotros', 'estudiamos', 'comimos', 'fuimos'], ['vosotros', 'estudiasteis', 'comisteis', 'fuisteis'], ['ellos', 'estudiaron', 'comieron', 'fueron']],
      ex: ['Ayer estudié español.', 'El sábado jugué al fútbol.', 'Ayer fui al gimnasio.'] },
    { t: 'Будущее: voy a + инфинитив', x: 'На вопрос «¿Qué <b>vas a</b> hacer?» отвечай тоже через <b>voy a</b>.',
      ex: ['En las vacaciones voy a trabajar.', 'Este verano voy a viajar por Europa.'] },
    { t: 'Артикли и jugar a', x: 'jugar <b>a</b> + артикль: <b>al</b> fútbol, <b>a los</b> videojuegos. Сезон с артиклем: <b>el</b> verano. Слова на -dad женские: <b>la</b> ciudad, <b>la</b> universidad.',
      ex: ['Juego al fútbol y a los videojuegos.', 'Mi estación favorita es el verano.', 'Tashkent es una ciudad moderna.'] },
    { t: 'Desde hace + срок', x: '«Мы дружим уже много лет» = somos amigos <b>desde hace</b> muchos años. «С детства» = <b>desde niños</b>.',
      ex: ['Somos amigos desde hace muchos años.', 'Paso mucho tiempo con mi familia.'] }
  ],
  words: `ayer=вчера
el sábado pasado=в прошлую субботу
mañana=завтра
la mañana=утро
el mediodía=полдень
el partido=матч
la sopa=суп
nadamos=мы плаваем
quizás=может быть
no sé=я не знаю
es difícil=это сложно
todo el día=весь день
a la vez=одновременно
está nublado=облачно
los deberes=домашка
paso tiempo=я провожу время
desde niños=с детства
el centro comercial=торговый центр`,
  ex: [
    ['t', 'Ayer yo ___ al fútbol. (jugar)', 'jugué', 'jugar → jugué, с u после g.'],
    ['t', 'Ayer yo ___ español dos horas. (estudiar)', 'estudié', 'yo + -ar → -é.'],
    ['t', 'El sábado yo ___ al gimnasio. (ir)', 'fui', 'ir → fui.'],
    ['c', 'Ayer ___ con mis amigos.', 'nadé|nado|nadar', 'ayer → прошедшее.'],
    ['c', '¿Qué vas a hacer en verano? — ___ a trabajar.', 'Voy|Trabajé|Quiero', 'vas a → voy a.'],
    ['c', 'Juego ___ videojuegos.', 'a los|los|al', 'jugar a + los.'],
    ['c', 'En invierno ___ mucho frío.', 'hace|hay|es', 'Погода: hace.'],
    ['c', 'Somos amigos ___ muchos años.', 'desde hace|desde|hace desde', 'desde hace + срок.'],
    ['c', '___ mucho tiempo con mi familia.', 'Paso|Como|Hago', 'Провожу время: paso.'],
    ['c', 'Tashkent es una ciudad ___.', 'moderna y antigua|moderno y antiguo|modernas y antiguas', 'ciudad женского рода.'],
    ['b', 'Моя любимая пора года это лето', 'Mi estación favorita es el verano|El verano es mi estación favorita', 'un en', 'Нужен артикль el.'],
    ['b', 'Люди очень приветливые', 'La gente es muy amable', 'son está', 'gente единственное число, и не теряй es.'],
    ['b', 'Вчера я играл в видеоигры', 'Ayer jugué a los videojuegos|Jugué a los videojuegos ayer', 'juego al', 'jugar a + los.'],
    ['b', 'Я хочу путешествовать по Европе', 'Quiero viajar por Europa', 'en viajo', 'viajar por = путешествовать по.'],
    ['e', '*Me* desayuno con mi familia.', 'Desayuno con mi familia.', 'desayunar без me.'],
    ['e', 'Las clases empiezan a *la* ocho y media.', 'Las clases empiezan a las ocho y media.', 'Время: a las.'],
    ['e', 'Mi universidad es muy *bonito*.', 'Mi universidad es muy bonita.', 'universidad женского рода.'],
    ['e', 'Mi casa está en *no* centro.', 'Mi casa no está en el centro.', 'no перед глаголом, и артикль el.']
  ],
  talk: [
    { q: '¿Qué hiciste ayer?', easy: 'Ayer: ¿estudiaste?, ¿jugaste al fútbol?, ¿viste una película?', start: 'Ayer estudié… Después fui…' },
    { q: '¿Qué vas a hacer en las vacaciones?', easy: 'En verano, ¿vas a viajar?, ¿vas a trabajar?', start: 'En las vacaciones voy a…' },
    { q: '¿Cómo es tu ciudad y qué tiempo hace allí?', easy: '¿Tu ciudad es moderna o antigua? ¿Hace frío en invierno?', start: 'Mi ciudad es… En invierno hace…' }
  ] }
];

const PEOPLE = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos'];
const VERBS = {
  ser: 'soy eres es somos sois son', estar: 'estoy estás está estamos estáis están', tener: 'tengo tienes tiene tenemos tenéis tienen',
  ir: 'voy vas va vamos vais van', hacer: 'hago haces hace hacemos hacéis hacen', querer: 'quiero quieres quiere queremos queréis quieren',
  jugar: 'juego juegas juega jugamos jugáis juegan', comer: 'como comes come comemos coméis comen', hablar: 'hablo hablas habla hablamos habláis hablan',
  vivir: 'vivo vives vive vivimos vivís viven', volver: 'vuelvo vuelves vuelve volvemos volvéis vuelven', preferir: 'prefiero prefieres prefiere preferimos preferís prefieren',
  poder: 'puedo puedes puede podemos podéis pueden', saber: 'sé sabes sabe sabemos sabéis saben', poner: 'pongo pones pone ponemos ponéis ponen', nadar: 'nado nadas nada nadamos nadáis nadan'
};

const SCENES = [
  { id: 'bar', t: 'В ресторане', d: 'Закажи обед и попроси счёт', role: 'un camarero amable en un restaurante de Madrid; el estudiante es el cliente', first: '¡Hola, buenas tardes! ¿Qué desea de primero?' },
  { id: 'shop', t: 'В магазине одежды', d: 'Выбери вещь, цвет и узнай цену', role: 'un dependiente de una tienda de ropa; el estudiante es el cliente', first: '¡Hola! ¿Qué ropa busca hoy?' },
  { id: 'street', t: 'На улице', d: 'Спроси дорогу к метро', role: 'una persona simpática en la calle; el estudiante es un turista que busca el metro', first: '¡Hola! ¿Necesitas ayuda? ¿Qué buscas?' },
  { id: 'friend', t: 'Новый друг', d: 'Познакомься и расскажи о себе', role: 'Lucía, una estudiante de Sevilla que conoce al estudiante en una fiesta', first: '¡Hola! Soy Lucía, de Sevilla. ¿Y tú, cómo te llamas?' },
  { id: 'exam', t: 'Преподаватель', d: 'Спокойная беседа, как на устном', role: 'un profesor de español muy paciente que hace un examen oral de nivel A1 sobre familia, rutina, ciudad, tiempo y ocio', first: 'Buenos días. Vamos a hablar un poco. ¿Qué haces normalmente por la mañana?' }
];
