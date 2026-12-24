// 15 недель курса «Español 1». Темы взяты из списка недель в Moodle, тексты и задания составлены заново.
// ref: где об этом почитать в книгах из папки Libros adicionales. Формат тот же, что в data.js.
const WEEKS = [
{ title: 'Letras y números', ru: 'Звуки, ударение, числа 0–100', color: '#d9341f', ref: 'Castro, тема 9 (с. 40). Vocabulario A1-A2, тема 3 (с. 22).',
  grammar: [
    { t: 'Как читать буквы', x: 'Почти всё читается, как пишется. Запомни исключения: <b>h</b> не читается никогда, а в gue, gui, que, qui буква <b>u</b> молчит.',
      tab: [['Пишем', 'Читаем', 'Пример'], ['h', 'молчит', 'hola'], ['j; g + e, i', 'х', 'jamón, gente'], ['ll', 'й', 'llamo'], ['ñ', 'нь', 'España'], ['que, qui', 'ке, ки', 'queso, quince'], ['gue, gui', 'ге, ги', 'guitarra'], ['v', 'как b', 'vivo']],
      ex: ['Hola, me llamo Javier.', 'La gente come queso y jamón.', 'El guitarrista vive en España.'] },
    { t: 'Куда падает ударение', x: 'Слово на гласную, <b>n</b> или <b>s</b>: ударение на <b>предпоследний</b> слог. На другую согласную: на <b>последний</b>. Если правило нарушено, стоит знак <b>´</b>.',
      tab: [['Правило', 'Примеры'], ['гласная, n, s', 'CAsa, HAblan, LIbros'], ['другая согласная', 'maDRID, profeSOR'], ['стоит знак', 'caFÉ, teLÉfono, LÁpiz']],
      ex: ['El profesor habla por teléfono.', 'Madrid es la capital.', 'El café está en la mesa.'] },
    { t: 'Числа', x: '16–29 пишем в одно слово: dieciséis, veintidós. С 31 через <b>y</b>: treinta <b>y</b> uno. Перед мужским словом uno → <b>un</b>: veintiún años.',
      tab: [['10–15', '16–22', 'Десятки'], ['diez', 'dieciséis', 'treinta'], ['once', 'diecisiete', 'cuarenta'], ['doce', 'dieciocho', 'cincuenta'], ['trece', 'diecinueve', 'sesenta'], ['catorce', 'veinte', 'setenta'], ['quince', 'veintiuno', 'ochenta']],
      ex: ['Tengo veintiún años.', 'Treinta y dos estudiantes.', 'Cuesta noventa y nueve euros.'] }
  ],
  words: `once=одиннадцать
doce=двенадцать
trece=тринадцать
catorce=четырнадцать
quince=пятнадцать
veinte=двадцать
treinta=тридцать
cuarenta=сорок
cincuenta=пятьдесят
sesenta=шестьдесят
setenta=семьдесят
noventa=девяносто
cien=сто
la letra=буква
el sonido=звук
el número=число, номер`,
  ex: [
    ['c', 'Какая буква не читается? ___ola', 'h|j|b', 'h всегда молчит.'],
    ['c', 'Где читаем «ге»? ___', 'guerra|gente|jefe', 'gue = ге, а ge = хе.'],
    ['c', '18 = ___', 'dieciocho|diez ocho|ochenta', '16–29 пишем в одно слово.'],
    ['c', '45 = ___', 'cuarenta y cinco|cuatro y cinco|cuarentacinco', 'С 31 десятки и единицы соединяет y.'],
    ['c', 'Tengo veinti___ años.', 'ún|uno|una', 'Перед мужским словом: veintiún.'],
    ['c', 'Где знак ударения верный? ___', 'teléfono|telefóno|telefonó', 'Ударение на третьем слоге с конца, такие слова всегда со знаком.'],
    ['t', '13 = ___ (словом)', 'trece', 'once, doce, trece, catorce, quince.'],
    ['t', '70 = ___ (словом)', 'setenta', 'sesenta = 60, setenta = 70.'],
    ['t', '22 = ___ (словом)', 'veintidós', 'В одно слово и со знаком: veintidós.'],
    ['b', 'Как пишется твоя фамилия?', '¿Cómo se escribe tu apellido?', 'escribes su', '¿Cómo se escribe? = как пишется?'],
    ['b', 'Мой номер телефона', 'Mi número de teléfono', 'el del', 'número de teléfono.'],
    ['e', 'Tengo treinta *dos* libros.', 'Tengo treinta y dos libros.', 'После 30 нужна y.'],
    ['e', 'Mi hermana tiene *veinte* y tres años.', 'Mi hermana tiene veintitrés años.', '21–29 пишем в одно слово.']
  ],
  talk: [
    { q: '¿Cuál es tu número de teléfono? Puedes inventarlo.', easy: 'Di números: por ejemplo, seis, dos, siete…', start: 'Mi número es el…' },
    { q: '¿Cómo se escribe tu nombre? Deletrea, por favor.', easy: 'Di las letras de tu nombre: ka, a, eme…', start: 'Se escribe…' }
  ] },

{ title: 'Personas y profesiones', ru: 'Местоимения, род, por и para', color: '#8a6a1f', ref: 'Castro, темы 1, 5 и 24 (с. 6, 22, 110). Vocabulario A1-A2, тема 16 (с. 70).',
  grammar: [
    { t: 'Yo, tú, usted', x: 'Местоимение обычно не говорят: hablo = я говорю. <b>Usted</b> = «Вы» одному человеку, глагол как у él: usted <b>habla</b>.',
      tab: [['Один', 'Много'], ['yo', 'nosotros / nosotras'], ['tú', 'vosotros / vosotras'], ['él, ella, usted', 'ellos, ellas, ustedes']],
      ex: ['¿Usted es profesor?', 'Nosotras estudiamos Economía.', 'Yo soy ruso y ella es española.'] },
    { t: 'Por и para', x: '<b>Para</b>: цель, кому, срок. <b>Por</b>: причина, место «по», часть дня, способ связи.',
      tab: [['para', 'por'], ['цель: para trabajar', 'причина: por el frío'], ['кому: para mi madre', 'по, через: por el parque'], ['срок: para el lunes', 'часть дня: por la tarde'], ['', 'связь: por teléfono']],
      ex: ['Este regalo es para ti.', 'Paseo por el parque.', 'Hablamos por teléfono.'] },
    { t: 'Род профессий', x: '-o → <b>-a</b>, -or → <b>-ora</b>. На <b>-ista</b> и <b>-ante</b> форма одна. С профессией после ser артикль не нужен: soy médico.',
      ex: ['Mi madre es médica.', 'Soy estudiante.', 'Es una abogada muy buena.'] }
  ],
  words: `el médico=врач
la enfermera=медсестра
el abogado=адвокат
la ingeniera=инженер (женщина)
el economista=экономист
el arquitecto=архитектор
la secretaria=секретарь
el policía=полицейский
el conductor=водитель
la peluquera=парикмахер
el dependiente=продавец
el actor=актёр
la actriz=актриса
el bombero=пожарный
la oficina=офис
el hospital=больница`,
  ex: [
    ['c', 'Este regalo es ___ mi madre.', 'para|por|de por', 'Кому: para.'],
    ['c', 'Hablamos ___ teléfono.', 'por|para|en el', 'Способ связи: por teléfono.'],
    ['c', 'El trabajo es ___ el lunes.', 'para|por|al', 'Срок: para.'],
    ['c', 'Paseamos ___ el centro.', 'por|para|a', 'Гулять «по»: por.'],
    ['c', '¿Usted ___ español?', 'habla|hablas|hablo', 'usted + форма él.'],
    ['c', 'Mi hermana es ___.', 'periodista|periodisto|periodistas', '-ista одинаково для всех.'],
    ['c', 'Ana y María: ___ son españolas.', 'ellas|ellos|vosotras', 'Две женщины: ellas.'],
    ['b', 'Мой отец инженер', 'Mi padre es ingeniero', 'un está', 'Профессия без артикля.'],
    ['b', 'Я учусь, чтобы работать в банке', 'Estudio para trabajar en un banco', 'por trabajo', 'Цель: para + инфинитив.'],
    ['t', 'Vosotros ___ mucho. (trabajar)', 'trabajáis', 'vosotros + -ar → -áis.'],
    ['t', 'Мой папа actor, а мама ___.', 'actriz', 'actor → actriz.'],
    ['e', 'Soy *un* médico.', 'Soy médico.', 'После ser профессия без артикля.'],
    ['e', 'Trabajo *para* la mañana.', 'Trabajo por la mañana.', 'Часть дня: por la mañana.']
  ],
  talk: [
    { q: '¿En qué trabajan tus padres?', easy: '¿Tu padre es médico, profesor, ingeniero? ¿Y tu madre?', start: 'Mi padre es… y mi madre…' },
    { q: '¿Qué profesión te gusta y por qué?', easy: '¿Quieres ser economista, actor, médico…?', start: 'Quiero ser… porque…' }
  ] },

{ title: 'Ser y estar', ru: 'Два глагола «быть»', color: '#3f7a5a', ref: 'Castro, темы 2, 6 и 7 (с. 10, 26, 32).',
  grammar: [
    { t: 'Ser: кто и какой', x: '<b>Ser</b> говорит о том, что постоянно: имя, профессия, откуда, характер, материал, время.',
      tab: [['Что', 'Пример'], ['кто', 'Es mi hermano.'], ['откуда', 'Soy de Fergana.'], ['какой', 'Es muy alta.'], ['время', 'Son las dos.']],
      ex: ['Mi hermano es programador.', 'La mesa es de madera.', 'Hoy es jueves.'] },
    { t: 'Estar: где и как сейчас', x: '<b>Estar</b> говорит о месте и о состоянии: где лежит, как себя чувствует, открыто или закрыто.',
      tab: [['Что', 'Пример'], ['где', 'Estoy en casa.'], ['состояние', 'Está cansado.'], ['настроение', 'Estamos contentos.'], ['результат', 'La tienda está cerrada.']],
      ex: ['¿Dónde está el libro?', 'Hoy estoy muy cansado.', 'La puerta está abierta.'] },
    { t: 'Одно слово, два смысла', x: 'С некоторыми словами смысл меняется. «Быть» с возрастом, голодом и холодом: <b>tener</b>.',
      tab: [['ser', 'estar'], ['es aburrido: скучный', 'está aburrido: ему скучно'], ['es listo: умный', 'está listo: готов'], ['es malo: плохой', 'está malo: болеет'], ['es verde: зелёный', 'está verde: незрелый']],
      ex: ['La película es aburrida.', 'Estoy aburrido en casa.', 'Tengo hambre y tengo frío.'] }
  ],
  words: `cansado=уставший
contento=довольный
triste=грустный
enfermo=больной
enfadado=сердитый
nervioso=нервный
ocupado=занятый
abierto=открытый
cerrado=закрытый
listo=умный или готовый
tener hambre=быть голодным
tener sed=хотеть пить
tener frío=мёрзнуть
tener sueño=хотеть спать
tener miedo=бояться
tener prisa=спешить`,
  ex: [
    ['c', 'Hoy ___ muy cansado.', 'estoy|soy|tengo', 'Состояние сейчас: estar.'],
    ['c', 'Mi madre ___ profesora.', 'es|está|tiene', 'Профессия: ser.'],
    ['c', '¿Dónde ___ mis llaves?', 'están|son|hay', 'Где: estar.'],
    ['c', 'La farmacia ___ cerrada.', 'está|es|tiene', 'Открыто или закрыто: estar.'],
    ['c', '¡Qué película! ___ muy aburrida.', 'Es|Está|Tiene', 'Скучная сама по себе: ser.'],
    ['c', '___ hambre, ¿comemos?', 'Tengo|Estoy|Soy', 'Голод «имеют»: tener hambre.'],
    ['c', 'Hoy ___ jueves.', 'es|está|hace', 'Дни и время: ser.'],
    ['b', 'Мы дома, и мы довольны', 'Estamos en casa y estamos contentos', 'somos la', 'Место и состояние: estar.'],
    ['b', 'Мой брат высокий и умный', 'Mi hermano es alto e inteligente', 'está y', 'Перед звуком «и» союз y меняется на e.'],
    ['t', 'Nosotros ___ de Uzbekistán. (ser)', 'somos', 'Откуда: ser de.'],
    ['t', 'Mis amigos ___ en el parque. (estar)', 'están', 'ellos → están.'],
    ['e', '*Soy* en la universidad.', 'Estoy en la universidad.', 'Где я нахожусь: estar.'],
    ['e', '*Estoy* frío, cierra la ventana.', 'Tengo frío, cierra la ventana.', '«Мне холодно» = tengo frío.']
  ],
  talk: [
    { q: '¿Cómo estás hoy y dónde estás?', easy: '¿Estás bien, cansado, contento? ¿Estás en casa o en la universidad?', start: 'Hoy estoy… Estoy en…' },
    { q: '¿Cómo eres tú?', easy: '¿Eres alto, tranquilo, divertido, serio?', start: 'Soy…' }
  ] },

{ title: '¿Qué hay en el aula?', ru: 'Hay и está, вопросы, место', color: '#0f5d78', ref: 'Castro, темы 3, 21 и 34 (с. 14, 98, 154). Vocabulario A1-A2, темы 7 и 8 (с. 34, 38).',
  grammar: [
    { t: 'Hay и está ещё раз', x: 'Говорим о предмете впервые: <b>hay un</b> libro. Предмет уже известен: <b>el</b> libro <b>está</b> aquí. Hay не меняется: hay uno, hay diez.',
      tab: [['hay +', 'está / están +'], ['un, una', 'el, la, los, las'], ['dos, tres…', 'mi, tu, su'], ['muchos, pocos', 'имя: Ana, Madrid'], ['ничего: hay pan', '']],
      ex: ['En el aula hay veinte sillas.', 'La pizarra está en la pared.', '¿Hay café?'] },
    { t: 'Где предмет', x: 'Предлог места + <b>de</b>. Не забывай: de + el = <b>del</b>.',
      tab: [['Испанский', 'Русский'], ['encima de / en', 'на'], ['debajo de', 'под'], ['dentro de', 'внутри'], ['delante de', 'перед'], ['detrás de', 'за'], ['entre… y…', 'между'], ['a la derecha de', 'справа от']],
      ex: ['El gato está debajo de la mesa.', 'La mochila está detrás de la puerta.', 'Estoy entre Ana y Luis.'] },
    { t: 'Вопросительные слова', x: 'Всегда со знаком ударения. <b>¿Qué?</b> + существительное, <b>¿Cuál?</b> + es или глагол.',
      tab: [['Испанский', 'Русский'], ['¿quién?', 'кто'], ['¿dónde?', 'где'], ['¿adónde?', 'куда'], ['¿cuándo?', 'когда'], ['¿cómo?', 'как, какой'], ['¿cuánto/a/os/as?', 'сколько'], ['¿por qué?', 'почему']],
      ex: ['¿Quién es tu profesor?', '¿Cuántas personas hay?', '¿Cuál es tu libro?'] }
  ],
  words: `encima=сверху
debajo=снизу, под
dentro=внутри
fuera=снаружи
delante=впереди, перед
detrás=сзади, за
la ventana=окно
la puerta=дверь
la pared=стена
el suelo=пол
la lámpara=лампа
el armario=шкаф
la cama=кровать
la nube=облако
la nieve=снег
la lluvia=дождь`,
  ex: [
    ['c', 'En la mesa ___ tres libros.', 'hay|están|son', 'С числами: hay.'],
    ['c', 'Los libros ___ en la mesa.', 'están|hay|son', 'С артиклем los: están.'],
    ['c', '¿___ estudiantes hay en tu clase?', 'Cuántos|Cuánto|Cuántas personas', 'estudiantes: множественное → cuántos.'],
    ['c', 'El gato está debajo ___ sofá.', 'del|de|al', 'de + el = del.'],
    ['c', '¿___ es tu cantante favorito?', 'Quién|Qué|Dónde', 'Человек: quién.'],
    ['c', '¿___ es tu número de teléfono?', 'Cuál|Qué|Cuánto', 'cuál + es.'],
    ['c', 'Hay ___ sillas en el aula.', 'muchas|muy|mucho', 'sillas: женское множественное.'],
    ['b', 'Рюкзак находится за дверью', 'La mochila está detrás de la puerta', 'hay del', 'detrás de = за.'],
    ['b', 'В моей комнате есть кровать и стол', 'En mi habitación hay una cama y una mesa', 'está la', 'Впервые: hay una.'],
    ['t', '¿___ vas? — A la universidad. (куда)', 'adónde|a dónde', 'Куда: ¿adónde?'],
    ['t', 'La lámpara está ___ de la mesa. (на, сверху)', 'encima', 'encima de = на.'],
    ['e', 'En el aula *está* una pizarra.', 'En el aula hay una pizarra.', 'С una: hay.'],
    ['e', '¿*Qué* es tu nombre?', '¿Cuál es tu nombre?', 'Перед es с выбором из известного: cuál.']
  ],
  talk: [
    { q: '¿Qué hay en tu habitación y dónde está cada cosa?', easy: '¿Hay una cama, una mesa? ¿La mesa está al lado de la ventana?', start: 'En mi habitación hay… La mesa está…' },
    { q: '¿Qué hay en tu aula de español?', easy: '¿Cuántas sillas hay? ¿Hay una pizarra, un ordenador?', start: 'En el aula hay…' }
  ] },

{ title: 'Vamos de compras', ru: 'Большие числа, порядок, надо', color: '#a52a72', ref: 'Castro, темы 9, 12 и 27 (с. 40, 56, 122). Vocabulario A1-A2, темы 30 и 31 (с. 122, 126).',
  grammar: [
    { t: 'Числа от 100', x: 'Ровно 100: <b>cien</b>, дальше <b>ciento</b>: ciento veinte. Сотни меняют род: doscient<b>as</b> personas. <b>mil</b> без un.',
      tab: [['Число', 'Испанский'], ['100', 'cien'], ['101', 'ciento uno'], ['500', 'quinientos'], ['700', 'setecientos'], ['900', 'novecientos'], ['1000', 'mil'], ['2026', 'dos mil veintiséis']],
      ex: ['Cuesta ciento veinte euros.', 'Hay quinientas personas.', 'Estamos en dos mil veintiséis.'] },
    { t: 'Первый, второй, третий', x: 'Меняются как прилагательные: segund<b>o</b>, segund<b>a</b>. Перед мужским словом коротко: <b>primer</b> piso, <b>tercer</b> piso.',
      tab: [['№', 'Испанский'], ['1', 'primero / primera'], ['2', 'segundo / segunda'], ['3', 'tercero / tercera'], ['4', 'cuarto'], ['5', 'quinto'], ['6', 'sexto'], ['7', 'séptimo'], ['8', 'octavo'], ['9', 'noveno'], ['10', 'décimo']],
      ex: ['Vivo en el tercer piso.', 'Es la primera calle a la derecha.'] },
    { t: 'Надо: tener que, hay que', x: '<b>Tengo que</b> = лично я должен. <b>Hay que</b> = надо всем, безлично. После них инфинитив.',
      ex: ['Tengo que comprar un abrigo.', 'Hay que estudiar todos los días.', 'No hay que pagar.'] },
    { t: 'Этот, тот', x: 'Рядом: <b>este</b>. Чуть дальше: <b>ese</b>. Далеко: <b>aquel</b>.',
      tab: [['', 'он', 'она', 'они', 'они (ж.)'], ['тут', 'este', 'esta', 'estos', 'estas'], ['там', 'ese', 'esa', 'esos', 'esas'], ['далеко', 'aquel', 'aquella', 'aquellos', 'aquellas']],
      ex: ['¿Cuánto cuesta ese abrigo?', 'Aquella tienda es muy cara.'] }
  ],
  words: `el abrigo=пальто
la camisa=рубашка
los vaqueros=джинсы
los calcetines=носки
las botas=сапоги
las zapatillas=кроссовки
la bufanda=шарф
el gorro=шапка
los guantes=перчатки
el traje=костюм
la corbata=галстук
el cinturón=ремень
el bolso=сумка
la talla=размер
el precio=цена
el probador=примерочная`,
  ex: [
    ['c', 'Cuesta ___ veinte euros.', 'ciento|cien|cientos', '100 + ещё что-то: ciento.'],
    ['c', 'Hay ___ personas en la fiesta.', 'doscientas|doscientos|dos cien', 'personas женского рода.'],
    ['c', 'Vivo en el ___ piso.', 'tercer|tercero|tercera', 'Перед мужским словом: tercer.'],
    ['c', 'Es la ___ calle a la izquierda.', 'segunda|segundo|dos', 'calle женского рода.'],
    ['c', '___ que comer fruta todos los días. (всем)', 'Hay|Tengo|Es', 'Безлично: hay que.'],
    ['c', '¿Cuánto cuestan ___ botas de allí?', 'esas|esos|esa', 'botas: женское множественное.'],
    ['c', '¿Qué ___ tiene? — La 42.', 'talla|precio|color', 'talla = размер одежды.'],
    ['b', 'Я должен купить тёплое пальто', 'Tengo que comprar un abrigo caliente', 'hay de', 'Лично я: tengo que.'],
    ['b', 'Где находится примерочная?', '¿Dónde está el probador?', 'hay la', 'С el: está.'],
    ['t', '700 = ___ (словом)', 'setecientos|setecientas', 'Не sietecientos, а setecientos.'],
    ['t', '5-й этаж: el ___ piso.', 'quinto', 'cuarto, quinto, sexto.'],
    ['e', 'Vivo en el *primero* piso.', 'Vivo en el primer piso.', 'Перед мужским словом: primer.'],
    ['e', 'Cuesta *un* mil euros.', 'Cuesta mil euros.', 'mil без un.']
  ],
  talk: [
    { q: '¿Qué ropa llevas en invierno?', easy: 'Hace frío: ¿llevas abrigo, gorro, botas?', start: 'En invierno llevo…' },
    { q: '¿Qué tienes que hacer esta semana?', easy: '¿Tienes que estudiar, comprar algo, trabajar?', start: 'Esta semana tengo que…' }
  ] },

{ title: 'Planes y personas', ru: 'Ir a, внешность, цвета', color: '#7c3d16', ref: 'Castro, темы 10 и 16 (с. 46, 74). Vocabulario A1-A2, тема 14 (с. 62).',
  grammar: [
    { t: 'Ir: иду и собираюсь', x: '<b>ir a</b> + место: voy a casa. <b>ir a</b> + инфинитив: план. <b>ir en</b> + транспорт, но <b>a pie</b>.',
      tab: [['', 'ir', 'план'], ['yo', 'voy', 'a estudiar'], ['tú', 'vas', 'a comer'], ['él / ella', 'va', 'a salir'], ['nosotros', 'vamos', 'a viajar'], ['vosotros', 'vais', 'a bailar'], ['ellos', 'van', 'a dormir']],
      ex: ['Mañana voy a estudiar.', 'Voy a la universidad en metro.', 'Vamos a pie.'] },
    { t: 'Описать человека', x: '<b>Es</b>: рост, фигура, характер. <b>Tiene</b>: глаза, волосы. <b>Lleva</b>: очки, бороду, одежду.',
      tab: [['es', 'tiene', 'lleva'], ['alto, bajo', 'los ojos azules', 'gafas'], ['joven, mayor', 'el pelo largo', 'barba, bigote'], ['guapo, feo', 'el pelo rizado', 'una camisa blanca']],
      ex: ['Es alto y moreno.', 'Tiene el pelo corto y rizado.', 'Lleva gafas y barba.'] },
    { t: 'Цвета', x: 'На <b>-o</b> меняются по роду: rojo, roja. На <b>-e</b> и согласную только число: verde<b>s</b>, azul<b>es</b>. rosa и naranja обычно не меняют род.',
      ex: ['Una falda negra y unos zapatos marrones.', 'Tiene los ojos verdes.', 'Mi color favorito es el azul.'] }
  ],
  words: `amarillo=жёлтый
marrón=коричневый
gris=серый
naranja=оранжевый
rosa=розовый
el pelo=волосы
largo=длинный
corto=короткий
rizado=кудрявый
liso=прямой (о волосах)
los ojos=глаза
las gafas=очки
la barba=борода
el bigote=усы
joven=молодой
bajo=низкий, невысокий`,
  ex: [
    ['c', 'Mañana ___ a visitar a mis abuelos.', 'voy|voy de|soy', 'План: voy a + инфинитив.'],
    ['c', 'Voy al trabajo ___ autobús.', 'en|a|con', 'Транспорт: en.'],
    ['c', 'Voy a la escuela ___ pie.', 'a|en|de', 'Пешком: a pie.'],
    ['c', 'Mi padre ___ barba.', 'lleva|es|está', 'Борода, очки: lleva.'],
    ['c', 'Lucía ___ el pelo largo.', 'tiene|es|está', 'Волосы, глаза: tiene.'],
    ['c', 'Tiene los ojos ___.', 'azules|azul|azulos', 'azul → azules.'],
    ['c', 'Quiero unas botas ___.', 'marrones|marrón|marronas', 'marrón → marrones, знак уходит.'],
    ['b', 'Мы собираемся путешествовать летом', 'Vamos a viajar en verano|En verano vamos a viajar', 'viajamos el', 'vamos a + инфинитив.'],
    ['b', 'У неё короткие и прямые волосы', 'Tiene el pelo corto y liso', 'es los', 'el pelo в испанском единственное.'],
    ['t', '¿Qué ___ a hacer tú mañana? (ir)', 'vas', 'tú → vas.'],
    ['t', 'La camisa es ___. (amarillo)', 'amarilla', 'camisa женского рода.'],
    ['e', 'Mañana voy *estudiar* español.', 'Mañana voy a estudiar español.', 'Не теряй a: voy a estudiar.'],
    ['e', 'Mi amigo *es* los ojos negros.', 'Mi amigo tiene los ojos negros.', 'Глаза: tiene.']
  ],
  talk: [
    { q: '¿Qué vas a hacer mañana?', easy: '¿Vas a estudiar, a salir, a descansar?', start: 'Mañana voy a…' },
    { q: 'Describe a una persona de tu familia.', easy: '¿Es alto o bajo? ¿Cómo tiene el pelo? ¿Lleva gafas?', start: 'Mi hermano es… Tiene… Lleva…' }
  ] },

{ title: 'Gustos y familia', ru: 'Gustar, encantar, «мой» и «твой»', color: '#a83a55', ref: 'Castro, темы 4, 11 и 20 (с. 18, 52, 94). Vocabulario A1-A2, тема 13 (с. 58).',
  grammar: [
    { t: 'Глаголы как gustar', x: 'Так же работают <b>encantar</b> (обожать), <b>interesar</b> (интересовать), <b>doler</b> (болеть). С encantar не говорят mucho.',
      tab: [['Кому', 'Один', 'Много'], ['me', 'encanta el cine', 'encantan los perros'], ['te', 'interesa la historia', 'interesan los idiomas'], ['le', 'duele la cabeza', 'duelen los pies']],
      ex: ['Me encanta la música.', 'Me interesan los idiomas.', 'Me duele la cabeza.'] },
    { t: 'Мой: перед словом', x: 'mi, tu, su меняют только число. <b>nuestro</b> и <b>vuestro</b> ещё и род.',
      tab: [['один', 'много'], ['mi', 'mis'], ['tu', 'tus'], ['su', 'sus'], ['nuestro / nuestra', 'nuestros / nuestras'], ['vuestro / vuestra', 'vuestros / vuestras']],
      ex: ['Nuestra casa es pequeña.', 'Sus hijos viven en Madrid.'] },
    { t: 'Мой: без слова или после него', x: 'Полная форма стоит после ser или после существительного: el libro es <b>mío</b>, un amigo <b>mío</b>. С артиклем заменяет слово: <b>el mío</b>.',
      tab: [['он', 'она'], ['mío', 'mía'], ['tuyo', 'tuya'], ['suyo', 'suya'], ['nuestro', 'nuestra'], ['vuestro', 'vuestra']],
      ex: ['Este libro es mío.', '¿Es tuya esta mochila?', 'Mi coche es rojo y el tuyo es azul.'] }
  ],
  words: `el tío=дядя
la tía=тётя
el primo=двоюродный брат
la prima=двоюродная сестра
el sobrino=племянник
los padres=родители
los abuelos=бабушка и дедушка
el nieto=внук
el novio=парень, жених
soltero=холостой
casado=женатый
encantar=обожать, очень нравиться
interesar=интересовать
doler=болеть
la cabeza=голова
la canción=песня`,
  ex: [
    ['c', 'Me ___ los idiomas.', 'interesan|interesa|intereso', 'idiomas много → interesan.'],
    ['c', 'Me ___ la cabeza.', 'duele|duelen|duelo', 'Голова одна: duele.'],
    ['c', '___ casa es grande. (наш)', 'Nuestra|Nuestro|Nuestros', 'casa женского рода.'],
    ['c', 'Este móvil es ___. (мой)', 'mío|mi|mía', 'После ser: mío.'],
    ['c', 'Es una amiga ___. (моя)', 'mía|mi|mío', 'После существительного полная форма.'],
    ['c', 'El hermano de mi madre es mi ___.', 'tío|primo|abuelo', 'Брат мамы: tío.'],
    ['c', 'Me encanta el fútbol. — A mí ___.', 'también|tampoco|mucho', 'Согласен с «да»: también.'],
    ['b', 'Мои двоюродные братья живут в Самарканде', 'Mis primos viven en Samarcanda', 'mi vive', 'primos много → mis, viven.'],
    ['b', 'Этот рюкзак твой?', '¿Esta mochila es tuya?|¿Es tuya esta mochila?', 'tu este', 'После ser: tuya.'],
    ['t', 'A mis padres ___ encanta viajar.', 'les', 'a ellos → les.'],
    ['t', 'La hija de mi tía es mi ___.', 'prima', 'primo, prima.'],
    ['e', 'Me encanta *mucho* el café.', 'Me encanta el café.', 'encantar уже значит «очень».'],
    ['e', 'Este libro es *mi*.', 'Este libro es mío.', 'Без существительного: mío.']
  ],
  talk: [
    { q: '¿Qué te encanta hacer con tu familia?', easy: '¿Comer juntos, viajar, ver películas?', start: 'Me encanta… con mi familia.' },
    { q: '¿Tienes tíos y primos? ¿Cómo son?', easy: '¿Cuántos primos tienes? ¿Son simpáticos?', start: 'Tengo… tíos y… primos.' }
  ] },

{ title: 'Hábitos y fechas', ru: 'Дни, месяцы, время, рутина', color: '#9a6d00', ref: 'Castro, тема 8 (с. 36). Vocabulario A1-A2, темы 5, 6 и 12 (с. 26, 30, 54).',
  grammar: [
    { t: 'Дата и месяц', x: 'Месяцы и дни пишем с маленькой буквы. Дата: <b>el</b> 5 <b>de</b> mayo <b>de</b> 2026. «В понедельник» = <b>el</b> lunes, «по понедельникам» = <b>los</b> lunes. «В мае» = <b>en</b> mayo.',
      ex: ['Mi cumpleaños es el cinco de mayo.', 'Los lunes tengo clase de español.', 'En enero hace frío.'] },
    { t: 'Возвратный глагол с инфинитивом', x: 'Частица меняется по лицу и приклеивается к инфинитиву или стоит впереди: tengo que levantar<b>me</b> = <b>me</b> tengo que levantar.',
      ex: ['Voy a ducharme.', 'Quiero acostarme pronto.', '¿A qué hora te vas a levantar?'] },
    { t: 'De… a…, desde… hasta…', x: '«С девяти до двух»: <b>de</b> nueve <b>a</b> dos или <b>desde las</b> nueve <b>hasta las</b> dos.',
      ex: ['Trabajo de nueve a dos.', 'Tengo clase desde las ocho hasta la una.'] }
  ],
  words: `enero=январь
febrero=февраль
marzo=март
abril=апрель
mayo=май
junio=июнь
julio=июль
agosto=август
septiembre=сентябрь
octubre=октябрь
noviembre=ноябрь
diciembre=декабрь
el cumpleaños=день рождения
despertarse=просыпаться
lavarse los dientes=чистить зубы
temprano=рано`,
  ex: [
    ['c', 'Mi cumpleaños es ___ 5 de mayo.', 'el|en|a', 'Дата с артиклем el.'],
    ['c', '___ agosto voy a la playa.', 'En|El|A', 'Месяц: en.'],
    ['c', '___ viernes salgo con mis amigos. (каждую пятницу)', 'Los|En|Las', 'По пятницам: los viernes.'],
    ['c', 'Quiero ___ temprano.', 'levantarme|levantarse|me levanto', 'Я → -me в конце инфинитива.'],
    ['c', 'Trabajo ___ nueve a dos.', 'de|desde las|en', 'de… a… без артикля.'],
    ['c', 'Después de junio viene ___.', 'julio|mayo|agosto', 'junio, julio, agosto.'],
    ['c', 'Mi hermano ___ a las seis.', 'se despierta|despierta se|se despertar', 'se перед глаголом, e → ie.'],
    ['b', 'По субботам я встаю поздно', 'Los sábados me levanto tarde|Me levanto tarde los sábados', 'en el', 'По субботам: los sábados.'],
    ['b', 'Мы должны лечь рано', 'Tenemos que acostarnos temprano', 'acostarse nos', 'nosotros → -nos.'],
    ['t', 'Nosotros ___ duchamos por la mañana.', 'nos', 'nosotros → nos.'],
    ['t', 'Las clases son desde las ocho ___ la una. (до)', 'hasta', 'desde… hasta…'],
    ['e', '*En* lunes tengo examen.', 'El lunes tengo examen.', 'С днями недели: el, без en.'],
    ['e', 'Tengo que *levantarse* a las seis.', 'Tengo que levantarme a las seis.', 'Я → levantarme.']
  ],
  talk: [
    { q: '¿Cuándo es tu cumpleaños y qué haces ese día?', easy: '¿En qué mes: enero, mayo, octubre? ¿Hay fiesta?', start: 'Mi cumpleaños es el… de…' },
    { q: '¿Qué días tienes clase y a qué hora?', easy: '¿Los lunes? ¿De ocho a una?', start: 'Tengo clase los…' }
  ] },

{ title: 'Frutas y verduras', ru: 'Продукты, количество, привычки', color: '#55702a', ref: 'Vocabulario A1-A2, темы 21 и 22 (с. 90, 94). Tejiendo el español, «Vamos al mercado».',
  grammar: [
    { t: 'Сколько: un kilo de…', x: 'После меры всегда <b>de</b> без артикля: un kilo <b>de</b> tomates.',
      tab: [['Мера', 'Пример'], ['un kilo de', 'patatas'], ['medio kilo de', 'fresas'], ['un litro de', 'leche'], ['una botella de', 'agua'], ['una docena de', 'huevos'], ['un poco de', 'sal']],
      ex: ['Quiero un kilo de tomates.', 'Una botella de agua, por favor.', 'Medio kilo de fresas.'] },
    { t: 'На рынке', x: 'Цена: <b>¿Cuánto cuesta?</b> про один, <b>¿Cuánto cuestan?</b> про много. В конце: <b>¿Cuánto es?</b> medio и otro без un.',
      ex: ['¿Cuánto cuestan las naranjas?', 'Póngame un kilo, por favor.', '¿Algo más? — No, nada más.'] },
    { t: 'Soler: обычно делаю', x: '<b>soler</b> + инфинитив = обычно. Корень o → ue.',
      tab: [['', 'soler'], ['yo', 'suelo'], ['tú', 'sueles'], ['él / ella', 'suele'], ['nosotros', 'solemos'], ['vosotros', 'soléis'], ['ellos', 'suelen']],
      ex: ['Suelo comer fruta por la mañana.', 'En España suelen cenar tarde.'] }
  ],
  words: `la manzana=яблоко
el plátano=банан
la naranja=апельсин
la fresa=клубника
la uva=виноград
el limón=лимон
la sandía=арбуз
el tomate=помидор
el pepino=огурец
la cebolla=лук
la zanahoria=морковь
el pimiento=перец (овощ)
la lechuga=листовой салат
el ajo=чеснок
el aceite=растительное масло
el azúcar=сахар`,
  ex: [
    ['c', 'Quiero un kilo ___ manzanas.', 'de|de las|con', 'Мера + de, без артикля.'],
    ['c', '¿Cuánto ___ las fresas?', 'cuestan|cuesta|cuánto', 'fresas много → cuestan.'],
    ['c', 'Póngame ___ kilo de uvas.', 'medio|un medio|media', 'medio без un.'],
    ['c', 'Yo ___ desayunar fruta.', 'suelo|soy|suele', 'yo → suelo.'],
    ['c', '¿Cuál es una verdura? ___', 'la lechuga|la sandía|el plátano', 'Остальные фрукты.'],
    ['c', 'Una docena de ___.', 'huevos|leche|agua', 'docena = 12 штук.'],
    ['c', '¿Quieres ___ café? (ещё один)', 'otro|un otro|otra', 'otro без un.'],
    ['b', 'Бутылку воды, пожалуйста', 'Una botella de agua, por favor', 'la del', 'botella de agua.'],
    ['b', 'Обычно мы ужинаем в девять', 'Solemos cenar a las nueve', 'suelen cenamos', 'soler + инфинитив.'],
    ['t', 'Un ___ de leche. (литр)', 'litro', 'un litro de leche.'],
    ['t', 'En España ___ comer a las dos. (soler, ellos)', 'suelen', 'o → ue: suelen.'],
    ['e', 'Un kilo de *los* tomates, por favor.', 'Un kilo de tomates, por favor.', 'После меры без артикля.'],
    ['e', '¿Cuánto *cuesta* los limones?', '¿Cuánto cuestan los limones?', 'limones много → cuestan.']
  ],
  talk: [
    { q: 'Estás en el mercado. ¿Qué compras?', easy: '¿Tomates, manzanas, cebollas? ¿Cuántos kilos?', start: 'Quiero un kilo de…' },
    { q: '¿Qué sueles comer durante la semana?', easy: '¿Comes carne, pescado, verduras? ¿Cuándo?', start: 'Suelo comer…' }
  ] },

{ title: 'Llevar, traer y se', ru: 'Блюда, «нести», безличное se', color: '#0f5d78', ref: 'Tejiendo el español, «De bares y restaurantes». Vocabulario A1-A2, тема 24 (с. 102). Spanish Grammar, 14.5 (с. 168).',
  grammar: [
    { t: 'Llevar или traer', x: 'Смотри, где говорящий. <b>Traer</b>: сюда, ко мне. <b>Llevar</b>: отсюда, туда.',
      tab: [['traer: сюда', 'llevar: туда'], ['¿Me traes un vaso de agua?', 'Llevo el libro a la biblioteca.'], ['Traigo pan a casa. (я дома)', 'Te llevo al aeropuerto.']],
      ex: ['¿Me trae la carta, por favor?', 'Llevo a mi hermana al colegio.', 'Mañana traigo mis fotos a clase.'] },
    { t: 'Ещё три смысла llevar', x: '<b>Носить</b> одежду, <b>состоять из</b> (о блюде), <b>заниматься чем-то уже сколько-то</b> времени.',
      ex: ['Lleva una chaqueta roja.', 'La paella lleva arroz.', 'Llevo dos años en Tashkent.'] },
    { t: 'Безличное se', x: 'Когда неважно, кто делает. Один предмет или инфинитив: глагол в единственном. Много предметов: во множественном.',
      tab: [['Испанский', 'Русский'], ['Se habla español.', 'Говорят по-испански.'], ['Se venden pisos.', 'Продаются квартиры.'], ['No se puede fumar.', 'Нельзя курить.'], ['Aquí se vive bien.', 'Здесь хорошо живётся.']],
      ex: ['En Perú se hablan varias lenguas.', 'Aquí se come muy bien.', 'No se puede entrar.'] }
  ],
  words: `el vaso=стакан
la taza=чашка
el plato=тарелка, блюдо
el tenedor=вилка
la cuchara=ложка
el cuchillo=нож
la carta=меню
la propina=чаевые
frito=жареный
asado=запечённый
cocido=варёный
dulce=сладкий
salado=солёный
picante=острый
la tortilla=испанский омлет
el gazpacho=холодный томатный суп`,
  ex: [
    ['c', 'Camarero, ¿me ___ un tenedor, por favor?', 'trae|lleva|va', 'Ко мне: traer.'],
    ['c', 'Esta tarde ___ el libro a la biblioteca.', 'llevo|traigo|traes', 'Туда: llevar.'],
    ['c', '¿Qué ___ la tortilla? — Huevos y patatas.', 'lleva|trae|come', 'Состав блюда: llevar.'],
    ['c', 'En México se ___ español.', 'habla|hablan|hablar', 'Один язык: se habla.'],
    ['c', 'Aquí se ___ zapatos.', 'venden|vende|vender', 'zapatos много: se venden.'],
    ['c', 'En el hospital no se ___ fumar.', 'puede|pueden|poder', 'Перед инфинитивом: se puede.'],
    ['c', '___ tres años en esta ciudad.', 'Llevo|Traigo|Estoy', 'llevar + срок = уже столько времени.'],
    ['b', 'Здесь очень хорошо едят', 'Aquí se come muy bien', 'comen es', 'Безлично: se come.'],
    ['b', 'Ты принесёшь мне стакан воды?', '¿Me traes un vaso de agua?', 'llevas yo', 'Ко мне: traer.'],
    ['t', 'Yo siempre ___ mi portátil a clase. (traer, говорю в классе)', 'traigo', 'yo → traigo.'],
    ['t', 'Con la sopa uso la ___. (ложка)', 'cuchara', 'cuchara = ложка.'],
    ['e', 'En España se *come* muchas naranjas.', 'En España se comen muchas naranjas.', 'naranjas много: se comen.'],
    ['e', 'Mi amiga *trae* gafas negras hoy y le quedan bien.', 'Mi amiga lleva gafas negras hoy y le quedan bien.', 'Носить на себе: llevar.']
  ],
  talk: [
    { q: '¿Qué se come en tu país?', easy: '¿Se come mucha carne? ¿Se bebe té?', start: 'En mi país se come…' },
    { q: 'Explica un plato: ¿qué lleva y cómo es?', easy: 'Por ejemplo, el plov: ¿lleva arroz?, ¿es salado o picante?', start: 'El plov lleva…' }
  ] },

{ title: 'Lo, la, le', ru: 'Заменяем слова: кого и кому', color: '#a52a72', ref: 'Castro, тема 28 (с. 126). Spanish Grammar, 8.2 и 8.5 (с. 74, 80).',
  grammar: [
    { t: 'Кого? что? lo, la, los, las', x: 'Прямое дополнение. Предмет уже назван, поэтому меняем его на короткое слово <b>перед</b> глаголом.',
      tab: [['Кого?', 'Местоимение'], ['меня', 'me'], ['тебя', 'te'], ['его, её', 'lo, la'], ['нас', 'nos'], ['вас', 'os'], ['их', 'los, las']],
      ex: ['¿El libro? Lo leo ahora.', '¿Conoces a Ana? — Sí, la conozco.', 'Te espero en el metro.'] },
    { t: 'Кому? le, les', x: 'Косвенное дополнение. Отличается только третье лицо: <b>le</b> (ему, ей), <b>les</b> (им). Часто говорят дважды: <b>le</b> doy el libro <b>a Ana</b>.',
      ex: ['Le escribo a mi madre.', 'Les compro un regalo a mis padres.', '¿Me das tu número?'] },
    { t: 'Куда ставить', x: 'Перед спрягаемым глаголом или в конце инфинитива: <b>lo</b> quiero ver = quiero ver<b>lo</b>. Если встретились le и lo, то le → <b>se</b>: <b>se lo</b> doy.',
      ex: ['Quiero comprarlo.', 'No lo sé.', '¿El regalo? Se lo doy mañana.'] }
  ],
  words: `dar=давать
regalar=дарить
mandar=отправлять
explicar=объяснять
preguntar=спрашивать
contestar=отвечать
ayudar=помогать
esperar=ждать
llamar=звонить, звать
buscar=искать
encontrar=находить
invitar=приглашать
el regalo=подарок
el mensaje=сообщение
la pregunta=вопрос
la respuesta=ответ`,
  ex: [
    ['c', '¿El pan? ___ compro yo.', 'Lo|La|Le', 'el pan → lo.'],
    ['c', '¿Las llaves? No ___ encuentro.', 'las|los|les', 'las llaves → las.'],
    ['c', '___ escribo un mensaje a mi padre.', 'Le|Lo|La', 'Кому: le.'],
    ['c', '___ regalo flores a mis abuelas.', 'Les|Las|Le', 'Кому, им: les.'],
    ['c', '¿Conoces a Marta? — Sí, ___ conozco.', 'la|le|lo', 'Кого, её: la.'],
    ['c', 'Este vestido es bonito, quiero ___.', 'comprarlo|lo comprar|comprarle', 'К инфинитиву приклеиваем: comprarlo.'],
    ['c', '¿El libro a Juan? Sí, ___ lo doy.', 'se|le|la', 'le + lo → se lo.'],
    ['b', 'Я тебя жду', 'Te espero', 'yo tú', 'te перед глаголом.'],
    ['b', 'Мы её не знаем', 'No la conocemos', 'le ella', 'no + la + глагол.'],
    ['t', '¿Los deberes? ___ hago por la noche.', 'los', 'los deberes → los.'],
    ['t', 'El profesor ___ explica la gramática a nosotros.', 'nos', 'Нам: nos.'],
    ['e', '¿La película? *Lo* veo hoy.', '¿La película? La veo hoy.', 'la película → la.'],
    ['e', '*Lo* doy el libro a mi amigo.', 'Le doy el libro a mi amigo.', 'Кому: le.']
  ],
  talk: [
    { q: '¿Qué les regalas a tus padres en su cumpleaños?', easy: '¿Flores, un libro, ropa? ¿A tu madre? ¿A tu padre?', start: 'A mi madre le regalo…' },
    { q: '¿Usas mucho el móvil? ¿Para qué lo usas?', easy: '¿Llamas, escribes mensajes, ves vídeos?', start: 'Sí, lo uso para…' }
  ] },

{ title: 'Por la ciudad', ru: 'Транспорт, услуги, предлоги', color: '#3f7a5a', ref: 'Castro, тема 23 (с. 104). Vocabulario A1-A2, темы 32 и 33 (с. 130, 134).',
  grammar: [
    { t: 'A, de, en, con, desde, hasta', x: 'Шесть предлогов, без которых не обойтись. После глаголов движения ставим <b>a</b>, а не en.',
      tab: [['Предлог', 'Когда', 'Пример'], ['a', 'куда', 'Voy a Madrid.'], ['de', 'откуда, чей', 'Vengo de casa.'], ['en', 'где, на чём', 'Vivo en Tashkent.'], ['con', 'с кем', 'Voy con Ana.'], ['desde', 'начиная от', 'desde mi casa'], ['hasta', 'до', 'hasta el parque']],
      ex: ['Voy desde mi casa hasta el centro.', 'Vengo de la universidad.', 'Voy contigo.'] },
    { t: 'Со мной, с тобой', x: 'После предлога: para <b>mí</b>, de <b>ti</b>, con él. Но с con особо: <b>conmigo</b>, <b>contigo</b>.',
      ex: ['¿Vienes conmigo al banco?', 'Este mapa es para mí.', 'Voy contigo.'] },
    { t: 'Вежливый вопрос', x: 'Незнакомому человеку говорим usted: <b>Perdone, ¿sabe…?</b> <b>coger</b> el metro = сесть на метро, <b>bajar</b> = выйти, <b>cruzar</b> = перейти.',
      ex: ['Perdone, ¿hay una farmacia cerca de aquí?', 'Coge la línea dos y baja en la tercera parada.', 'Cruza la calle y gira a la izquierda.'] },
    { t: 'Письменный текст: план', x: 'На этой неделе письменная работа. Пиши коротко и по плану: <b>1)</b> о чём текст, <b>2)</b> две или три детали, <b>3)</b> твоё мнение. Соединяй фразы словами-связками, а в конце проверь род, число и глаголы.',
      tab: [['Связка', 'Русский'], ['primero', 'сначала'], ['después, luego', 'потом'], ['también, además', 'также, кроме того'], ['pero', 'но'], ['porque', 'потому что'], ['por eso', 'поэтому'], ['en mi opinión', 'по-моему']],
      ex: ['Mi barrio es tranquilo, pero está lejos del centro.', 'Me gusta porque hay muchos parques.', 'Además, hay una piscina cerca de mi casa.'] }
  ],
  words: `el autobús=автобус
el tren=поезд
el avión=самолёт
el coche=машина
la bicicleta=велосипед
el taxi=такси
el billete=билет
la estación=вокзал, станция
el aeropuerto=аэропорт
la panadería=булочная
la librería=книжный магазин
el banco=банк или скамейка
la comisaría=полицейский участок
la iglesia=церковь
la piscina=бассейн
el semáforo=светофор`,
  ex: [
    ['c', 'Voy ___ Samarcanda en tren.', 'a|en|de', 'Куда: a.'],
    ['c', 'Vengo ___ la universidad.', 'de|a|en', 'Откуда: de.'],
    ['c', '¿Quieres venir ___ al cine? (со мной)', 'conmigo|con mí|con yo', 'con + mí = conmigo.'],
    ['c', 'Este billete es para ___.', 'ti|tú|te', 'После предлога: ti.'],
    ['c', 'Compro el pan en la ___.', 'panadería|librería|comisaría', 'pan → panadería.'],
    ['c', 'Desde mi casa ___ el centro hay dos kilómetros.', 'hasta|a la|en', 'desde… hasta…'],
    ['c', 'El ___ está en rojo, no puedes cruzar.', 'semáforo|billete|puente', 'semáforo = светофор.'],
    ['b', 'Извините, здесь есть рядом банк?', 'Perdone, ¿hay un banco cerca de aquí?', 'está el', 'Впервые: hay un.'],
    ['b', 'Я еду в аэропорт на такси', 'Voy al aeropuerto en taxi', 'a con', 'a + el = al, транспорт с en.'],
    ['t', 'Voy ___ mi hermano al parque. (с)', 'con', 'с кем: con.'],
    ['t', 'Compro libros en la ___.', 'librería', 'librería = магазин, biblioteca = библиотека.'],
    ['e', 'Mañana voy *en* Madrid.', 'Mañana voy a Madrid.', 'Куда: a.'],
    ['e', 'Voy al centro *con* metro.', 'Voy al centro en metro.', 'Транспорт: en.']
  ],
  talk: [
    { q: '¿Cómo vas a la universidad?', easy: '¿En metro, en autobús, a pie? ¿Cuánto tiempo tardas?', start: 'Voy a la universidad en…' },
    { q: '¿Qué lugares de tu ciudad recomiendas a un turista?', easy: '¿Un museo, un parque, un mercado? ¿Dónde están?', start: 'Hay un… muy bonito en…' }
  ] },

{ title: 'Habilidades', ru: 'Умею, хорошо и плохо, muy и mucho', color: '#5f6f7a', ref: 'Castro, тема 21 (с. 98). Spanish Grammar, глава 7 (с. 63). Vocabulario A1-A2, тема 38 (с. 154).',
  grammar: [
    { t: 'Saber или conocer', x: 'Оба «знать». <b>Saber</b>: факт или умение. <b>Conocer</b>: человек, место (с людьми + a).',
      tab: [['saber', 'conocer'], ['Sé nadar.', 'Conozco Madrid.'], ['No sé tu número.', 'Conozco a tu hermano.'], ['¿Sabes dónde está?', '¿Conoces este bar?']],
      ex: ['Sé tocar la guitarra.', 'Conozco a Luis desde hace años.', 'No sé qué hora es.'] },
    { t: 'Bien и bueno', x: '<b>Bien / mal</b> отвечают «как?»: canta bien. <b>Bueno / malo</b> отвечают «какой?»: un libro bueno. Перед мужским словом: <b>buen</b>, <b>mal</b>.',
      ex: ['Cocino bastante bien.', 'Es un buen amigo.', 'Hoy hace mal tiempo.'] },
    { t: 'Muy и mucho: итог', x: '<b>muy</b> перед прилагательным и наречием. <b>mucho</b> после глагола или перед существительным. Muy mucho не бывает.',
      tab: [['Слово рядом', 'Что ставим'], ['alto, bonito', 'muy alto'], ['bien, lejos', 'muy bien'], ['глагол', 'trabaja mucho'], ['gente, frío', 'mucha gente, mucho frío']],
      ex: ['Corre muy rápido.', 'Trabaja mucho.', 'Tengo mucho sueño.'] },
    { t: 'Aquí, ahí, allí', x: '<b>aquí</b> тут, <b>ahí</b> там рядом, <b>allí</b> там далеко. Наречия на <b>-mente</b>: lento → lenta<b>mente</b>.',
      ex: ['Vivo aquí.', 'Allí hay una playa.', 'Habla lentamente, por favor.'] }
  ],
  words: `dibujar=рисовать
correr=бегать
montar en bicicleta=ездить на велосипеде
jugar al ajedrez=играть в шахматы
esquiar=кататься на лыжах
reparar=чинить
traducir=переводить
rápido=быстрый, быстро
despacio=медленно
aquí=здесь
allí=там
arriba=наверху
abajo=внизу
el baloncesto=баскетбол
la natación=плавание
el equipo=команда`,
  ex: [
    ['c', '¿___ esquiar?', 'Sabes|Conoces|Eres', 'Умение: saber.'],
    ['c', '¿___ a mi hermana?', 'Conoces|Sabes|Puedes', 'Знать человека: conocer a.'],
    ['c', 'No ___ dónde vive Juan.', 'sé|conozco|soy', 'Факт: saber.'],
    ['c', 'Mi madre cocina muy ___.', 'bien|buena|bueno', 'Как? bien.'],
    ['c', 'Es un ___ profesor.', 'buen|bueno|bien', 'Перед мужским словом: buen.'],
    ['c', 'Mi padre trabaja ___.', 'mucho|muy|mucha', 'После глагола: mucho.'],
    ['c', 'Hoy tengo ___ sueño.', 'mucho|muy|mucha', 'sueño существительное, мужской род.'],
    ['b', 'Я знаю этот город очень хорошо', 'Conozco esta ciudad muy bien', 'sé mucho', 'Место: conocer.'],
    ['b', 'Мой друг бегает очень быстро', 'Mi amigo corre muy rápido', 'mucho es', 'muy перед наречием.'],
    ['t', 'Yo ___ a muchos estudiantes. (conocer)', 'conozco', 'yo → conozco.'],
    ['t', 'Hoy hace muy ___ tiempo. (malo)', 'mal', 'Перед мужским словом: mal.'],
    ['e', 'Canta muy *bueno*.', 'Canta muy bien.', 'Как поёт? bien.'],
    ['e', 'Hace *muy* frío.', 'Hace mucho frío.', 'frío тут существительное: mucho.']
  ],
  talk: [
    { q: '¿Qué deportes sabes practicar?', easy: '¿Sabes nadar, jugar al fútbol, esquiar? ¿Bien o mal?', start: 'Sé… bastante bien.' },
    { q: '¿Qué ciudades conoces bien?', easy: '¿Conoces Samarcanda, Bujará, Tashkent? ¿Cómo son?', start: 'Conozco… Es una ciudad…' }
  ] },

{ title: 'Experiencias', ru: 'Что уже было: pretérito perfecto', color: '#b0461c', ref: 'Castro, темы 13 и 19 (с. 60, 90).',
  grammar: [
    { t: 'Настоящее или perfecto', x: 'Делаю обычно или сейчас: presente. Уже сделал, и время ещё не кончилось (сегодня, на этой неделе): <b>he</b> + причастие.',
      tab: [['presente', 'perfecto'], ['Hoy trabajo.', 'Hoy he trabajado mucho.'], ['Como a las dos.', 'Ya he comido.'], ['Siempre leo.', 'He leído dos libros este mes.']],
      ex: ['Esta mañana he desayunado té con pan.', 'Hoy he estudiado tres horas.'] },
    { t: 'Слова-подсказки', x: 'Увидел такое слово, ставь perfecto.',
      tab: [['Испанский', 'Русский'], ['hoy', 'сегодня'], ['esta semana', 'на этой неделе'], ['este año', 'в этом году'], ['ya', 'уже'], ['todavía no', 'ещё не'], ['alguna vez', 'когда-нибудь'], ['nunca', 'никогда']],
      ex: ['¿Ya has hecho los deberes?', 'Todavía no he comido.', 'Este año he viajado poco.'] },
    { t: 'Порядок слов и причастия', x: 'he и причастие <b>не разделяем</b>. Все короткие слова стоят перед he: <b>no me he</b> duchado. Причастие с haber не меняется по роду.',
      tab: [['Глагол', 'Причастие'], ['abrir', 'abierto'], ['ver', 'visto'], ['hacer', 'hecho'], ['decir', 'dicho'], ['escribir', 'escrito'], ['poner', 'puesto'], ['volver', 'vuelto'], ['morir', 'muerto']],
      ex: ['No me he duchado todavía.', '¿Has visto esta película?', 'Ana ha vuelto a casa.'] }
  ],
  words: `ya=уже
todavía no=ещё не
hoy=сегодня
esta semana=на этой неделе
este año=в этом году
una vez=один раз
varias veces=несколько раз
abierto=открытый, открыл
visto=увиденный, видел
hecho=сделанный, сделал
escrito=написанный, написал
dicho=сказанный, сказал
vuelto=вернулся
roto=сломанный, сломал
el viaje=путешествие
la vida=жизнь`,
  ex: [
    ['c', 'Hoy ___ mucho.', 'he estudiado|estudio ya|ha estudiado', 'yo → he + причастие.'],
    ['c', '¿Ya ___ los deberes, Pablo?', 'has hecho|has hacido|ha hecho tú', 'tú → has, hacer → hecho.'],
    ['c', 'Todavía no ___ esta película.', 'hemos visto|hemos vido|hemos ver', 'ver → visto.'],
    ['c', 'Normalmente ___ a las dos.', 'como|he comido|comido', 'Обычно: presente.'],
    ['c', 'Ana ha ___ la puerta.', 'abierto|abrido|abierta', 'abrir → abierto, род не меняется.'],
    ['c', 'Esta mañana me ___ a las seis.', 'he levantado|he levantarme|levantado', 'me + he + причастие.'],
    ['c', '¿Has comido ___ paella?', 'alguna vez|nunca no|todavía no', 'alguna vez = когда-нибудь.'],
    ['b', 'Я ещё не ел', 'Todavía no he comido|No he comido todavía', 'ya como', 'todavía no + he + причастие.'],
    ['b', 'Мои друзья вернулись домой', 'Mis amigos han vuelto a casa', 'ha volvido', 'volver → vuelto.'],
    ['t', 'Nosotros ___ estado en Bujará dos veces. (haber)', 'hemos', 'nosotros → hemos.'],
    ['t', '¿Quién ha ___ eso? (decir)', 'dicho', 'decir → dicho.'],
    ['e', 'María ha *escribido* un mensaje.', 'María ha escrito un mensaje.', 'escribir → escrito.'],
    ['e', 'Mis hermanas han *venidas* hoy.', 'Mis hermanas han venido hoy.', 'С haber причастие не меняется.']
  ],
  talk: [
    { q: '¿Qué has hecho hoy?', easy: 'Hoy: ¿has estudiado?, ¿has comido?, ¿has salido?', start: 'Hoy he…' },
    { q: '¿Qué cosas no has hecho nunca?', easy: '¿Has viajado en avión? ¿Has visto el mar?', start: 'Nunca he…' }
  ] },

{ title: 'Alguien, nadie, algo, nada', ru: 'Кто-то, никто, что-то, ничего', color: '#14424f', ref: 'Castro, тема 35 (с. 160). Spanish Grammar, глава 9 (с. 84).',
  grammar: [
    { t: 'Четыре главных слова', x: 'Про людей: <b>alguien</b> и <b>nadie</b>. Про вещи: <b>algo</b> и <b>nada</b>. Они не меняются, глагол в единственном.',
      tab: [['', 'есть', 'нет'], ['люди', 'alguien: кто-то', 'nadie: никто'], ['вещи', 'algo: что-то', 'nada: ничего'], ['из группы', 'alguno/a: какой-то', 'ninguno/a: ни один']],
      ex: ['¿Hay alguien en casa?', '¿Quieres algo?', 'Nadie sabe la respuesta.'] },
    { t: 'Два «нет» это нормально', x: 'Если nadie, nada, nunca или ninguno стоит <b>после</b> глагола, перед глаголом нужен <b>no</b>. Если <b>перед</b> глаголом, no не нужен.',
      tab: [['после глагола', 'перед глаголом'], ['No viene nadie.', 'Nadie viene.'], ['No me gusta nada.', 'Nada me gusta.'], ['No salgo nunca.', 'Nunca salgo.']],
      ex: ['No veo nada.', 'No conozco a nadie aquí.', 'Nunca como carne.'] },
    { t: 'Algún, ningún, todo, otro', x: 'Перед мужским словом: <b>algún</b>, <b>ningún</b>. «Весь» = <b>todo el</b>, «каждый» = <b>cada</b> или todos los. <b>otro</b> без un.',
      ex: ['No tengo ningún problema.', 'Trabajo todo el día.', 'Cada día aprendo algo.', '¿Hay otra pregunta?'] }
  ],
  words: `alguien=кто-то
nadie=никто
algo=что-то
nada=ничего
alguno=какой-то, некоторый
ninguno=ни один
todo=всё, весь
todos=все
cada=каждый
otro=другой, ещё один
mismo=тот же самый
demasiado=слишком
bastante=достаточно, довольно
varios=несколько
poco=мало
el problema=проблема`,
  ex: [
    ['c', '¿Hay ___ en casa? (люди)', 'alguien|algo|nada', 'Про людей: alguien.'],
    ['c', '¿Quieres ___ de beber?', 'algo|alguien|nadie', 'Про вещи: algo.'],
    ['c', 'No conozco a ___ en esta ciudad.', 'nadie|nada|alguien', 'Люди + no: nadie.'],
    ['c', 'No tengo ___ problema.', 'ningún|ninguno|nada', 'Перед мужским словом: ningún.'],
    ['c', '___ viene hoy a clase.', 'Nadie|No nadie|Nada', 'nadie впереди, no не нужен.'],
    ['c', 'Estudio ___ el día.', 'todo|toda|cada', 'el día мужского рода: todo el día.'],
    ['c', '¿Tienes ___ pregunta?', 'alguna|algún|alguien', 'pregunta женского рода.'],
    ['b', 'Я ничего не вижу', 'No veo nada', 'algo yo', 'nada после глагола, нужен no.'],
    ['b', 'Каждый день я учу новое слово', 'Cada día aprendo una palabra nueva|Aprendo una palabra nueva cada día', 'todo el', 'cada + единственное число.'],
    ['t', 'No hay ___ en la mesa. (ничего)', 'nada', 'Вещи: nada.'],
    ['t', 'No tengo ___ hermana. (ни одной)', 'ninguna', 'hermana женского рода.'],
    ['e', '*Veo* nada sin gafas.', 'No veo nada sin gafas.', 'nada после глагола: нужен no.'],
    ['e', 'Quiero *un* otro café.', 'Quiero otro café.', 'otro без un.']
  ],
  talk: [
    { q: '¿Hay algo que no te gusta nada?', easy: '¿Una comida, un deporte, una película?', start: 'No me gusta nada…' },
    { q: '¿Haces algo especial los domingos o no haces nada?', easy: '¿Sales con alguien? ¿Descansas todo el día?', start: 'Los domingos…' }
  ] }
];
WEEKS.forEach((w, i) => UNITS.push({ id: 11 + i, week: i + 1, page: 0, ...w }));
