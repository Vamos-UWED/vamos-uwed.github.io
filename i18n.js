'use strict';
// Перевод интерфейса. Русский текст в коде служит ключом. Строка: русский|o‘zbekcha|English. {} = любое число или имя.
// Правила, переводы слов и пояснения к заданиям остаются на русском.
const STRINGS = `Уроки|Darslar|Lessons
Студенческий проект. Это не официальный сайт UWED.|Talabalar loyihasi. Bu UWED rasmiy sayti emas.|A student project. This is not the official UWED website.
Помощник|Yordamchi|Coach
Чтение|O‘qish|Reading
Игры|O‘yinlar|Games
Письмо|Yozish|Writing
Тест|Test|Test
Рейтинг|Reyting|Leaderboard
Настройки|Sozlamalar|Settings
Админ|Admin|Admin
Мой профиль|Mening profilim|My profile
Войти|Kirish|Sign in
очков|ball|points
Ещё|Yana|More
Меню|Menyu|Menu
Быстрое меню|Tezkor menyu|Quick menu
Испанский с нуля до A1|Ispan tili noldan A1 gacha|Spanish from zero to A1
Короткое правило, слова, упражнения. Потом сказки, игры и разговор с AI.|Qisqa qoida, so‘zlar, mashqlar. Keyin ertaklar, o‘yinlar va AI bilan suhbat.|A short rule, words, exercises. Then stories, games and talking with AI.
Проверить знания и получить план|Bilimni tekshirish va reja olish|Check my level and get a plan
Начать: {}|Boshlash: {}|Start: {}
Продолжить: {}|Davom etish: {}|Continue: {}
Повторить ошибки ({})|Xatolarni takrorlash ({})|Review mistakes ({})
Повтор ошибок|Xatolarni takrorlash|Mistake review
Говорить с AI|AI bilan gaplashish|Talk with AI
Ты занимаешься|Sen|You have studied
-й день подряд.|kun ketma-ket shug‘ullanyapsan.|days in a row.
юнит {}: {}|yunit {}: {}|unit {}: {}
юнит {}|yunit {}|unit {}
неделя {}: {}|hafta {}: {}|week {}: {}
неделя {}|hafta {}|week {}
урок {}: {}|dars {}: {}|lesson {}: {}
урок {}|dars {}|lesson {}
мои ошибки: {}|mening xatolarim: {}|my mistakes: {}
мои ошибки|mening xatolarim|my mistakes
Юниты учебника|Darslik yunitlari|Textbook units
Недели курса|Kurs haftalari|Course weeks
Дополнительно|Qo‘shimcha|Extra
Дополнительные уроки A1|Qo‘shimcha A1 darslari|Extra A1 lessons
Темы, которых мало в учебнике, но они нужны в жизни.|Darslikda kam, lekin hayotda kerak mavzular.|Topics the textbook barely covers, but you need in real life.
Грамматика по неделям университетского курса.|Universitet kursi haftalari bo‘yicha grammatika.|Grammar by week of the university course.
Приветствия и фразы для урока|Salomlashish va dars iboralari|Greetings and classroom phrases
Рассказать о себе|O‘zing haqingda gapirish|Talk about yourself
Что ты хочешь делать и зачем|Nima qilmoqchisan va nega|What you want to do and why
Страны, города и погода|Davlatlar, shaharlar va ob-havo|Countries, cities and weather
Одежда, цвета, магазин|Kiyim, ranglar, do‘kon|Clothes, colours, shopping
Семья, друзья и вкусы|Oila, do‘stlar va didlar|Family, friends and tastes
Распорядок дня и время|Kun tartibi va vaqt|Daily routine and time
Еда и ресторан|Ovqat va restoran|Food and restaurants
Город, район и дорога|Shahar, mahalla va yo‘l|City, neighbourhood and directions
Опыт, умения и характер|Tajriba, ko‘nikma va fe’l-atvor|Experience, skills and character
Твои частые ошибки из практики|Amaliyotdagi tez-tez xatolar|Common mistakes from practice
Звуки, ударение, числа 0–100|Tovushlar, urg‘u, 0–100 sonlar|Sounds, stress, numbers 0–100
Местоимения, род, por и para|Olmoshlar, jins, por va para|Pronouns, gender, por and para
Два глагола «быть»|Ikki xil “bo‘lmoq” fe’li|The two verbs “to be”
Hay и está, вопросы, место|Hay va está, savollar, joy|Hay and está, questions, places
Большие числа, порядок, надо|Katta sonlar, tartib, kerak|Big numbers, order, have to
Ir a, внешность, цвета|Ir a, tashqi ko‘rinish, ranglar|Ir a, appearance, colours
Gustar, encantar, «мой» и «твой»|Gustar, encantar, “mening” va “sening”|Gustar, encantar, “my” and “your”
Дни, месяцы, время, рутина|Kunlar, oylar, vaqt, kun tartibi|Days, months, time, routine
Продукты, количество, привычки|Mahsulotlar, miqdor, odatlar|Food, quantities, habits
Блюда, «нести», безличное se|Taomlar, “olib bormoq”, shaxssiz se|Dishes, “carry”, impersonal se
Заменяем слова: кого и кому|So‘zlarni almashtiramiz: kimni, kimga|Replacing words: whom and to whom
Транспорт, услуги, предлоги|Transport, xizmatlar, predloglar|Transport, services, prepositions
Умею, хорошо и плохо, muy и mucho|Bilaman, yaxshi va yomon, muy va mucho|I can, well and badly, muy and mucho
Что уже было: pretérito perfecto|Nima bo‘lgan: pretérito perfecto|What has happened: pretérito perfecto
Кто-то, никто, что-то, ничего|Kimdir, hech kim, nimadir, hech narsa|Someone, no one, something, nothing
Комнаты, мебель, дела по дому|Xonalar, mebel, uy ishlari|Rooms, furniture, housework
Тело, здоровье, у врача|Tana, sog‘liq, shifokorda|Body, health, at the doctor
Аэропорт, гостиница, билеты|Aeroport, mehmonxona, chiptalar|Airport, hotel, tickets
Сравниваем: больше, меньше, как|Taqqoslaymiz: ko‘proq, kamroq, kabi|Comparing: more, less, as
Прямо сейчас: estar + gerundio|Hozirgi paytda: estar + gerundio|Right now: estar + gerundio
Договориться о встрече|Uchrashuvga kelishish|Arranging to meet
Просим и советуем: imperativo|So‘raymiz va maslahat beramiz: imperativo|Asking and advising: imperativo
Прошедшее: pretérito indefinido|O‘tgan zamon: pretérito indefinido|The past: pretérito indefinido
Бык сидит за партой в классе, на доске написано ¿Qué tal hoy?|Buqa sinfda partada o‘tiribdi, doskada ¿Qué tal hoy? yozilgan|A bull at a school desk, the board says ¿Qué tal hoy?
{} из 3 звёзд|3 yulduzdan {} tasi|{} of 3 stars
Проверит, что ты уже знаешь, составит план и ответит на вопросы.|Nimani bilishingni tekshiradi, reja tuzadi va savollarga javob beradi.|Checks what you know, builds a plan and answers questions.
С чего начать?|Nimadan boshlash kerak?|Where to start?
Ответь на {} коротких вопросов, это около 5 минут. Не знаешь ответа, так и нажми. Потом я составлю план на две недели.|{} ta qisqa savolga javob ber, taxminan 5 daqiqa. Bilmasang, shuni bos. Keyin ikki haftalik reja tuzaman.|Answer {} short questions, about 5 minutes. If you don't know, just say so. Then I will make a two-week plan.
Проверить мои знания|Bilimimni tekshirish|Check my level
Я начинаю с нуля|Men noldan boshlayman|I'm starting from zero
Спроси помощника|Yordamchidan so‘ra|Ask the coach
С чего начать сегодня?|Bugun nimadan boshlay?|What should I start with today?
Что у меня получается хуже всего?|Menda nima eng yomon chiqyapti?|What am I worst at?
Объясни разницу между ser и estar|Ser va estar farqini tushuntir|Explain the difference between ser and estar
Дай 5 фраз для знакомства|Tanishuv uchun 5 ta ibora ber|Give me 5 phrases for meeting people
Спросить|So‘rash|Ask
Напиши вопрос|Savolingni yoz|Write a question
Вопрос помощнику|Yordamchiga savol|Question for the coach
Сказки, басни и рассказы на простом испанском. Наведи на слово или нажми на него, и увидишь перевод.|Oddiy ispan tilidagi ertaklar, masallar va hikoyalar. So‘z ustiga olib bor yoki bos, tarjimasi chiqadi.|Tales, fables and stories in simple Spanish. Point at a word or tap it to see the translation.
Легко|Oson|Easy
Легко ✓|Oson ✓|Easy ✓
Чуть сложнее|Biroz qiyinroq|A bit harder
Чуть сложнее ✓|Biroz qiyinroq ✓|A bit harder ✓
Басня Эзопа|Ezop masali|Aesop's fable
Восточная история|Sharq hikoyasi|Eastern tale
Старая басня|Eski masal|Old fable
Сказка|Ertak|Fairy tale
По роману Сервантеса|Servantes romani asosida|Based on Cervantes' novel
Современный рассказ|Zamonaviy hikoya|Modern story
Мои слова|Mening so‘zlarim|My words
Пока пусто. Нажми на слово в тексте и выбери «В мои слова».|Hozircha bo‘sh. Matndagi so‘zni bos va “So‘zlarimga” tugmasini tanla.|Nothing yet. Tap a word in a text and choose “Add to my words”.
Добавь хотя бы 4 слова, и появится тренировка.|Kamida 4 ta so‘z qo‘sh, shunda mashq paydo bo‘ladi.|Add at least 4 words to unlock practice.
В мои слова|So‘zlarimga|Add to my words
В словаре ✓|Lug‘atda ✓|Saved ✓
В тексте:|Matnda:|In the text:
Синонимы:|Sinonimlar:|Synonyms:
Сочетание слов|So‘z birikmasi|Phrase
← Все тексты|← Barcha matnlar|← All texts
Слушать весь текст|Butun matnni tinglash|Listen to the whole text
Стоп|To‘xtatish|Stop
Проверь себя|O‘zingni tekshir|Check yourself
Слушать абзац {}|{}-abzasni tinglash|Listen to paragraph {}
Перевод|Tarjima|Translation
Следующий текст|Keyingi matn|Next text
Выбери тему и игру. Слова из твоих уроков.|Mavzu va o‘yinni tanla. So‘zlar darslaringdan.|Pick a topic and a game. The words come from your lessons.
Все темы|Barcha mavzular|All topics
Мои ошибки|Mening xatolarim|My mistakes
Дождь слов|So‘zlar yomg‘iri|Word rain
Слово падает. Успей выбрать перевод, пока оно не коснулось пола.|So‘z tushyapti. Yerga tegmasdan tarjimasini tanla.|A word is falling. Pick the translation before it lands.
Пары|Juftliklar|Pairs
Открывай карточки и соединяй слово с переводом.|Kartochkalarni och va so‘zni tarjimasi bilan juftla.|Flip cards and match each word with its translation.
El или La|El yoki La|El or La
45 секунд. Мужской или женский род? Чем быстрее, тем больше очков.|45 soniya. Erkak yoki ayol jinsi? Qancha tez bo‘lsa, shuncha ko‘p ball.|45 seconds. Masculine or feminine? The faster, the more points.
Колесо глаголов|Fe’llar g‘ildiragi|Verb wheel
Крути колесо, получай лицо и глагол, выбирай форму.|G‘ildirakni aylantir, shaxs va fe’lni ol, shaklini tanla.|Spin the wheel, get a person and a verb, pick the form.
Говори вслух, AI проверит. Вопросы только на испанском, разбор ошибок на русском.|Ovoz chiqarib gapir, AI tekshiradi. Savollar faqat ispancha, xatolar tahlili o‘zbekcha.|Speak out loud, AI checks. Questions only in Spanish, feedback in English.
Устный экзамен|Og‘zaki imtihon|Oral exam
Три вопроса по теме. За каждый до 5 баллов, всего 15.|Mavzu bo‘yicha uchta savol. Har biriga 5 ballgacha, jami 15.|Three questions on the topic. Up to 5 points each, 15 in total.
Начать|Boshlash|Start
Повтори за мной|Ortimdan takrorla|Repeat after me
Послушай фразу и повтори. Увидишь, какие слова распознались.|Iborani tingla va takrorla. Qaysi so‘zlar tanilganini ko‘rasan.|Listen and repeat. You will see which words were recognised.
Диалоги с AI|AI bilan dialoglar|Dialogues with AI
В ресторане|Restoranda|At a restaurant
Закажи обед и попроси счёт|Tushlik buyur va hisobni so‘ra|Order lunch and ask for the bill
Закажи обед и попроси счёт. Отвечай по-испански, можно коротко.|Tushlik buyur va hisobni so‘ra. Ispancha javob ber, qisqa bo‘lsa ham mayli.|Order lunch and ask for the bill. Answer in Spanish, short is fine.
В магазине одежды|Kiyim do‘konida|In a clothes shop
Выбери вещь, цвет и узнай цену|Kiyim va rangini tanla, narxini so‘ra|Choose an item and a colour, ask the price
На улице|Ko‘chada|In the street
Спроси дорогу к метро|Metroga yo‘lni so‘ra|Ask the way to the metro
Новый друг|Yangi do‘st|A new friend
Познакомься и расскажи о себе|Tanish va o‘zing haqingda gapir|Meet and talk about yourself
Преподаватель|O‘qituvchi|Teacher
Спокойная беседа, как на устном|Og‘zakidagidek xotirjam suhbat|A calm chat, like in the oral exam
{}. Отвечай по-испански, можно коротко.|{}. Ispancha javob ber, qisqa bo‘lsa ham mayli.|{}. Answer in Spanish, short is fine.
Пиши сам, без вариантов ответа. Буквы с ударением есть под полем.|O‘zing yoz, javob variantlarisiz. Urg‘uli harflar maydon ostida.|Write on your own, no options. Accented letters are under the field.
Фразы целиком|To‘liq iboralar|Whole phrases
Переведи с русского или исправь ошибку. Пишешь всю фразу сам.|Rus tilidan tarjima qil yoki xatoni tuzat. Butun iborani o‘zing yozasan.|Translate from Russian or fix the mistake. You write the whole phrase.
Впиши слово|So‘zni yoz|Fill in the word
10 заданий: формы глаголов и слова из урока.|10 ta topshiriq: fe’l shakllari va darsdagi so‘zlar.|10 tasks: verb forms and words from the lesson.
Напиши текст|Matn yoz|Write a text
Есть план и полезные фразы. AI найдёт ошибки и поставит баллы.|Reja va foydali iboralar bor. AI xatolarni topadi va ball qo‘yadi.|There is an outline and useful phrases. AI finds mistakes and gives points.
Расскажи о себе|O‘zing haqingda gapir|Introduce yourself
Опиши свою семью|Oilangni tasvirla|Describe your family
Твой обычный день|Oddiy kuning|Your usual day
Твой город или район|Shahring yoki mahallang|Your city or area
Опиши друга или подругу|Do‘stingni tasvirla|Describe a friend
Пригласи друга в гости|Do‘stingni mehmonga chaqir|Invite a friend over
Любимое блюдо|Sevimli taom|Favourite dish
Планы на выходные или лето|Dam olish yoki yoz rejalari|Weekend or summer plans
Что ты сделал сегодня|Bugun nima qilding|What you did today
Зачем тебе испанский|Ispan tili senga nega kerak|Why you need Spanish
{}. Есть черновик|{}. Qoralama bor|{}. Draft saved
{}. Примерно {} слов или больше.|{}. Taxminan {} so‘z yoki ko‘proq.|{}. About {} words or more.
Тест на 15 баллов|15 ballik test|15-point test
15 вопросов по выбранным темам. В конце увидишь, какую тему повторить.|Tanlangan mavzular bo‘yicha 15 savol. Oxirida qaysi mavzuni takrorlashni ko‘rasan.|15 questions on the chosen topics. At the end you see what to review.
Начать тест|Testni boshlash|Start the test
Снять всё|Hammasini olib tashlash|Clear all
Выбрать всё|Hammasini tanlash|Select all
Очки даются за верные ответы, игры, чтение и разговор.|Ballar to‘g‘ri javoblar, o‘yinlar, o‘qish va suhbat uchun beriladi.|You get points for correct answers, games, reading and speaking.
Эта неделя|Bu hafta|This week
Всё время|Butun davr|All time
Пока пусто. Сделай один урок и будешь первым.|Hozircha bo‘sh. Bitta darsni bajar va birinchi bo‘l.|Nothing yet. Do one lesson and be the first.
Уроков:|Darslar:|Lessons:
Загружаю|Yuklanmoqda|Loading
Загружаю…|Yuklanmoqda…|Loading…
Войди, чтобы увидеть рейтинг и попасть в него.|Reytingni ko‘rish va unga kirish uchun akkauntga kir.|Sign in to see the leaderboard and join it.
Рейтинг появится, когда у платформы будет вход. Сейчас прогресс хранится только у тебя.|Reyting platformada kirish paydo bo‘lganda chiqadi. Hozir natijalar faqat senda saqlanadi.|The leaderboard appears once sign-in is set up. For now progress is stored only on your device.
Чтобы тебя узнали,|Seni tanishlari uchun|So people recognise you,
впиши имя и выбери аватарку|ismingni yoz va avatar tanla|add a name and pick an avatar
Рейтинг сейчас не загрузился. Обнови страницу.|Reyting yuklanmadi. Sahifani yangila.|The leaderboard did not load. Refresh the page.
Профиль|Profil|Profile
Имя, которое видят другие|Boshqalar ko‘radigan ism|Name others see
Аватарка|Avatar|Avatar
Загрузить фото|Rasm yuklash|Upload a photo
Аккаунт|Akkaunt|Account
Ты вошёл через аккаунт Claude. Прогресс сохраняется в нём.|Claude akkaunti orqali kirgansan. Natijalar unda saqlanadi.|You are signed in with your Claude account. Progress is saved there.
Ты вошёл как|Sen kirgan akkaunt:|Signed in as
Войти через Google|Google orqali kirish|Continue with Google
Войти через Apple|Apple orqali kirish|Continue with Apple
Почта|Pochta|Email
Прислать ссылку для входа|Kirish havolasini yuborish|Send me a sign-in link
Войти не получилось. Попробуй ещё раз.|Kirib bo‘lmadi. Yana urinib ko‘r.|Sign-in failed. Try again.
Открываю вход…|Kirish ochilmoqda…|Opening sign-in…
Письмо отправлено. Открой ссылку из него.|Xat yuborildi. Undagi havolani och.|Email sent. Open the link in it.
Войди, чтобы прогресс был на всех устройствах, а ты был в рейтинге. Без входа всё хранится только в этом браузере.|Natijalar barcha qurilmalarda bo‘lishi va reytingga kirish uchun akkauntga kir. Kirmasang, hammasi faqat shu brauzerda saqlanadi.|Sign in to keep progress on all devices and join the leaderboard. Without it everything stays in this browser.
Прогресс хранится в этом браузере.|Natijalar shu brauzerda saqlanadi.|Progress is stored in this browser.
Вход ещё не подключён. Прогресс хранится в этом браузере.|Kirish hali ulanmagan. Natijalar shu brauzerda saqlanadi.|Sign-in is not set up yet. Progress is stored in this browser.
Выйти|Chiqish|Sign out
Удалить аккаунт|Akkauntni o‘chirish|Delete account
Точно удалить аккаунт?|Akkaunt rostdan o‘chirilsinmi?|Really delete the account?
Политика конфиденциальности|Maxfiylik siyosati|Privacy policy
Сохранено|Saqlandi|Saved
Не удалось открыть картинку|Rasm ochilmadi|Could not open the image
Не получилось. Попробуй ещё раз.|Bo‘lmadi. Yana urinib ko‘r.|That did not work. Try again.
Не получилось|Bo‘lmadi|Did not work
Язык|Til|Language
Меняется язык меню, кнопок и ответов AI. Правила и переводы слов пока на русском.|Menyu, tugmalar va AI javoblari tili o‘zgaradi. Qoidalar va so‘z tarjimalari hozircha rus tilida.|This changes menus, buttons and AI answers. Rules and word translations are in Russian for now.
Звук и вид|Ovoz va ko‘rinish|Sound and look
Скорость речи|Nutq tezligi|Speech speed
Обычная|Oddiy|Normal
Медленная|Sekin|Slow
Очень медленная|Juda sekin|Very slow
Тема карточек|Kartochkalar mavzusi|Card theme
Как в системе|Tizimdagidek|Same as system
Светлая|Yorug‘|Light
Тёмная|Qorong‘i|Dark
Анимация|Animatsiya|Animation
Включена|Yoqilgan|On
Выключена|O‘chirilgan|Off
Мои данные|Mening ma’lumotlarim|My data
Очки, уроки, ошибки и план. Удалить их можно в любой момент, вернуть нельзя.|Ballar, darslar, xatolar va reja. Ularni istalgan payt o‘chirish mumkin, qaytarib bo‘lmaydi.|Points, lessons, mistakes and plan. You can delete them any time, but not get them back.
Начать прогресс заново|Noldan boshlash|Reset my progress
Точно удалить весь прогресс?|Barcha natijalar rostdan o‘chirilsinmi?|Really delete all progress?
Кто занимается, сколько сделал и где ошибается.|Kim shug‘ullanadi, qancha qildi va qayerda xato qiladi.|Who studies, how much they did and where they make mistakes.
Эта страница только для владельца платформы.|Bu sahifa faqat platforma egasi uchun.|This page is only for the platform owner.
Учеников|O‘quvchilar|Students
Были за сутки|Bir kunda kirganlar|Active today
Были за неделю|Bir haftada kirganlar|Active this week
Заданий сделано|Bajarilgan topshiriqlar|Tasks done
Ученик|O‘quvchi|Student
Очки|Ballar|Points
За неделю|Hafta davomida|This week
Задания|Topshiriqlar|Tasks
Верно|To‘g‘ri|Correct
Минут|Daqiqa|Minutes
Последний раз|Oxirgi marta|Last seen
Без имени|Ismsiz|No name
Найти по имени или почте|Ism yoki pochta bo‘yicha qidirish|Search by name or email
Никого не нашлось|Hech kim topilmadi|No one found
Список сейчас не загрузился. Обнови страницу.|Ro‘yxat yuklanmadi. Sahifani yangila.|The list did not load. Refresh the page.
Прочитал текстов:|O‘qigan matnlar:|Texts read:
Устных ответов:|Og‘zaki javoblar:|Spoken answers:
Письменных работ:|Yozma ishlar:|Written texts:
Слов в словаре:|Lug‘atdagi so‘zlar:|Saved words:
Темы|Mavzular|Topics
Заданий ещё нет|Hali topshiriq yo‘q|No tasks yet
По дням|Kunlar bo‘yicha|By day
Пока пусто|Hozircha bo‘sh|Nothing yet
На главную|Bosh sahifaga|Go to the main page
Вход для админа|Admin kirishi|Admin sign-in
Придумай логин и пароль|Login va parol o‘ylab top|Create a login and password
Пароль от 10 символов. Запиши его, восстановить нельзя.|Parol kamida 10 ta belgi. Yozib qo‘y, tiklab bo‘lmaydi.|At least 10 characters. Write it down, it cannot be recovered.
Логин|Login|Login
Пароль|Parol|Password
Сохранить|Saqlash|Save
Неверный логин или пароль.|Login yoki parol noto‘g‘ri.|Wrong login or password.
Выйти из админки|Admindan chiqish|Leave admin
Последние тесты:|Oxirgi testlar:|Latest tests:
Сбросить имя и аватарку|Ism va avatarni tozalash|Reset name and avatar
← Все уроки|← Barcha darslar|← All lessons
Правило|Qoida|Rule
Слова|So‘zlar|Words
Упражнения|Mashqlar|Exercises
Дальше: слова|Keyingisi: so‘zlar|Next: words
Дальше|Keyingisi|Next
Нажми на слово, чтобы его услышать.|Eshitish uchun so‘zni bos.|Tap a word to hear it.
Начать упражнения|Mashqlarni boshlash|Start the exercises
✕ Выйти|✕ Chiqish|✕ Exit
Выбери правильный вариант|To‘g‘ri variantni tanla|Choose the right option
Проверить|Tekshirish|Check
Почти! Правильно так:|Deyarli! To‘g‘risi:|Almost! The right answer:
Нет, правильно:|Yo‘q, to‘g‘risi:|No, the right answer:
Не знаю|Bilmayman|I don't know
Объясни проще (AI)|Osonroq tushuntir (AI)|Explain it simply (AI)
Ответ|Javob|Answer
Собери фразу|Iborani tuz|Build the phrase
Нажми на слово с ошибкой|Xato so‘zni bos|Tap the word with the mistake
Послушай и собери фразу|Tingla va iborani tuz|Listen and build the phrase
Послушать|Tinglash|Listen
Послушать: {}|Tinglash: {}|Listen: {}
Показать перевод|Tarjimani ko‘rsatish|Show translation
Переведи на испанский|Ispan tiliga tarjima qil|Translate into Spanish
Тут одна ошибка. Напиши фразу правильно|Bu yerda bitta xato bor. Iborani to‘g‘ri yoz|There is one mistake. Write the phrase correctly
Сравни с образцом:|Namuna bilan solishtir:|Compare with the model:
Проверить мой вариант (AI)|Mening variantimni tekshirish (AI)|Check my version (AI)
Думаю…|O‘ylayapman…|Thinking…
Думаю|O‘ylayapman|Thinking
Найди пары|Juftlarini top|Match the pairs
Что это значит?|Bu nimani bildiradi?|What does it mean?
Следи за ударением и ñ:|Urg‘u va ñ harfiga e’tibor ber:|Mind the accents and ñ:
Верно:|To‘g‘ri:|Correct:
Промахов:|Xatolar:|Misses:
Без единой ошибки!|Birorta ham xatosiz!|Not a single mistake!
Верно с первого раза: {} из {}.|Birinchi urinishda to‘g‘ri: {} / {}.|Right first time: {} of {}.
Поговорить на эту тему|Shu mavzuda gaplashish|Talk about this topic
Теперь говорить с AI|Endi AI bilan gaplashish|Now talk with AI
Ещё 10 заданий|Yana 10 ta topshiriq|10 more tasks
Ещё письмо|Yana yozish|More writing
К урокам|Darslarga|To lessons
Ещё раз, и получится|Yana bir bor, va bo‘ladi|One more time and you'll get it
Повторить слабую тему|Zaif mavzuni takrorlash|Review the weak topic
← Игры|← O‘yinlar|← Games
Жизни: {}|Jonlar: {}|Lives: {}
Ходов: {}|Yurishlar: {}|Moves: {}
{} из {}|{} / {}|{} of {}
Закрытая карточка|Yopiq kartochka|Face-down card
{} с|{} s|{} s
Можно стрелками ← →|← → tugmalari bilan ham bo‘ladi|You can use the ← → keys
Раунд {} из {}|{}-raund / {}|Round {} of {}
Крутить|Aylantirish|Spin
Поймано слов: {}.|Ushlangan so‘zlar: {}.|Words caught: {}.
Ещё раз|Yana bir marta|Again
Другие игры|Boshqa o‘yinlar|Other games
Все пары за {} ходов.|Barcha juftliklar {} yurishda.|All pairs in {} moves.
Верно: {}, ошибок: {}.|To‘g‘ri: {}, xato: {}.|Correct: {}, wrong: {}.
Правильных форм: {} из {}.|To‘g‘ri shakllar: {} / {}.|Correct forms: {} of {}.
Вопрос {} из {}, баллы: {}|{}-savol / {}, ball: {}|Question {} of {}, points: {}
Не понял, проще|Tushunmadim, osonroq|I don't get it, simpler
Нажми и говори по-испански. Нажми ещё раз, когда закончишь.|Bos va ispancha gapir. Tugatganda yana bos.|Tap and speak Spanish. Tap again when you finish.
Микрофон тут недоступен. Напиши ответ или продиктуй его с клавиатуры телефона.|Bu yerda mikrofon ishlamaydi. Javobni yoz yoki telefon klaviaturasidan aytib yozdir.|The microphone is not available here. Type your answer or dictate it with your phone keyboard.
Подключаю микрофон…|Mikrofon ulanmoqda…|Connecting the microphone…
Слушаю… Нажми, когда закончишь.|Eshityapman… Tugatganda bos.|Listening… Tap when you finish.
Микрофон не включился. Нажми ещё раз.|Mikrofon yoqilmadi. Yana bos.|The microphone did not start. Tap again.
Проверить с AI|AI bilan tekshirish|Check with AI
Говорить|Gapirish|Speak
Здесь появится то, что ты сказал. Можно и написать.|Aytganlaring shu yerda chiqadi. Yozsang ham bo‘ladi.|What you say appears here. You can type too.
Твой ответ по-испански|Ispancha javobing|Your answer in Spanish
Можно ответить так, повтори вслух:|Shunday javob berish mumkin, ovoz chiqarib takrorla:|You could say this, repeat it aloud:
Следующий вопрос|Keyingi savol|Next question
Ответить ещё раз|Yana javob berish|Answer again
AI ещё загружается, нажми через пару секунд.|AI yuklanmoqda, bir necha soniyadan keyin bos.|AI is still loading, try in a couple of seconds.
AI слушает твой ответ|AI javobingni eshityapti|AI is checking your answer
AI читает твой текст|AI matningni o‘qiyapti|AI is reading your text
AI подбирает порядок уроков…|AI darslar tartibini tanlayapti…|AI is choosing the lesson order…
AI выключен для этой страницы. Разреши доступ к Claude и обнови страницу.|Bu sahifa uchun AI o‘chirilgan. Claude’ga ruxsat ber va sahifani yangila.|AI is off for this page. Allow access to Claude and refresh.
Слишком много запросов. Подожди немного и попробуй ещё раз.|So‘rovlar juda ko‘p. Biroz kut va yana urinib ko‘r.|Too many requests. Wait a little and try again.
Войди в Claude заново.|Claude’ga qaytadan kir.|Sign in to Claude again.
Войди в аккаунт, и AI заработает.|Akkauntga kir, shunda AI ishlaydi.|Sign in and AI will work.
На сегодня вопросы к AI закончились. Завтра будут новые.|Bugungi AI savollari tugadi. Ertaga yangilari bo‘ladi.|You have used today's AI questions. More tomorrow.
AI сейчас не ответил. Нажми ещё раз.|AI javob bermadi. Yana bos.|AI did not answer. Tap again.
AI работает, когда страница открыта в Claude под твоим аккаунтом.|AI sahifa Claude’da sening akkaunting bilan ochilganda ishlaydi.|AI works when the page is open in Claude under your account.
AI ещё не подключён к этому сайту.|AI hali bu saytga ulanmagan.|AI is not connected to this site yet.
Итог|Natija|Result
¡Fantástico! Так и говори на экзамене.|¡Fantástico! Imtihonda ham shunday gapir.|¡Fantástico! Speak just like this in the exam.
Хорошая тренировка. Повтори образцы вслух и попробуй ещё раз.|Yaxshi mashq. Namunalarni ovoz chiqarib takrorla va yana urinib ko‘r.|Good practice. Repeat the models aloud and try again.
Новые вопросы|Yangi savollar|New questions
¡Perfecto! Всё понятно.|¡Perfecto! Hammasi tushunarli.|¡Perfecto! Everything is clear.
Фраза {} из {}|{}-ibora / {}|Phrase {} of {}
Сравнить|Solishtirish|Compare
Отправить|Yuborish|Send
← Письмо|← Yozish|← Writing
Показать пример|Namunani ko‘rsatish|Show an example
Пример. Не списывай, а напиши про себя:|Namuna. Ko‘chirma, o‘zing haqingda yoz:|An example. Don't copy it, write about yourself:
Слов: {}|So‘zlar: {}|Words: {}
Твой текст по-испански|Ispancha matning|Your text in Spanish
Твой текст без ошибок:|Matning xatolarsiz:|Your text without mistakes:
Исправь текст сам и проверь ещё раз.|Matnni o‘zing tuzat va yana tekshir.|Fix the text yourself and check again.
Учить мои слова|So‘zlarimni o‘rganish|Practise my words
Удалить: {}|O‘chirish: {}|Remove: {}
Проверка знаний|Bilimni tekshirish|Level check
Твой уровень|Sening darajang|Your level
Самое начало|Eng boshi|Very beginning
A1: первые шаги|A1: ilk qadamlar|A1: first steps
A1: середина|A1: o‘rtasi|A1: halfway
A1: почти готов|A1: deyarli tayyor|A1: almost there
Верных ответов:|To‘g‘ri javoblar:|Correct answers:
Эти темы стоит подтянуть:|Bu mavzularni mustahkamlash kerak:|These topics need work:
Проверить ещё раз|Yana tekshirish|Check again
Настрой план|Rejani sozla|Set up the plan
Цель|Maqsad|Goal
Выучить с нуля|Noldan o‘rganish|Learn from zero
Сдать экзамен|Imtihon topshirish|Pass an exam
Поехать в поездку|Sayohatga borish|Travel
Начать говорить|Gapira boshlash|Start speaking
Минут в день|Kuniga daqiqa|Minutes a day
Составить новый план|Yangi reja tuzish|Make a new plan
Нажми «Составить новый план», чтобы применить.|Qo‘llash uchun “Yangi reja tuzish”ni bos.|Press “Make a new plan” to apply.
Весь план сделан. ¡Olé! Проверь знания ещё раз и составь новый.|Reja to‘liq bajarildi. ¡Olé! Bilimingni yana tekshir va yangisini tuz.|The whole plan is done. ¡Olé! Check your level again and make a new one.
План на 14 дней|14 kunlik reja|14-day plan
Весь план|Butun reja|Full plan
День {}|{}-kun|Day {}
сейчас|hozir|now
Урок|Dars|Lesson
Игра на слова|So‘z o‘yini|Word game
Speaking: 3 вопроса|Speaking: 3 ta savol|Speaking: 3 questions
Письмо: одно упражнение|Yozish: bitta mashq|Writing: one exercise
Сделано: {}|Bajarildi: {}|Done: {}
{}. В учебнике со страницы {}.|{}. Darslikda {}-betdan.|{}. In the textbook from page {}.
Неделя {}. {}.|{}-hafta. {}.|Week {}. {}.
Подробнее в книгах курса: {}|Batafsil kurs kitoblarida: {}|More in the course books: {}
Тренажёр|Mashq zali|Practice gym
Мой прогресс|Natijalarim|My progress
Уровень|Daraja|Level
Садись, поехали! Уроки, сказки, игры и разговор с AI.|O‘tir, ketdik! Darslar, ertaklar, o‘yinlar va AI bilan suhbat.|Hop on! Lessons, tales, games and talks with AI.
Проверить знания|Bilimni tekshirish|Check my level
До следующего уровня: {}|Keyingi darajagacha: {}|To the next level: {}
Дней подряд:|Ketma-ket kunlar:|Day streak:
Монеты:|Tangalar:|Coins:
Цели на сегодня|Bugungi maqsadlar|Today’s goals
Набери очки за день|Kunlik ochkoni yig‘|Reach your daily points
Реши {} заданий|{} ta topshiriq bajar|Do {} tasks
Сыграй в 2 игры|2 ta o‘yin o‘yna|Play 2 games
Сыграй в 15 игр|15 ta o‘yin o‘yna|Play 15 games
Сделай 1 письменное задание|1 ta yozma ish qil|Do 1 writing task
Сделай {} письменных заданий|{} ta yozma ish qil|Do {} writing tasks
Прочитай 1 текст|1 ta matn o‘qi|Read 1 text
Прочитай {} текста|{} ta matn o‘qi|Read {} texts
Прочитай {} текстов|{} ta matn o‘qi|Read {} texts
Повтори {} карточек|{} ta kartochkani takrorla|Review {} cards
Пройди 2 тренажёра|2 ta mashqni bajar|Finish 2 drills
Пройди 15 тренажёров|15 ta mashqni bajar|Finish 15 drills
Пройди урок на 3 звезды|Darsni 3 yulduzga bajar|Finish a lesson with 3 stars
Пройди 5 уроков на 3 звезды|5 ta darsni 3 yulduzga bajar|Finish 5 lessons with 3 stars
Скажи 1 фразу вслух|1 ta gapni ovoz chiqarib ayt|Say 1 phrase aloud
Выполни все цели и открой сундук: +{}|Hamma maqsadni bajar va sandiqni och: +{}|Finish all goals to open the chest: +{}
Открыть сундук: +{}|Sandiqni ochish: +{}|Open the chest: +{}
Сундук открыт. Новые цели скоро.|Sandiq ochildi. Yangi maqsadlar tez orada.|Chest opened. New goals soon.
Цель выполнена!|Maqsad bajarildi!|Goal reached!
Бык на шариках|Sharlardagi buqa|Balloon bull
Угадай слово по буквам. Каждая ошибка лопает шарик.|So‘zni harflab top. Har bir xato bitta sharni yoradi.|Guess the word by letters. Every mistake pops a balloon.
Поезд фраз|Gaplar poyezdi|Phrase train
Собери фразу, пока поезд не ушёл.|Poyezd ketguncha gapni tuz.|Build the phrase before the train leaves.
Верно или нет|To‘g‘rimi yoki yo‘q|True or false
45 секунд. Перевод правильный или бык хитрит?|45 soniya. Tarjima to‘g‘rimi yoki buqa aldayaptimi?|45 seconds. Is the translation right, or is the bull tricking you?
Угадай на слух|Eshitib top|Guess by ear
Слушай слово и выбирай перевод.|So‘zni tingla va tarjimasini tanla.|Hear a word and choose its meaning.
Гонка недели|Hafta poygasi|Race of the week
Зал славы|Shon-sharaf zali|Hall of fame
Все очки с первого дня.|Birinchi kundan beri barcha ochkolar.|All points since day one.
До конца недели: {} дн. {} ч.|Hafta oxirigacha: {} kun {} soat|Week ends in: {} d {} h
До конца недели: {} ч.|Hafta oxirigacha: {} soat|Week ends in: {} h
Реши одно задание, и ты появишься здесь.|Bitta topshiriq bajar, shu yerda paydo bo‘lasan.|Do one task and you will appear here.
Ты призрак, поэтому тебя тут нет.|Sen arvohsan, shuning uchun bu yerda yo‘qsan.|You are a ghost, so you are not here.
Ты скрыт из рейтинга в настройках.|Sozlamalarda reytingdan yashiringansan.|You are hidden from the leaderboard in settings.
Одеть быка|Buqani kiyintirish|Dress the bull
Показывать меня в рейтинге|Meni reytingda ko‘rsatish|Show me on the leaderboard
Да|Ha|Yes
Нет|Yo‘q|No
Учёба|O‘qish|Learning
Цель на день|Kunlik maqsad|Daily goal
{} очков|{} ochko|{} points
Проверка ударений|Urg‘u tekshiruvi|Accent check
Мягкая|Yumshoq|Easy
Строгая|Qattiq|Strict
Строгая: ответ без ударений и ñ считается ошибкой.|Qattiq: urg‘u va ñ bo‘lmasa, javob xato hisoblanadi.|Strict: an answer without accents and ñ is wrong.
Вид|Ko‘rinish|Look
Цвета|Ranglar|Colours
Азулехо|Azulexo|Azulejo
Фламенко|Flamenko|Flamenco
Море|Dengiz|Sea
Сельва|Selva|Jungle
Размер текста|Matn o‘lchami|Text size
Обычный|Oddiy|Normal
Мелкий|Kichik|Small
Крупный|Katta|Large
Очень крупный|Juda katta|Very large
Буквы на фоне|Fondagi harflar|Background letters
Летают|Uchadi|Flying
Убрать|Olib tashlash|Off
Звук|Ovoz|Sound
Звуки ответов|Javob tovushlari|Answer sounds
Включены|Yoqilgan|On
Выключены|O‘chirilgan|Off
Произносить фразы самому|Gaplarni avtomatik aytish|Read phrases aloud
Только на слух|Faqat tinglashda|In listening tasks
Всегда|Doim|Always
Никогда|Hech qachon|Never
Испанский голос|Ispancha ovoz|Spanish voice
Проверить голос|Ovozni tekshirish|Test the voice
Скачать прогресс|Natijani yuklab olish|Download progress
Сменить пароль|Parolni almashtirish|Change password
Задания каждый раз новые, они не заканчиваются. 75% верных ответов открывают следующий уровень.|Topshiriqlar har safar yangi, ular tugamaydi. 75% to‘g‘ri javob keyingi darajani ochadi.|Tasks are new every time and never run out. 75% correct opens the next level.
Карточки|Kartochkalar|Flashcards
Умное повторение слов. Начни с новых слов.|So‘zlarni aqlli takrorlash. Yangi so‘zlardan boshla.|Smart word review. Start with new words.
Умное повторение слов. Пора повторить: {}|So‘zlarni aqlli takrorlash. Takrorlash kerak: {}|Smart word review. Due now: {}
Повторять|Takrorlash|Review
Без остановки|To‘xtovsiz|Non-stop
Всё вперемешку, три жизни.|Hammasi aralash, uchta jon.|Everything mixed, three lives.
Рекорд: {}|Rekord: {}|Best: {}
Рекорд:|Rekord:|Best:
Новый рекорд!|Yangi rekord!|New record!
Играть|O‘ynash|Play
Глаголы|Fe’llar|Verbs
60 глаголов, 4 времени. От hablar до прошедшего.|60 ta fe’l, 4 ta zamon. Hablardan o‘tgan zamongacha.|60 verbs, 4 tenses. From hablar to the past.
Уровень {} из {}|{}-daraja, jami {}|Level {} of {}
Уровень {} пройден|{}-daraja o‘tildi|Level {} done
Уровень {} ✓|{}-daraja ✓|Level {} ✓
Уровень {}|{}-daraja|Level {}
Легче|Osonroq|Easier
Числа|Sonlar|Numbers
От 1 до 100 000. Читай, слушай, пиши.|1 dan 100 000 gacha. O‘qi, tingla, yoz.|From 1 to 100,000. Read, listen, write.
Который час|Soat necha|What time is it
Живые часы и фразы про время.|Jonli soat va vaqt haqida gaplar.|A live clock and phrases about time.
Артикли|Artikllar|Articles
El, la, los, las, множественное число и прилагательные.|El, la, los, las, ko‘plik va sifatlar.|El, la, los, las, plurals and adjectives.
Даты|Sanalar|Dates
Дни недели, месяцы, годы.|Hafta kunlari, oylar, yillar.|Days, months, years.
Собирай, потом пиши фразы целиком.|Avval gapni tuz, keyin to‘liq yoz.|Build phrases, then write them in full.
Диктант|Diktant|Dictation
Слушай и пиши: слова, фразы, предложения.|Tingla va yoz: so‘zlar, iboralar, gaplar.|Listen and write: words, phrases, sentences.
Уроков пройдено:|O‘tilgan darslar:|Lessons done:
Минут за 60 дней:|60 kunda daqiqalar:|Minutes in 60 days:
Слов в памяти:|Yoddagi so‘zlar:|Words remembered:
Цели на неделю|Haftalik maqsadlar|Weekly goals
Последние 7 дней|Oxirgi 7 kun|Last 7 days
Очки за последние 7 дней|Oxirgi 7 kundagi ochkolar|Points in the last 7 days
Календарь занятий|Mashg‘ulotlar taqvimi|Study calendar
Чем ярче, тем больше очков.|Qanchalik yorqin bo‘lsa, shuncha ko‘p ochko.|The brighter, the more points.
Гардероб быка|Buqa garderobi|The bull’s wardrobe
За каждые 10 очков бык получает монету.|Har 10 ochko uchun buqa bitta tanga oladi.|The bull earns a coin for every 10 points.
Сомбреро|Sombrero|Sombrero
Цветок|Gul|Flower
Кепка|Kepka|Cap
Шапка выпускника|Bitiruvchi qalpog‘i|Graduation cap
Корона|Toj|Crown
Космонавт|Kosmonavt|Astronaut
Монтера|Montera|Montera
Купить: {}|Sotib olish: {}|Buy: {}
Надеть|Kiyish|Wear
Снять|Yechish|Take off
Достижения|Yutuqlar|Achievements
Получено:|Olindi:|Earned:
Пройди первый урок|Birinchi darsni o‘t|Finish your first lesson
Пройди {} уроков|{} ta darsni o‘t|Finish {} lessons
Пройди 34 урока|34 ta darsni o‘t|Finish 34 lessons
Получи 3 звезды в 10 уроках|10 ta darsda 3 yulduz ol|Get 3 stars in 10 lessons
Открой третий уровень и пройди его|Uchinchi darajani och va o‘t|Open level three and finish it
Пройди третий уровень в 10 уроках|10 ta darsda uchinchi darajani o‘t|Finish level three in 10 lessons
Занимайся 3 дня подряд|3 kun ketma-ket shug‘ullan|Study 3 days in a row
Занимайся {} дней подряд|{} kun ketma-ket shug‘ullan|Study {} days in a row
Набери {} очков|{} ochko yig‘|Earn {} points
Сыграй {} игр|{} ta o‘yin o‘yna|Play {} games
Поставь рекорд в 7 играх|7 ta o‘yinda rekord qo‘y|Set a record in 7 games
Скажи 10 фраз вслух|10 ta gapni ovoz chiqarib ayt|Say 10 phrases aloud
Выучи 200 слов в карточках|Kartochkalarda 200 ta so‘z yodla|Learn 200 words with cards
Дойди до {} уровня в тренажёре|Mashq zalida {}-darajaga yet|Reach level {} in the gym
Купи быку наряд|Buqaga kiyim sotib ol|Buy the bull an outfit
Бык уже завёл мопед. Как поедем?|Buqa mopedni o‘t oldirdi. Qanday ketamiz?|The bull has started the scooter. How shall we go?
Регистрация|Ro‘yxatdan o‘tish|Sign up
Режим призрака|Arvoh rejimi|Ghost mode
← Назад|← Orqaga|← Back
Прогресс сохранится в твоём аккаунте Claude.|Natija Claude akkauntingda saqlanadi.|Your progress is saved in your Claude account.
Профиль и прогресс сохранятся в этом браузере.|Profil va natija shu brauzerda saqlanadi.|Your profile and progress stay in this browser.
Создать профиль|Profil yaratish|Create profile
Вход|Kirish|Sign in
Продолжить|Davom etish|Continue
Ты войдёшь через свой аккаунт Claude. Прогресс из него загрузится сам.|Claude akkaunting orqali kirasan. Natijang o‘zi yuklanadi.|You sign in with your Claude account. Your progress loads by itself.
Прогресс возьмём из этого браузера.|Natijani shu brauzerdan olamiz.|We take the progress from this browser.
Пароль от 8 символов.|Parol kamida 8 ta belgi.|At least 8 characters.
Забыл пароль|Parolni unutdim|Forgot password
Новый пароль|Yangi parol|New password
Пришлём ссылку на почту.|Pochtangga havola yuboramiz.|We will email you a link.
Прислать ссылку|Havola yuborish|Send the link
Ты будешь призраком|Sen arvoh bo‘lasan|You will be a ghost
Всё можно пробовать, но прогресс не сохранится: закроешь вкладку, и он исчезнет. В рейтинге тебя не будет. Сам рейтинг смотреть можно.|Hammasini sinab ko‘rish mumkin, lekin natija saqlanmaydi: varaqni yopsang, yo‘qoladi. Reytingda bo‘lmaysan. Reytingni ko‘rish mumkin.|You can try everything, but progress is not saved: close the tab and it is gone. You will not be on the leaderboard, though you can look at it.
Понятно, продолжить|Tushunarli, davom etaman|Got it, continue
Лучше зарегистрируюсь|Yaxshisi, ro‘yxatdan o‘taman|I’d rather sign up
Доступ закрыт|Kirish yopilgan|Access closed
Админ закрыл этот аккаунт. Если это ошибка, напиши преподавателю или админу.|Admin bu akkauntni yopgan. Agar xato bo‘lsa, o‘qituvchi yoki adminga yoz.|The admin closed this account. If it is a mistake, write to your teacher or the admin.
Режим призрака: прогресс не сохраняется, в рейтинге тебя нет.|Arvoh rejimi: natija saqlanmaydi, reytingda yo‘qsan.|Ghost mode: progress is not saved and you are not on the leaderboard.
Сохранить прогресс|Natijani saqlash|Save my progress
Ты в режиме призрака. Зарегистрируйся, и прогресс останется.|Sen arvoh rejimidasan. Ro‘yxatdan o‘t, natijang qoladi.|You are in ghost mode. Sign up and your progress stays.
Войди, чтобы прогресс был на всех устройствах.|Kir, natijang hamma qurilmada bo‘ladi.|Sign in to have your progress on all devices.
Призрак|Arvoh|Ghost
Такая почта уже есть. Нажми «Войти».|Bu pochta allaqachon bor. «Kirish»ni bos.|This email is already registered. Press “Sign in”.
Пароль слишком простой. Придумай длиннее.|Parol juda oddiy. Uzunroq o‘yla.|The password is too weak. Make it longer.
Сначала подтверди почту: открой ссылку из письма.|Avval pochtani tasdiqla: xatdagi havolani och.|Confirm your email first: open the link we sent.
Почта или пароль не подходят.|Pochta yoki parol noto‘g‘ri.|Wrong email or password.
Слишком много попыток. Подожди пару минут.|Juda ko‘p urinish. Bir necha daqiqa kut.|Too many attempts. Wait a couple of minutes.
Не получилось. Проверь интернет и попробуй ещё раз.|Bo‘lmadi. Internetni tekshir va yana urin.|That didn’t work. Check your internet and try again.
Почти готово. Открой ссылку в письме, которое пришло на почту.|Deyarli tayyor. Pochtangga kelgan xatdagi havolani och.|Almost there. Open the link in the email we sent.
Профиль готов. Поехали!|Profil tayyor. Ketdik!|Your profile is ready. Let’s go!
Готово|Tayyor|Done
Пароль изменён|Parol o‘zgartirildi|Password changed
Сообщение от админа|Admindan xabar|Message from the admin
Админ пока выключил AI.|Admin hozircha AI ni o‘chirgan.|The admin has turned AI off for now.
Выбирай, соединяй пары, собирай фразы. 10 заданий.|Tanla, juftla, gap tuz. 10 ta topshiriq.|Choose, match and build phrases. 10 tasks.
Пиши слова сам и понимай на слух. 12 заданий.|So‘zlarni o‘zing yoz va eshitib tushun. 12 ta topshiriq.|Write words yourself and understand by ear. 12 tasks.
Без подсказок: фразы целиком и диктант. 15 заданий.|Yordamsiz: to‘liq gaplar va diktant. 15 ta topshiriq.|No hints: full phrases and dictation. 15 tasks.
Сначала получи звезду на уровне 1|Avval 1-darajada yulduz ol|First get a star on level 1
Сначала пройди уровень 2|Avval 2-darajani o‘t|First finish level 2
К уроку|Darsga|To the lesson
Почти получилось|Deyarli bo‘ldi|Almost there
Верно с первого раза: {} из {}. Для уровня нужно 75%.|Birinchi urinishda to‘g‘ri: {} / {}. Daraja uchun 75% kerak.|Right the first time: {} of {}. You need 75% for the level.
Верно с первого раза: {} из {}. Для следующего уровня нужно 75%.|Birinchi urinishda to‘g‘ri: {} / {}. Keyingi daraja uchun 75% kerak.|Right the first time: {} of {}. You need 75% for the next level.
Настоящее время|Hozirgi zamon|Present tense
Сейчас: estar + gerundio|Hozir: estar + gerundio|Now: estar + gerundio
Прошедшее: he + причастие|O‘tgan: he + sifatdosh|Past: he + participle
Какое это число?|Bu qaysi son?|Which number is it?
Как это сказать?|Buni qanday aytamiz?|How do you say it?
Напиши число словами|Sonni so‘z bilan yoz|Write the number in words
Послушай и напиши цифрами|Tingla va raqam bilan yoz|Listen and write it in digits
Послушай и напиши время цифрами, например 7:30|Tingla va vaqtni raqam bilan yoz, masalan 7:30|Listen and write the time in digits, like 7:30
Послушай и напиши дату|Tingla va sanani yoz|Listen and write the date
Послушай и напиши|Tingla va yoz|Listen and write
Впиши слово по-испански|So‘zni ispancha yoz|Write the word in Spanish
¿Qué hora es? Напиши словами|¿Qué hora es? So‘z bilan yoz|¿Qué hora es? Write it in words
Выбери артикль|Artiklni tanla|Choose the article
Сделай множественное число|Ko‘plik shaklini tanla|Make it plural
Напиши множественное число|Ko‘plik shaklini yoz|Write the plural
Выбери форму: {}|Shaklni tanla: {}|Choose the form: {}
красный|qizil|red
белый|oq|white
маленький|kichik|small
красивый|chiroyli|pretty
дешёвый|arzon|cheap
новый|yangi|new
старый|eski|old
Поставь слово в нужную форму|So‘zni kerakli shaklga qo‘y|Put the word in the right form
Всё во множественное число|Hammasini ko‘plikda yoz|Make everything plural
Всё в единственное число|Hammasini birlikda yoz|Make everything singular
Какой день завтра?|Ertaga qaysi kun?|Which day is tomorrow?
Какой месяц следующий?|Keyingi oy qaysi?|Which month is next?
Какой день был вчера? Напиши|Kecha qaysi kun edi? Yoz|Which day was yesterday? Write it
Выбери дату|Sanani tanla|Choose the date
Какой месяц раньше? Напиши|Oldingi oy qaysi? Yoz|Which month comes before? Write it
Напиши дату словами|Sanani so‘z bilan yoz|Write the date in words
Напиши дату словами, с годом|Sanani yili bilan so‘zda yoz|Write the date in words, with the year
Открыт уровень {}|{}-daraja ochildi|Level {} unlocked
Следующий уровень|Keyingi daraja|Next level
Все тренажёры|Hamma mashqlar|All drills
{} верных ответов|{} ta to‘g‘ri javob|{} correct answers
← Тренажёр|← Mashq zali|← Practice gym
Слово возвращается через день, два, четыре, девять и двадцать один день. Так оно остаётся в памяти.|So‘z bir, ikki, to‘rt, to‘qqiz va yigirma bir kundan keyin qaytadi. Shunda u yodda qoladi.|A word comes back after one, two, four, nine and twenty-one days. That is how it stays in memory.
Пора повторить:|Takrorlash kerak:|Due now:
Новых:|Yangi:|New:
Начать: {} карточек|Boshlash: {} ta kartochka|Start: {} cards
Какие слова учить|Qaysi so‘zlarni o‘rganamiz|Which words to learn
Пройденные уроки|O‘tilgan darslar|Finished lessons
Мои слова из текстов|Matnlardagi so‘zlarim|My words from texts
Вспомни и нажми|Eslab ko‘r va bos|Recall it and tap
Помню|Eslayman|I know it
Карточки готовы|Kartochkalar tugadi|Cards done
Сразу вспомнил: {} из {}.|Darrov esladi: {} / {}.|Remembered at once: {} of {}.
Ещё карточки|Yana kartochkalar|More cards
Дальше: упражнения|Keyingisi: mashqlar|Next: exercises
Слово {} из {}|So‘z {} / {}|Word {} of {}
Станция {} из {}|Bekat {} / {}|Station {} of {}
Найдено: {}|Topildi: {}|Found: {}
Нажми первую букву слова, потом последнюю.|So‘zning birinchi harfini bos, keyin oxirgisini.|Tap the first letter of a word, then the last.
Неверно|Noto‘g‘ri|False
Серия: {}|Seriya: {}|Streak: {}
Послушай и выбери перевод|Tingla va tarjimasini tanla|Listen and choose the meaning
Угадано очков: {} из {}.|Topilgan ochko: {} / {}.|Points guessed: {} of {}.
Все слова найдены за {} с.|Hamma so‘z {} soniyada topildi.|All words found in {} s.
Поездов вовремя: {} из {}.|O‘z vaqtida poyezdlar: {} / {}.|Trains on time: {} of {}.
Услышано верно: {} из {}.|To‘g‘ri eshitildi: {} / {}.|Heard correctly: {} of {}.
План: день {}|Reja: {}-kun|Plan: day {}
это ты|bu sen|you
Закрыть|Yopish|Close
Уроки от преподавателя|O‘qituvchidan darslar|Lessons from your teacher
Суп из букв|Harflar sho‘rvasi|Letter soup
Найди шесть слов в сетке из букв.|Harflar jadvalidan oltita so‘z top.|Find six words in the letter grid.
Солнечные очки|Quyosh ko‘zoynagi|Sunglasses
Сказки, басни и рассказы на простом испанском. Наведи на слово или нажми на него, и увидишь перевод. Под каждым абзацем есть кнопка с переводом целиком.|Oddiy ispan tilida ertak, masal va hikoyalar. So‘z ustiga olib bor yoki uni bos, tarjimasi chiqadi. Har bir xatboshi ostida butun tarjima tugmasi bor (rus tilida).|Tales, fables and stories in simple Spanish. Hover over a word or tap it to see the translation. Under each paragraph there is a button with the full translation (in Russian).
Показать весь перевод|Butun tarjimani ko‘rsatish|Show the full translation
Скрыть весь перевод|Butun tarjimani yashirish|Hide the full translation
Скрыть перевод|Tarjimani yashirish|Hide translation
Голос сайта|Sayt ovozi|Site voice
Нет звука|Ovoz yo‘q|No sound
Проверь интернет и громкость, потом нажми ещё раз.|Internet va ovoz balandligini tekshir, keyin yana bos.|Check your internet and volume, then tap again.
Цвета выглядят странно?|Ranglar g‘alati ko‘rinyaptimi?|Do the colors look odd?
Тёмный режим браузера Samsung перекрашивает сайт. В Chrome цвета будут правильные.|Samsung brauzerining tungi rejimi sayt ranglarini o‘zgartiradi. Chrome’da ranglar to‘g‘ri bo‘ladi.|The Samsung browser’s dark mode recolors the site. In Chrome the colors will be right.
Открыть в Chrome|Chrome’da ochish|Open in Chrome
Всё нормально|Hammasi joyida|It looks fine
Магазин|Do‘kon|Shop
монет|tanga|coins
Монеты даются за учёбу: 10 очков = 1 монета. Нажми на вещь и сначала примерь её, это бесплатно.|Tangalar o‘qish uchun beriladi: 10 ball = 1 tanga. Buyumni bos va avval kiyib ko‘r, bu bepul.|You earn coins by studying: 10 points = 1 coin. Tap an item and try it on first, it is free.
Подарок дня|Kun sovg‘asi|Daily gift
Сегодняшний подарок уже у тебя. Приходи завтра, будет больше.|Bugungi sovg‘a olindi. Ertaga kel, ko‘proq bo‘ladi.|Collected for today. Come back tomorrow for more.
Забрать: +{}|Olish: +{}|Collect: +{}
Пиньята|Pinyata|Piñata
Разбить пиньяту|Pinyatani yorish|Smash the piñata
Внутри вещь, которой у тебя нет. Шансы: обычная 55%, редкая 33%, эпическая 12%.|Ichida senda yo‘q buyum bor. Imkoniyat: oddiy 55%, noyob 33%, epik 12%.|Inside is an item you do not have. Odds: common 55%, rare 33%, epic 12%.
Разбить: {}|Yorish: {}|Smash: {}
Заморозка серии|Seriyani muzlatish|Streak freeze
Если день пропущен, серия не сгорит. Срабатывает сама. Можно держать две.|Bir kun o‘tkazib yuborsang ham seriya saqlanadi. O‘zi ishlaydi. Ikkitagacha saqlash mumkin.|Miss a day and your streak survives. It works by itself. You can hold two.
У тебя есть:|Senda bor:|You have:
Больше двух нельзя|Ikkitadan ko‘p mumkin emas|Two is the limit
Скидки дня|Kun chegirmalari|Deals of the day
Минус 30%, завтра будут другие вещи|30% chegirma, ertaga boshqa buyumlar bo‘ladi|30% off, different items tomorrow
Что купить|Nima sotib olish|What to buy
Только мои вещи|Faqat mening buyumlarim|Only my items
Здесь пока ничего твоего нет.|Bu yerda hali sening buyuming yo‘q.|Nothing of yours here yet.
Надето|Kiyilgan|Wearing
Твоё|Seniki|Yours
За награду|Mukofot uchun|For an award
Сначала награда: {}|Avval mukofot: {}|Earn the award first: {}
Откроется на уровне {}|{}-darajada ochiladi|Unlocks at level {}
Так тебя видят другие. Выбери вещь и примерь.|Boshqalar seni shunday ko‘radi. Buyum tanla va kiyib ko‘r.|This is how others see you. Pick an item and try it on.
Не хватает монет: {}. Это {} очков.|{} tanga yetmaydi. Bu {} ball.|You need {} more coins. That is {} points.
Пиньята пустая|Pinyata bo‘sh|The piñata is empty
У тебя уже есть всё, что в ней бывает.|Undagi hamma narsa senda bor.|You already have everything it can hold.
Не хватает монет|Tanga yetmaydi|Not enough coins
Нужно {}, а у тебя {}.|{} kerak, senda {}.|You need {}, you have {}.
Общий чат для всех|Hamma uchun umumiy chat|A chat for everyone
Пишем только по-испански, ошибаться можно|Faqat ispancha yozamiz, xato qilish mumkin|Spanish only, mistakes are fine
Вопросы по урокам и домашке|Darslar va uy vazifasi bo‘yicha savollar|Questions about lessons and homework
Слишком быстро. Подожди полминуты.|Juda tez. Yarim daqiqa kut.|Too fast. Wait half a minute.
Админ запретил тебе писать на один день.|Admin senga bir kun yozishni taqiqladi.|The admin has muted you for one day.
Этот человек не принимает сообщения.|Bu odam xabar qabul qilmaydi.|This person does not accept messages.
Подожди ответа, потом можно писать дальше.|Javobni kut, keyin yana yozish mumkin.|Wait for a reply, then you can write more.
Админ пока выключил сообщения.|Admin hozircha xabarlarni o‘chirib qo‘ygan.|The admin has turned messages off for now.
Сначала впиши имя в настройках.|Avval sozlamalarda ismingni yoz.|Add your name in the settings first.
Этого человека больше нет на сайте.|Bu odam endi saytda yo‘q.|This person is no longer on the site.
Доступ закрыт.|Kirish yopilgan.|Access is closed.
Напиши от 1 до 500 знаков.|1 dan 500 tagacha belgi yoz.|Write 1 to 500 characters.
Не отправилось. Проверь интернет и нажми ещё раз.|Yuborilmadi. Internetni tekshir va yana bos.|Not sent. Check your internet and try again.
Новые сообщения|Yangi xabarlar|New messages
Непрочитанных: {}|O‘qilmagan: {}|Unread: {}
Новое сообщение|Yangi xabar|New message
{}: подарок!|{}: sovg‘a!|{}: a gift!
{} уже есть, поэтому +{} монет|{} senda bor, shuning uchun +{} tanga|You already have {}, so +{} coins
{} ({}). Надень в магазине.|{} ({}). Do‘konda kiyib ol.|{} ({}). Put it on in the shop.
Ответ тебе:|Senga javob:|Reply to you:
Уведомления|Bildirishnomalar|Notifications
Все сообщения|Barcha xabarlar|All messages
Пока тихо. Здесь появятся сообщения, ответы и награды.|Hozircha tinch. Xabarlar, javoblar va mukofotlar shu yerda chiqadi.|All quiet. Messages, replies and awards will show up here.
Показывать, когда я в другой вкладке|Boshqa vkladkada bo‘lganimda ham ko‘rsat|Show them when I am in another tab
Написать|Yozish|Message
Подарить|Sovg‘a qilish|Send a gift
Личные сообщения закрыты.|Shaxsiy xabarlar yopiq.|Direct messages are closed.
Заблокировать|Bloklash|Block
Разблокировать|Blokdan chiqarish|Unblock
Точно заблокировать?|Rostdan bloklaysanmi?|Really block?
Вы не видите сообщения друг друга.|Bir-biringizning xabarlaringizni ko‘rmaysiz.|You do not see each other’s messages.
Открыть в админке|Admin panelida ochish|Open in the admin panel
Подарок для|Sovg‘a kimga:|A gift for
Выбери вещь|Buyum tanla|Pick an item
Пока не хватает монет. Реши пару уроков и возвращайся.|Hozircha tanga yetmaydi. Bir-ikki dars ishlab, qaytib kel.|Not enough coins yet. Do a couple of lessons and come back.
Подарить за {}|{} tangaga sovg‘a qilish|Send for {}
Сообщения|Xabarlar|Messages
Общение работает на сайте в интернете, там у каждого свой аккаунт.|Suhbat internetdagi saytda ishlaydi, u yerda har kimning o‘z akkaunti bor.|Chat works on the public site, where everyone has an account.
Открыть сайт|Saytni ochish|Open the site
Войди или зарегистрируйся, чтобы писать другим.|Boshqalarga yozish uchun kir yoki ro‘yxatdan o‘t.|Sign in or register to write to others.
Сообщения сейчас не загрузились. Обнови страницу.|Xabarlar yuklanmadi. Sahifani yangila.|Messages did not load. Refresh the page.
Сообщения ещё не включены. Выполни новый schema.sql в Supabase, раздел SQL Editor.|Xabarlar hali yoqilmagan. Supabase, SQL Editor bo‘limida yangi schema.sql ni ishga tushir.|Messages are not on yet. Run the new schema.sql in Supabase, SQL Editor.
Сообщения скоро появятся.|Xabarlar tez orada paydo bo‘ladi.|Messages are coming soon.
Выбери комнату или человека.|Xona yoki odamni tanla.|Pick a room or a person.
Личные|Shaxsiy|Direct
Ты:|Sen:|You:
Пока пусто. Нажми на человека в рейтинге или в чате и напиши ему.|Hozircha bo‘sh. Reytingda yoki chatda odamni bos va unga yoz.|Empty so far. Tap a person in the leaderboard or in chat and write to them.
Показать раньше|Oldingilarini ko‘rsatish|Show earlier
Подарок|Sovg‘a|Gift
Действия|Amallar|Actions
Здесь пока пусто. Начни разговор!|Bu yer hali bo‘sh. Suhbatni boshla!|Nothing here yet. Start the conversation!
Ответить|Javob berish|Reply
Скопировать|Nusxa olish|Copy
Удалить|O‘chirish|Delete
Пожаловаться|Shikoyat qilish|Report
Точно удалить?|Rostdan o‘chirasanmi?|Really delete?
Отправить админу?|Adminga yuborilsinmi?|Send to the admin?
Спасибо|Rahmat|Thank you
Админ посмотрит это сообщение.|Admin bu xabarni ko‘rib chiqadi.|The admin will look at this message.
Не отвечать|Javob bermaslik|Cancel reply
в сети|onlayn|online
не в сети|oflayn|offline
Сначала впиши имя, чтобы тебя узнали.|Avval ismingni yoz, shunda seni tanishadi.|Add your name first so people know who you are.
Правила простые.|Qoidalar oddiy.|The rules are simple.
Пиши вежливо, без оскорблений и рекламы. Не отправляй пароли, адреса и номера карт. Комнаты читают все. Личную переписку в админке не видно, но если на сообщение пожаловались, админ его прочитает.|Xushmuomala yoz, haqorat va reklamasiz. Parol, manzil va karta raqamlarini yuborma. Xonalarni hamma o‘qiydi. Shaxsiy yozishma admin panelida ko‘rinmaydi, lekin xabar ustidan shikoyat tushsa, admin uni o‘qiydi.|Be polite, no insults or ads. Do not send passwords, addresses or card numbers. Everyone reads the rooms. Direct messages are not shown in the admin panel, but if a message is reported, the admin will read it.
Понятно|Tushunarli|Got it
Смайлики|Smayliklar|Emoji
Сообщение|Xabar|Message
Сообщение…|Xabar…|Message…
Аватарки|Avatarlar|Avatars
Рамки|Ramkalar|Frames
Теги|Teglar|Tags
Шапки|Bosh kiyimlar|Hats
Лицо|Yuz|Face
Шея|Bo‘yin|Neck
Цвет быка|Buqa rangi|Bull colour
Мопед|Moped|Scooter
Любимцы|Hayvonchalar|Pets
Цвет имени|Ism rangi|Name colour
Фон карточки|Kartochka foni|Card background
Салют|Salyut|Fireworks
обычная|oddiy|common
редкая|noyob|rare
эпическая|epik|epic
легендарная|afsonaviy|legendary
Серия спасена|Seriya saqlandi|Streak saved
Вчера сработала заморозка.|Kecha muzlatish ishladi.|Your freeze was used yesterday.
Купи первую вещь в магазине|Do‘kondan birinchi buyumni sotib ol|Buy your first item in the shop
Собери 15 вещей|15 ta buyum yig‘|Collect 15 items
Собери 50 вещей|50 ta buyum yig‘|Collect 50 items
Подари другу вещь|Do‘stingga buyum sovg‘a qil|Give a friend an item
Ещё аватарки, рамки и теги|Yana avatarlar, ramkalar va teglar|More avatars, frames and tags
Дней подряд|Ketma-ket kunlar|Day streak
Награды|Mukofotlar|Awards
Кто может написать мне первым|Menga birinchi kim yoza oladi|Who can message me first
Все|Hamma|Everyone
Никто|Hech kim|No one
Звук новых сообщений|Yangi xabarlar ovozi|New message sound
Включён|Yoqilgan|On
Выключен|O‘chirilgan|Off
Лайфхаки|Layfxaklar|Life hacks
← Лайфхаки|← Layfxaklar|← Life hacks
Фраза дня|Kun iborasi|Phrase of the day
Все лайфхаки|Barcha layfxaklar|All life hacks
Слово дня|Kun so‘zi|Word of the day
Одно слово для всех, шесть попыток.|Hamma uchun bitta so‘z, oltita urinish.|One word for everyone, six tries.
Угадать|Topish|Guess
Осталось попыток: {}|Qolgan urinishlar: {}|Tries left: {}
Ты угадал слово! Завтра новое.|So‘zni topding! Ertaga yangisi.|You got the word! A new one tomorrow.
Завтра будет новое слово.|Ertaga yangi so‘z bo‘ladi.|A new word comes tomorrow.
Посмотреть|Ko‘rish|View
Самые нужные фразы для урока. Нажми и послушай, потом потренируйся.|Dars uchun eng kerakli iboralar. Bosib eshit, keyin mashq qil.|The most useful phrases for class. Tap to listen, then practise.
Почему опоздал?|Nega kechikding?|Why are you late?
Случайное объяснение|Tasodifiy sabab|Random excuse
Начало|Boshi|Beginning
Причина|Sabab|Reason
Конец|Oxiri|Ending
Опоздал на урок|Darsga kechikdim|Late for class
Войти, извиниться и объяснить почему|Kirish, uzr so‘rash va sababini aytish|Come in, say sorry and explain why
Тренировка|Mashq|Practice
Тренировка:|Mashq:|Practice:
Тренировка с другими словами|Boshqa so‘zlar bilan mashq|Practise with other words
Не понимаю|Tushunmayapman|I don’t understand
Попросить повторить, сказать медленнее, объяснить|Takrorlash, sekinroq aytish, tushuntirishni so‘rash|Ask to repeat, slow down or explain
Спросить учителя|O‘qituvchidan so‘rash|Ask the teacher
Про задания, оценки, экзамен и материалы|Vazifalar, baholar, imtihon va materiallar haqida|About tasks, grades, exams and materials
Домашка|Uy vazifasi|Homework
Узнать задание, сдать позже, честно признаться|Vazifani bilish, keyin topshirish, rostini aytish|Ask what it is, hand it in later, be honest
Выйти и отпроситься|Chiqish va ruxsat so‘rash|Leave the room
Туалет, самочувствие, уйти раньше|Hojatxona, sog‘liq, erta ketish|Toilet, feeling unwell, leaving early
Выиграть время и не молчать|Vaqt yutish va jim qolmaslik|Buy time and keep talking
Онлайн-урок|Onlayn dars|Online class
Звук, камера, интернет, ссылка|Ovoz, kamera, internet, havola|Sound, camera, internet, link
В паре и в группе|Juftlikda va guruhda|In pairs and groups
Договориться, поспорить, попросить конспект|Kelishish, bahslashish, konspekt so‘rash|Agree, argue, ask for notes
Написать учителю|O‘qituvchiga yozish|Write to the teacher
Готовые письма: скопируй и отправь|Tayyor xatlar: nusxa ol va yubor|Ready messages: copy and send
Хитрости языка|Til hiylalari|Language tricks
Как говорить больше, зная меньше|Kam bilib, ko‘p gapirish|How to say more with less
Маленькие правила, которые сразу помогают.|Darrov yordam beradigan kichik qoidalar.|Small rules that help right away.
Мои фразы|Mening iboralarim|My phrases
То, что ты отметил звёздочкой|Yulduzcha bilan belgilaganlaring|Everything you starred
Отмечено:|Belgilangan:|Starred:
Найти фразу|Iborani topish|Find a phrase
Найти фразу, например «туалет» или «examen»|Iborani top, masalan «examen»|Find a phrase, for example “examen”
Такой фразы пока нет.|Bunday ibora hozircha yo‘q.|No such phrase yet.
Послушать всё|Hammasini eshitish|Play all
Остановить|To‘xtatish|Stop
В избранное|Sevimlilarga|Add to favourites
Скопируй письмо, впиши своё имя в конце и отправь. Если учитель мужчина, замени profesora на profesor.|Xatdan nusxa ol, oxiriga ismingni yoz va yubor. O‘qituvchi erkak bo‘lsa, profesora o‘rniga profesor yoz.|Copy the message, add your name at the end and send it. If your teacher is a man, change profesora to profesor.
Опоздаю на урок|Darsga kechikaman|I’ll be late
Не приду, болею|Kelolmayman, kasalman|I’m ill and can’t come
Отправляю домашку|Uy vazifasini yuboryapman|Sending my homework
Вопрос про экзамен|Imtihon haqida savol|A question about the exam
Скопировано|Nusxa olindi|Copied
Не скопировалось|Nusxa olinmadi|Couldn’t copy
Скопировать результат|Natijadan nusxa olish|Copy the result
Показать в La plaza|La plaza’da ko‘rsatish|Share in La plaza
Что там?|U yerda nima?|What’s there?
Картинка открывается по кусочкам. Угадай её раньше, чем кончится время.|Rasm bo‘lak-bo‘lak ochiladi. Vaqt tugaguncha top.|The picture opens piece by piece. Guess it before time runs out.
Гонка на мопедах|Mopedlar poygasi|Scooter race
Отвечай быстро и обгони Paco, Lola и Nico. Серия ответов включает турбо.|Tez javob ber va Paco, Lola, Nico’dan o‘zib ket. Ketma-ket to‘g‘ri javoblar turboni yoqadi.|Answer fast and beat Paco, Lola and Nico. A streak switches on turbo.
Бомба|Bomba|Bomb
Верный ответ даёт секунды, ошибка отнимает. Сколько продержишься?|To‘g‘ri javob soniya qo‘shadi, xato olib tashlaydi. Qancha chidaysan?|A right answer adds seconds, a mistake takes them. How long can you last?
Учитель спрашивает|O‘qituvchi so‘rayapti|The teacher asks
Ответь учителю, пока у него есть терпение.|O‘qituvchining sabri tugaguncha javob ber.|Answer the teacher before the patience runs out.
Пять букв, шесть попыток. Каждый день одно слово для всех.|Besh harf, oltita urinish. Har kuni hamma uchun bitta so‘z.|Five letters, six tries. One word a day for everyone.
Игра дня: очки x2|Kun o‘yini: ochkolar x2|Game of the day: points x2
Игра дня: очки удвоены.|Kun o‘yini: ochkolar ikki baravar.|Game of the day: points doubled.
Что ты скажешь?|Nima deysan?|What do you say?
Теперь не растеряешься|Endi dovdirab qolmaysan|Now you’re ready
К фразам|Iboralarga|Back to phrases
Дальше: {}|Keyingisi: {}|Next: {}
Ещё раз, и запомнишь|Yana bir marta, va eslab qolasan|Once more and you’ll remember
Хорошо|Yaxshi|Good
Картинка {} из {}|Rasm {} / {}|Picture {} of {}
Чем раньше угадаешь, тем больше очков|Qancha erta topsang, shuncha ko‘p ochko|The sooner you guess, the more points
Угадано: {} из {}. Счёт: {}.|Topildi: {} / {}. Hisob: {}.|Guessed: {} of {}. Score: {}.
Приготовься|Tayyorlan|Get ready
Место: {}|O‘rin: {}|Place: {}
Первое место! Кубок твой.|Birinchi o‘rin! Kubok seniki.|First place! The cup is yours.
Второе место. Чуть-чуть не хватило.|Ikkinchi o‘rin. Ozgina yetmadi.|Second place. So close.
Третье место.|Uchinchi o‘rin.|Third place.
Четвёртое место. Попробуй ещё раз.|To‘rtinchi o‘rin. Yana urinib ko‘r.|Fourth place. Try again.
Правильных: {}|To‘g‘ri: {}|Correct: {}
Выбери форму глагола|Fe’l shaklini tanla|Choose the verb form
El или la?|El yoki la?|El or la?
Как это по-испански?|Ispanchasi qanday?|How do you say it in Spanish?
Бомба взорвалась. Правильных ответов: {}.|Bomba portladi. To‘g‘ri javoblar: {}.|The bomb went off. Correct answers: {}.
Терпение: {}|Sabr: {}|Patience: {}
Время вышло.|Vaqt tugadi.|Time’s up.
Этот ответ не подходит к вопросу.|Bu javob savolga mos emas.|That answer doesn’t fit the question.
У учителя кончилось терпение. Верных ответов: {}.|O‘qituvchining sabri tugadi. To‘g‘ri javoblar: {}.|The teacher ran out of patience. Correct answers: {}.
Учитель доволен. Верных ответов: {} из {}.|O‘qituvchi mamnun. To‘g‘ri javoblar: {} / {}.|The teacher is happy. Correct answers: {} of {}.
Угадай испанское слово из 5 букв. Ударения писать не надо.|5 harfli ispancha so‘zni top. Urg‘u belgisi shart emas.|Guess the 5-letter Spanish word. No accents needed.
буква на месте|harf joyida|right place
буква есть, но не тут|harf bor, lekin bu yerda emas|wrong place
буквы нет|harf yo‘q|not in the word
Стереть|O‘chirish|Delete
Нужно 5 букв.|5 ta harf kerak.|You need 5 letters.
Готово! Завтра будет новое слово.|Tayyor! Ertaga yangi so‘z bo‘ladi.|Done! A new word comes tomorrow.
Не получилось, но слово ты запомнишь. Завтра будет новое.|Bo‘lmadi, lekin so‘zni eslab qolasan. Ertaga yangisi.|Not this time, but you’ll remember the word. A new one tomorrow.
Ещё слово|Yana so‘z|Another word
Очки: +{}|Ochkolar: +{}|Points: +{}
Очки: +{}, монеты: +20|Ochkolar: +{}, tangalar: +20|Points: +{}, coins: +20
Получи приз недели|Hafta sovrinini ol|Win the weekly prize
Пройди тренировку в 5 темах лайфхаков|Layfxaklarning 5 mavzusida mashq qil|Practise 5 life hack topics
Тебе дали монеты|Senga tangalar berildi|You got coins
Ты победитель недели!|Sen hafta g‘olibisan!|You are the winner of the week!
Золотая корона|Oltin toj|Golden crown
Огненная корона|Olovli toj|Fire crown
Ледяная корона|Muz toj|Ice crown
Монеты вдвойне|Tangalar ikki baravar|Double coins
Всё в магазине за полцены|Do‘konda hammasi yarim narxda|Everything in the shop half price
Приз действует ещё|Sovrin yana amal qiladi:|The prize lasts another
Показать в рейтинге|Reytingda ko‘rsatish|Show in the leaderboard
Приз недели ещё|Hafta sovrini yana|Weekly prize:
· всё за полцены|· hammasi yarim narxda|· everything half price
· монеты вдвойне|· tangalar ikki baravar|· double coins
· всё за полцены · монеты вдвойне|· hammasi yarim narxda · tangalar ikki baravar|· everything half price · double coins
Победители прошлой недели|O‘tgan hafta g‘oliblari|Last week’s winners
Объясни проще|Osonroq tushuntir|Explain it simply
Проверь эти слова:|Bu so‘zlarni tekshir:|Check these words:
Открыть правило урока|Dars qoidasini ochish|Open the lesson rule
Проверка текста и речи, а также ответы AI пока не работают.|Matn va nutqni tekshirish hamda AI javoblari hozircha ishlamaydi.|Checking of texts and speech and AI answers don’t work yet.
был(а) недавно|yaqinda onlayn edi|last seen recently
был(а) давно|ancha oldin onlayn edi|last seen a long time ago
был(а) только что|hozirgina onlayn edi|last seen just now
был(а) {} мин назад|{} daqiqa oldin onlayn edi|last seen {} min ago
был(а) сегодня в {}|bugun {} da onlayn edi|last seen today at {}
был(а) вчера в {}|kecha {} da onlayn edi|last seen yesterday at {}
последний раз {}|oxirgi marta {}|last seen {}
Люди|Odamlar|People
на сайте:|saytda:|on the site:
Показывать другим, когда я на сайте|Saytda ekanimni boshqalarga ko‘rsatish|Show others when I am on the site`;
const I18N = (() => {
  const exact = { uz: new Map(), en: new Map() }, pat = { uz: [], en: [] };
  const load = () => { for (const l of STRINGS.split('\n')) { const [ru, uz, en] = l.split('|'); for (const [k, v] of [['uz', uz], ['en', en]]) if (ru.includes('{}')) pat[k].push([new RegExp('^' + ru.split('{}').map(x => x.replace(/[.*+?^$()[\]\\]/g, '\\$&')).join('(.+?)') + '$'), v]); else exact[k].set(ru, v); } };
  const lit = x => x[0].source.replace(/\(\.\+\?\)/g, '').length;
  const tr = (s, l = S.lang) => {
    if (!exact[l] || !/[а-яё]/i.test(s)) return s; if (!exact[l].size) { load(); for (const k of ['uz', 'en']) pat[k].sort((a, b) => lit(b) - lit(a)); } // сначала самые точные шаблоны
    const key = s.trim(); let v = exact[l].get(key);
    if (v === undefined) for (const [r, t] of pat[l]) { const m = r.exec(key); if (m) { let i = 1; v = t.replace(/\{\}/g, () => tr(m[i++], l)); break; } }
    return v === undefined ? s : s.replace(key, () => v);
  };
  const ATTR = ['placeholder', 'aria-label', 'title'], skip = e => e?.closest('[data-ntr],[lang=es],textarea,script,style');
  const node = n => {
    if (n.nodeType === 3) { if (!skip(n.parentElement)) { const t = tr(n.data); if (t !== n.data) n.data = t; } return; }
    if (n.nodeType !== 1) return;
    for (const e of [n, ...n.querySelectorAll('[placeholder],[aria-label],[title]')]) for (const a of ATTR) { const v = e.getAttribute(a); if (v && !e.closest('[data-ntr]')) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } }
    const w = document.createTreeWalker(n, 4); while (w.nextNode()) node(w.currentNode);
  };
  new MutationObserver(list => { if (typeof S !== 'undefined' && (S.lang === 'uz' || S.lang === 'en')) for (const m of list) m.type === 'characterData' ? node(m.target) : m.addedNodes.forEach(node); }).observe(document.body, { childList: true, characterData: true, subtree: true });
  return { tr, node };
})();
