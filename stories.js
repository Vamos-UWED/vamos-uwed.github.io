// Тексты для чтения. Сюжеты народные или из старой классики (авторское право кончилось), пересказ на уровне A1 написан заново.
// p: абзацы, ru: их перевод, phr: сочетания слов (ищутся раньше отдельных слов), q: вопросы, первый ответ верный.
const STORIES = [
  { t: 'El león y el ratón', d: 'Басня Эзопа', by: 'Esopo', lv: 1, c: '#c08400',
    p: ['Un león grande duerme debajo de un árbol. Un ratón pequeño corre por allí y pasa por encima del león.',
      'El león abre los ojos y coge al ratón con la mano. Está muy enfadado. «¡Por favor, no me comas!», dice el ratón. «Soy pequeño, pero un día puedo ayudarte.»',
      'El león se ríe. «¿Tú, ayudarme a mí?» Pero hoy no tiene hambre y deja libre al ratón.',
      'Unos días después, el león cae en una red. No puede salir y grita muy fuerte. El ratón oye al león y va corriendo.',
      'Con sus dientes pequeños corta la red poco a poco. ¡El león está libre! «Gracias, amigo», dice el león. «Ahora sé que un amigo pequeño también es un gran amigo.»'],
    ru: ['Большой лев спит под деревом. Маленький мышонок бежит мимо и пробегает прямо по льву.',
      'Лев открывает глаза и хватает мышонка лапой. Он очень сердит. «Пожалуйста, не ешь меня! — говорит мышонок. — Я маленький, но однажды смогу тебе помочь».',
      'Лев смеётся. «Ты поможешь мне?» Но сегодня он не голоден и отпускает мышонка.',
      'Через несколько дней лев попадает в сеть. Он не может выбраться и очень громко кричит. Мышонок слышит льва и бежит к нему.',
      'Своими маленькими зубами он понемногу перегрызает сеть. Лев свободен! «Спасибо, друг, — говорит лев. — Теперь я знаю, что маленький друг тоже большой друг».'],
    phr: ['debajo de=под', 'por encima de=поверх, через', 'por favor=пожалуйста', 'un día=однажды', 'se ríe=смеётся', 'tiene hambre=хочет есть', 'deja libre=отпускает на свободу', 'poco a poco=понемногу', 'va corriendo=бежит'],
    q: [['¿Dónde duerme el león?', 'Debajo de un árbol|En una casa|En la red'], ['¿Por qué deja libre al ratón?', 'Porque no tiene hambre|Porque tiene miedo|Porque el ratón es grande'], ['¿Cómo ayuda el ratón al león?', 'Corta la red|Llama a sus amigos|Trae agua']] },
  { t: 'La liebre y la tortuga', d: 'Басня Эзопа', by: 'Esopo', lv: 1, c: '#3f7a5a',
    p: ['La liebre es muy rápida y siempre habla de eso. «Nadie corre más que yo», dice todos los días.',
      'La tortuga es lenta, pero está cansada de escuchar a la liebre. «¿Quieres hacer una carrera conmigo?», pregunta la tortuga. Todos los animales se ríen.',
      'La carrera empieza. La liebre corre muy rápido y en cinco minutos está muy lejos. Mira hacia atrás y no ve a la tortuga. «Tengo mucho tiempo», piensa. «Voy a dormir un poco.»',
      'La tortuga camina despacio, pero no para. Un paso, otro paso y otro paso más. Pasa al lado de la liebre y no hace ruido.',
      'Cuando la liebre se despierta, ya es tarde. La tortuga está en la meta y todos los animales aplauden. «Despacio también se llega», dice la tortuga.'],
    ru: ['Зайчиха очень быстрая и всегда об этом говорит. «Никто не бегает быстрее меня», — говорит она каждый день.',
      'Черепаха медленная, но она устала слушать зайчиху. «Хочешь побежать со мной наперегонки?» — спрашивает черепаха. Все звери смеются.',
      'Гонка начинается. Зайчиха бежит очень быстро и через пять минут уже очень далеко. Она смотрит назад и не видит черепаху. «У меня много времени, — думает она. — Посплю немного».',
      'Черепаха идёт медленно, но не останавливается. Шаг, ещё шаг и ещё один шаг. Она проходит рядом с зайчихой и не шумит.',
      'Когда зайчиха просыпается, уже поздно. Черепаха на финише, и все звери хлопают. «Медленно тоже можно дойти», — говорит черепаха.'],
    phr: ['todos los días=каждый день', 'hacer una carrera=бежать наперегонки', 'se ríen=смеются', 'hacia atrás=назад', 'un poco=немного', 'al lado de=рядом с', 'hace ruido=шумит', 'se despierta=просыпается', 'ya es tarde=уже поздно', 'se llega=можно дойти', 'voy a dormir=посплю, собираюсь поспать'],
    q: [['¿Cómo es la tortuga?', 'Lenta|Rápida|Nerviosa'], ['¿Qué hace la liebre en la carrera?', 'Duerme|Come|Habla con un amigo'], ['¿Quién gana?', 'La tortuga|La liebre|Nadie']] },
  { t: 'Nasreddín y el burro', d: 'Восточная история', by: 'Cuento popular', lv: 1, c: '#0f5d78',
    p: ['Nasreddín va al mercado con su hijo y su burro. El hijo va en el burro y Nasreddín camina.',
      'Una mujer los ve y dice: «¡Qué hijo tan malo! El padre es mayor y tiene que caminar.» Entonces el hijo baja y el padre sube al burro.',
      'Un poco después, un hombre dice: «¡Qué padre tan malo! El niño está cansado.» Entonces suben los dos al burro.',
      'Más tarde, unos chicos gritan: «¡Pobre burro! Lleva a dos personas.» Entonces bajan los dos y caminan al lado del burro.',
      'En la puerta del mercado, la gente se ríe: «¡Mirad! Tienen un burro y van a pie.»',
      'Nasreddín mira a su hijo y dice: «¿Ves, hijo? La gente siempre habla. Haz lo que tú crees que está bien.»'],
    ru: ['Насреддин идёт на рынок с сыном и ослом. Сын едет на осле, а Насреддин идёт пешком.',
      'Одна женщина видит их и говорит: «Какой плохой сын! Отец старый и должен идти пешком». Тогда сын слезает, а отец садится на осла.',
      'Чуть позже один мужчина говорит: «Какой плохой отец! Ребёнок устал». Тогда они оба садятся на осла.',
      'Ещё позже какие-то ребята кричат: «Бедный осёл! Он везёт двух человек». Тогда оба слезают и идут рядом с ослом.',
      'У ворот рынка люди смеются: «Смотрите! У них есть осёл, а они идут пешком».',
      'Насреддин смотрит на сына и говорит: «Видишь, сынок? Люди всегда говорят. Делай то, что сам считаешь правильным».'],
    phr: ['más tarde=позже', 'los dos=оба', 'al lado de=рядом с', 'se ríe=смеётся', 'van a pie=идут пешком', 'tiene que=должен', 'un poco después=чуть позже', 'lo que=то, что', 'está bien=хорошо, правильно', 'qué hijo tan malo=какой плохой сын', 'qué padre tan malo=какой плохой отец'],
    q: [['¿A dónde van Nasreddín y su hijo?', 'Al mercado|A la escuela|A la playa'], ['¿Por qué bajan los dos del burro?', 'Porque unos chicos dicen «¡Pobre burro!»|Porque llegan a casa|Porque el burro duerme'], ['¿Qué aprende el hijo?', 'La gente siempre habla|El burro es malo|El mercado está cerrado']] },
  { t: 'La lechera', d: 'Старая басня', by: 'Fábula clásica', lv: 1, c: '#a83a55',
    p: ['Una chica va al mercado. Lleva una jarra de leche en la cabeza y está muy contenta.',
      'Mientras camina, piensa: «Voy a vender la leche. Con el dinero voy a comprar huevos. De los huevos van a salir pollitos.»',
      '«Los pollitos van a ser gallinas grandes. Voy a vender las gallinas y voy a comprar un cerdo. Después, voy a vender el cerdo y voy a comprar una vaca.»',
      '«Voy a ser rica. Voy a tener una casa bonita y un vestido nuevo. Voy a bailar en la fiesta, ¡así!» La chica salta y baila.',
      '¡Cataplum! La jarra cae al suelo. Adiós leche, adiós huevos, adiós vaca y adiós vestido.',
      'Es bonito soñar con el futuro, pero también hay que mirar el camino.'],
    ru: ['Одна девушка идёт на рынок. Она несёт на голове кувшин молока и очень довольна.',
      'Пока идёт, она думает: «Продам молоко. На эти деньги куплю яйца. Из яиц вылупятся цыплята».',
      '«Цыплята станут большими курами. Я продам кур и куплю свинью. Потом продам свинью и куплю корову».',
      '«Я буду богатой. У меня будет красивый дом и новое платье. Я буду танцевать на празднике, вот так!» Девушка прыгает и танцует.',
      'Бах! Кувшин падает на землю. Прощай, молоко, прощайте, яйца, прощай, корова, и прощай, платье.',
      'Мечтать о будущем приятно, но надо смотреть и на дорогу.'],
    phr: ['voy a vender=я продам', 'voy a comprar=я куплю', 'van a salir=вылупятся, появятся', 'van a ser=станут', 'voy a ser=я стану', 'voy a tener=у меня будет', 'voy a bailar=я буду танцевать', 'cae al suelo=падает на землю', 'soñar con=мечтать о', 'hay que=надо'],
    q: [['¿Qué lleva la chica en la cabeza?', 'Una jarra de leche|Un vestido|Huevos'], ['¿Qué quiere comprar primero?', 'Huevos|Una vaca|Una casa'], ['¿Por qué cae la jarra?', 'Porque la chica salta y baila|Porque llueve|Porque hay un perro']] },
  { t: 'Caperucita Roja', d: 'Сказка', by: 'Cuento popular', lv: 2, c: '#d9341f',
    p: ['Había una vez una niña muy simpática. Siempre lleva una capa roja y por eso todos la llaman Caperucita Roja.',
      'Un día, su madre le dice: «La abuela está enferma. Lleva esta comida a su casa, pero no hables con nadie en el bosque.»',
      'En el bosque, Caperucita ve a un lobo. «¿A dónde vas?», pregunta el lobo. «Voy a casa de mi abuela», contesta la niña. El lobo corre y llega primero. Entra en la casa y la abuela se esconde en el armario.',
      'El lobo se pone la ropa de la abuela y se mete en la cama. Caperucita llega y dice: «Abuela, ¡qué ojos tan grandes tienes!» «Son para verte mejor.» «¡Qué orejas tan grandes tienes!» «Son para oírte mejor.»',
      '«¡Y qué dientes tan grandes tienes!» «¡Son para comerte mejor!», grita el lobo.',
      'Un cazador oye los gritos y entra en la casa. El lobo tiene miedo y sale por la ventana. La abuela sale del armario y los tres comen juntos. Ahora Caperucita no habla con lobos.'],
    ru: ['Жила-была очень милая девочка. Она всегда носит красную накидку, и поэтому все зовут её Красной Шапочкой.',
      'Однажды мама говорит ей: «Бабушка болеет. Отнеси ей домой эту еду, но ни с кем не разговаривай в лесу».',
      'В лесу Красная Шапочка видит волка. «Куда ты идёшь?» — спрашивает волк. «Я иду домой к бабушке», — отвечает девочка. Волк бежит и приходит первым. Он входит в дом, а бабушка прячется в шкафу.',
      'Волк надевает бабушкину одежду и ложится в кровать. Красная Шапочка приходит и говорит: «Бабушка, какие у тебя большие глаза!» «Это чтобы лучше тебя видеть». «Какие у тебя большие уши!» «Это чтобы лучше тебя слышать».',
      '«А какие у тебя большие зубы!» «Это чтобы лучше тебя съесть!» — кричит волк.',
      'Охотник слышит крики и входит в дом. Волк пугается и убегает через окно. Бабушка выходит из шкафа, и все трое едят вместе. Теперь Красная Шапочка не разговаривает с волками.'],
    phr: ['había una vez=жила-была', 'por eso=поэтому', 'un día=однажды', 'a dónde=куда', 'se esconde=прячется', 'se pone=надевает', 'se mete en=залезает в', 'tiene miedo=боится', 'los tres=все трое', 'qué ojos tan grandes=какие большие глаза', 'qué orejas tan grandes=какие большие уши', 'qué dientes tan grandes=какие большие зубы', 'no hables=не разговаривай'],
    q: [['¿Por qué va Caperucita a casa de la abuela?', 'Porque la abuela está enferma|Porque es una fiesta|Porque quiere dormir'], ['¿Dónde se esconde la abuela?', 'En el armario|En el bosque|En la cama'], ['¿Quién ayuda a Caperucita?', 'Un cazador|Su madre|El lobo']] },
  { t: 'Los tres cerditos', d: 'Сказка', by: 'Cuento popular', lv: 2, c: '#a52a72',
    p: ['Tres cerditos son hermanos y quieren tener una casa. Tienen miedo del lobo.',
      'El primer cerdito es muy vago. Hace una casa de paja en una hora y después juega. El segundo hace una casa de madera en un día. El tercero trabaja mucho y hace una casa de ladrillos.',
      'Una noche llega el lobo. Tiene mucha hambre. «¡Abre la puerta!», grita delante de la casa de paja. «¡No!», contesta el cerdito. El lobo sopla y sopla, y la casa cae.',
      'El cerdito corre a la casa de madera de su hermano. El lobo sopla otra vez y la casa de madera también cae.',
      'Los dos hermanos corren a la casa de ladrillos. El lobo sopla, sopla y sopla, pero la casa no cae. Entonces sube al tejado y baja por la chimenea.',
      'Abajo hay una olla con agua muy caliente. ¡Ay! El lobo sale corriendo y no vuelve nunca más. Desde ese día, los tres hermanos viven juntos en la casa fuerte.'],
    ru: ['Три поросёнка — братья, и они хотят иметь дом. Они боятся волка.',
      'Первый поросёнок очень ленивый. Он строит дом из соломы за час, а потом играет. Второй строит деревянный дом за один день. Третий много работает и строит дом из кирпичей.',
      'Однажды ночью приходит волк. Он очень голоден. «Открой дверь!» — кричит он перед соломенным домом. «Нет!» — отвечает поросёнок. Волк дует и дует, и дом падает.',
      'Поросёнок бежит в деревянный дом брата. Волк снова дует, и деревянный дом тоже падает.',
      'Два брата бегут в кирпичный дом. Волк дует, дует и дует, но дом не падает. Тогда он залезает на крышу и спускается по трубе.',
      'Внизу стоит котёл с очень горячей водой. Ай! Волк убегает и больше никогда не возвращается. С того дня три брата живут вместе в крепком доме.'],
    phr: ['tienen miedo de=боятся', 'tiene mucha hambre=очень голоден', 'otra vez=опять, ещё раз', 'los dos=оба', 'sale corriendo=убегает', 'nunca más=никогда больше', 'desde ese día=с того дня', 'los tres=все трое', 'delante de=перед'],
    q: [['¿De qué es la casa del tercer cerdito?', 'De ladrillos|De paja|De madera'], ['¿Qué hace el lobo con las casas?', 'Sopla|Duerme|Canta'], ['¿Qué hay debajo de la chimenea?', 'Una olla con agua caliente|Una cama|Un perro']] },
  { t: 'Don Quijote y los molinos', d: 'По роману Сервантеса', by: 'Miguel de Cervantes', lv: 2, c: '#8a6a1f',
    p: ['En un pueblo de La Mancha vive un hombre alto y delgado. Le gustan mucho los libros de caballeros. Lee de día y de noche.',
      'Un día decide ser caballero también. Ahora se llama Don Quijote. Tiene un caballo viejo, Rocinante, y un amigo, Sancho Panza. Sancho es bajo y gordo y va en un burro.',
      'En el campo ven treinta molinos de viento. «¡Mira, Sancho!», dice Don Quijote. «¡Son gigantes con brazos muy largos!»',
      '«Señor, no son gigantes», contesta Sancho. «Son molinos.» Pero Don Quijote no escucha. Corre con su caballo contra el primer molino.',
      'El viento mueve el molino, y Don Quijote y Rocinante caen al suelo. Sancho corre a ayudar a su amigo.',
      '«¿Está usted bien, señor?» «Sí, Sancho. Un caballero no llora.» Don Quijote sube otra vez a su caballo y los dos amigos buscan una nueva aventura.'],
    ru: ['В одной деревне в Ла-Манче живёт высокий и худой человек. Ему очень нравятся книги о рыцарях. Он читает день и ночь.',
      'Однажды он решает тоже стать рыцарем. Теперь его зовут Дон Кихот. У него есть старый конь Росинант и друг Санчо Панса. Санчо невысокий и толстый и ездит на осле.',
      'В поле они видят тридцать ветряных мельниц. «Смотри, Санчо! — говорит Дон Кихот. — Это великаны с очень длинными руками!»',
      '«Господин, это не великаны, — отвечает Санчо. — Это мельницы». Но Дон Кихот не слушает. Он скачет на своём коне прямо на первую мельницу.',
      'Ветер крутит мельницу, и Дон Кихот с Росинантом падают на землю. Санчо бежит на помощь другу.',
      '«Вы в порядке, господин?» «Да, Санчо. Рыцарь не плачет». Дон Кихот снова садится на коня, и два друга ищут новое приключение.'],
    phr: ['de día y de noche=день и ночь', 'se llama=зовут, называется', 'un día=однажды', 'molinos de viento=ветряные мельницы', 'caen al suelo=падают на землю', 'está usted bien=вы в порядке', 'otra vez=опять, ещё раз', 'los dos=оба', 'le gustan=ему нравятся'],
    q: [['¿Cómo es Don Quijote?', 'Alto y delgado|Bajo y gordo|Joven y rico'], ['¿Qué son los gigantes en realidad?', 'Molinos|Caballos|Árboles'], ['¿Qué hace Sancho después?', 'Ayuda a su amigo|Se va a casa|Lee un libro']] },
  { t: 'Un sábado en Madrid', d: 'Современный рассказ', by: '¡Vamos!', lv: 1, c: '#14424f',
    p: ['Laura es de México y estudia en Madrid. Hoy es sábado y no tiene clase.',
      'Se levanta a las diez, se ducha y desayuna un café con leche y una tostada. Hace sol, pero hace un poco de frío. Lleva un abrigo azul.',
      'A las doce queda con su amigo Diego en el metro. Van al parque del Retiro. Hay mucha gente: unos corren, otros leen y un chico toca la guitarra.',
      'Después tienen hambre. En un bar pequeño piden tortilla, ensalada y dos vasos de agua. «¿Cuánto es?», pregunta Diego. «Dieciocho euros», dice el camarero.',
      'Por la tarde visitan un museo. A Laura le encantan los cuadros, pero Diego está cansado y se sienta en un banco.',
      'Por la noche, Laura habla por teléfono con su madre: «Mamá, Madrid es una ciudad fantástica. ¡Tienes que venir!»'],
    ru: ['Лаура из Мексики и учится в Мадриде. Сегодня суббота, и у неё нет занятий.',
      'Она встаёт в десять, принимает душ и завтракает: кофе с молоком и тост. Солнечно, но немного холодно. На ней синее пальто.',
      'В двенадцать она встречается с другом Диего в метро. Они идут в парк Ретиро. Там много людей: одни бегают, другие читают, а один парень играет на гитаре.',
      'Потом они хотят есть. В маленьком баре они заказывают тортилью, салат и два стакана воды. «Сколько с нас?» — спрашивает Диего. «Восемнадцать евро», — говорит официант.',
      'Днём они идут в музей. Лауре очень нравятся картины, но Диего устал и садится на скамейку.',
      'Вечером Лаура говорит по телефону с мамой: «Мама, Мадрид — фантастический город. Ты должна приехать!»'],
    phr: ['se levanta=встаёт', 'se ducha=принимает душ', 'café con leche=кофе с молоком', 'hace sol=солнечно', 'un poco de=немного', 'hace un poco de frío=немного холодно', 'queda con=встречается с', 'mucha gente=много людей', 'tienen hambre=хотят есть', 'por la tarde=днём, после обеда', 'por la noche=вечером', 'le encantan=ей очень нравятся', 'se sienta=садится', 'por teléfono=по телефону', 'tienes que=ты должна', 'cuánto es=сколько с нас', 'toca la guitarra=играет на гитаре'],
    q: [['¿Qué tiempo hace?', 'Hace sol y un poco de frío|Llueve|Hace mucho calor'], ['¿Dónde queda Laura con Diego?', 'En el metro|En el museo|En su casa'], ['¿Quién está cansado en el museo?', 'Diego|Laura|El camarero']] }
];
// Слова: форма=перевод|синонимы|начальная форма (последние две части по желанию)
const GLOSS = `a=в, к; кому
abajo=внизу|debajo
abre=открывает; открой||abrir
abrigo=пальто|chaqueta
abuela=бабушка
adiós=прощай, до свидания|hasta luego
agua=вода
ahora=сейчас, теперь|en este momento
al=в, к (a + el)
alto=высокий|grande
allí=там|allá
amigo=друг|compañero
amigos=друзья|compañeros|amigo
animales=животные||animal
aplauden=аплодируют||aplaudir
armario=шкаф|ropero
así=так, вот так|de esta manera
atrás=назад, сзади|detrás
aventura=приключение|historia
ay=ай!
ayudar=помогать|echar una mano
ayudarme=помочь мне||ayudar
ayudarte=помочь тебе||ayudar
azul=синий
baila=танцует|danza|bailar
bailar=танцевать|danzar
baja=спускается, слезает|desciende|bajar
bajan=спускаются, слезают|descienden|bajar
bajo=низкий, невысокий|pequeño
banco=скамейка (или банк)
bar=бар, кафе|cafetería
bien=хорошо
bonita=красивая|guapa, preciosa|bonito
bonito=красивый; приятно|precioso, lindo
bosque=лес
brazos=руки||brazo
burro=осёл|asno
buscan=ищут||buscar
caballero=рыцарь
caballeros=рыцари||caballero
caballo=конь, лошадь
cabeza=голова
cae=падает||caer
caen=падают||caer
café=кофе
caliente=горячий
cama=кровать
camarero=официант|mesero
camina=идёт пешком|anda|caminar
caminan=идут пешком|andan|caminar
caminar=идти пешком|andar
camino=дорога, путь|ruta
campo=поле, деревня
cansada=уставшая|agotada|cansado
cansado=уставший|agotado
capa=плащ, накидка|manto
caperucita=Шапочка (Красная)
carrera=гонка, забег
casa=дом|hogar
cataplum=бабах!
cazador=охотник
cerdito=поросёнок|cochinito|cerdo
cerditos=поросята|cochinitos|cerdo
cerdo=свинья, поросёнок|cochino, puerco
chica=девушка|muchacha
chico=парень|muchacho
chicos=ребята|muchachos|chico
chimenea=дымоход, камин
cinco=пять
ciudad=город
clase=урок, занятия|lección
coge=хватает, берёт|toma|coger
comas=ешь (не ешь)||comer
comen=едят||comer
comerte=съесть тебя||comer
comida=еда|alimento
comprar=покупать
con=с
conmigo=со мной
contenta=довольная|feliz, alegre|contento
contesta=отвечает|responde|contestar
contra=против, на
corre=бежит||correr
corren=бегут, бегают||correr
corriendo=бегом||correr
corta=режет||cortar
crees=считаешь, думаешь|piensas|creer
cuadros=картины|pinturas|cuadro
cuando=когда
cuánto=сколько
de=из, от; чей
debajo=под, внизу|abajo
decide=решает||decidir
deja=оставляет||dejar
del=из, от (de + el)
delante=впереди, перед|enfrente
delgado=худой|flaco
desayuna=завтракает||desayunar
desde=с, начиная с|de
despacio=медленно|lentamente
despierta=будит; просыпается||despertarse
después=потом, после|luego, más tarde
día=день
días=дни||día
dice=говорит|cuenta|decir
dieciocho=восемнадцать
dientes=зубы||diente
diez=десять
dinero=деньги|plata (Лат. Америка)
doce=двенадцать
don=дон (уважительно)|señor
dónde=где
dormir=спать
dos=два
ducha=душ; моется||ducharse
duerme=спит||dormir
el=он (артикль)
empieza=начинается|comienza|empezar
en=в, на
encantan=очень нравятся||encantar
encima=сверху|arriba, sobre
enfadado=сердитый|enojado
enferma=больная|mala|enfermo
ensalada=салат
entonces=тогда, и вот|luego
entra=входит||entrar
es=есть, является||ser
esconde=прячет||esconder
escucha=слушает|oye|escuchar
escuchar=слушать
ese=тот, этот
eso=это
esta=эта|este
está=находится; есть (состояние)||estar
estudia=учится||estudiar
euros=евро||euro
fantástica=фантастическая|estupenda, maravillosa|fantástico
favor=услуга, одолжение
fiesta=праздник|celebración
frío=холод
fuerte=сильный, крепкий; громко|potente
futuro=будущее
gallinas=курицы||gallina
gente=люди|personas
gigantes=великаны||gigante
gordo=толстый|grueso
gracias=спасибо
gran=большой, великий|enorme|grande
grande=большой|enorme
grandes=большие|enormes|grande
grita=кричит|chilla|gritar
gritan=кричат|chillan|gritar
gritos=крики|voces|grito
guitarra=гитара
gustan=нравятся||gustar
había=был, была||haber
habla=говорит||hablar
hables=говори (не говори)||hablar
hace=делает; о погоде||hacer
hacer=делать
hacia=к, в сторону|a
hambre=голод|apetito
hay=есть, имеется||haber
haz=сделай||hacer
hermano=брат
hermanos=братья||hermano
hijo=сын|niño
hombre=мужчина|señor
hora=час
hoy=сегодня
huevos=яйца||huevo
jarra=кувшин|cántaro
juega=играет||jugar
juntos=вместе||junto
la=она (артикль); её
ladrillos=кирпичи||ladrillo
lado=сторона
largos=длинные||largo
las=артикль (они)
le=ему, ей
leche=молоко
lee=читает||leer
leen=читают||leer
lejos=далеко
lenta=медленная||lento
león=лев
levanta=поднимает; встаёт||levantarse
libre=свободный|suelto
libros=книги||libro
liebre=заяц
llama=зовёт||llamar
llaman=называют, зовут||llamar
llega=приходит, приезжает||llegar
lleva=носит, несёт; отнеси||llevar
llora=плачет||llorar
lo=это, его
lobo=волк
lobos=волки||lobo
los=артикль (они); их
madera=дерево (материал)
madre=мать|mamá
malo=плохой|malvado
mamá=мама|madre
mano=рука, лапа|pata (у животных)
más=больше, ещё
mayor=старший, пожилой|viejo
me=меня, мне
mejor=лучше
mercado=рынок
meta=финиш|final
mete=кладёт, засовывает|pone|meter
metro=метро|subte (Аргентина)
mí=меня (после предлога)
mi=мой
miedo=страх|temor
mientras=пока, в то время как
minutos=минуты||minuto
mira=смотрит; смотри|ve|mirar
mirad=смотрите||mirar
mirar=смотреть|ver
molino=мельница
molinos=мельницы||molino
mucha=много|un montón de|mucho
mucho=много, очень|un montón
mueve=двигает||mover
mujer=женщина|señora
museo=музей
muy=очень
nadie=никто; никем
niña=девочка|chica
niño=мальчик, ребёнок|chico
no=нет, не
noche=ночь, вечер
nueva=новая||nuevo
nuevo=новый
nunca=никогда|jamás
ojos=глаза||ojo
oírte=слышать тебя||oír
olla=кастрюля|cazuela
orejas=уши||oreja
otra=другая, ещё одна||otro
otro=другой, ещё один
otros=другие||otro
oye=слышит|escucha|oír
padre=отец|papá
paja=солома
para=чтобы, для; останавливается
parque=парк|jardín
pasa=проходит, пробегает|cruza|pasar
paso=шаг
pequeño=маленький|chico
pequeños=маленькие|chicos|pequeño
pero=но
personas=люди, человека|gente|persona
piden=заказывают||pedir
pie=нога (ступня)
piensa=думает||pensar
pobre=бедный|sin dinero
poco=мало, немного|no mucho
pollitos=цыплята||pollo
pone=кладёт, ставит|mete|poner
por=по, через, из-за
pregunta=спрашивает; вопрос||preguntar
primer=первый||primero
primero=первый; сначала
pueblo=деревня, городок|aldea
puede=может||poder
puedo=могу||poder
puerta=дверь|entrada
que=что, который, чем
qué=что, какой
queda=встречается; остаётся||quedar
quieren=хотят||querer
quieres=хочешь||querer
rápida=быстрая|veloz|rápido
rápido=быстро, быстрый|veloz
ratón=мышь, мышонок|ratoncito
red=сеть
rica=богатая|con dinero|rico
ríe=смеётся||reírse
ríen=смеются||reírse
roja=красная||rojo
ropa=одежда
ruido=шум|sonido
sábado=суббота
sale=выходит|se va|salir
salir=выходить|irse
salta=прыгает|brinca|saltar
se=себя, -ся
sé=знаю||saber
segundo=второй
señor=господин, сеньор|hombre
ser=быть
sí=да
siempre=всегда
sienta=сажает; садится||sentarse
simpática=милая, приятная|amable, agradable|simpático
sol=солнце
son=есть, являются||ser
soñar=мечтать, видеть сны|imaginar
sopla=дует||soplar
soy=я (есть)||ser
su=его, её, их
sube=поднимается, садится верхом|monta|subir
suben=садятся верхом, поднимаются|montan|subir
suelo=пол, земля|tierra
sus=его, её (много)||su
también=тоже, также|además
tan=такой, так
tarde=поздно; день, вечер
teléfono=телефон|móvil
tejado=крыша
tener=иметь
tengo=у меня есть||tener
tercero=третий
tiempo=время; погода
tiene=имеет, у него есть||tener
tienen=имеют, у них есть||tener
tienes=у тебя есть||tener
toca=трогает; играет (на инструменте)||tocar
todos=все||todo
tortilla=испанский омлет
tortuga=черепаха
tostada=тост
trabaja=работает||trabajar
treinta=тридцать
tres=три
tú=ты
un=один, какой-то
una=одна, какая-то
unos=несколько, какие-то
usted=вы (вежливо)
va=идёт, едет||ir
vaca=корова
vago=ленивый|perezoso
van=идут, едут||ir
vas=идёшь, едешь||ir
vasos=стаканы||vaso
ve=видит||ver
ven=видят||ver
vender=продавать
venir=приехать, прийти
ventana=окно
verte=видеть тебя||ver
ves=видишь||ver
vestido=платье
vez=раз
viejo=старый|mayor, anciano
viento=ветер
visitan=посещают||visitar
vive=живёт||vivir
viven=живут||vivir
voy=иду, еду||ir
vuelve=возвращается|regresa|volver
y=и
ya=уже
yo=я
árbol=дерево
laura=Лаура (имя)
diego=Диего (имя)
méxico=Мексика
madrid=Мадрид
retiro=Ретиро (парк)
nasreddín=Насреддин
sancho=Санчо
panza=Панса (фамилия), «брюхо»
rocinante=Росинант
quijote=Кихот
mancha=Ла-Манча (область)`;
